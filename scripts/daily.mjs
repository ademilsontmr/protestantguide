/**
 * The daily routine (docs/daily.md): one new article and one improved article. The writer delivers small files in
 * daily/; this script checks them and puts them into src/data/articles/daily.json. Used by the writer and by
 * .github/workflows/daily.yml. Needs `npm ci`.
 *
 *   npm run -s daily today            today in New York and what is already published today
 *   npm run -s daily find <words>     articles whose title, address or searches have these words
 *   npm run -s daily show <slug>      the whole text of an article
 *   npm run -s daily next             writes the file to edit: the yearly article that is due, or the next of the queue
 *   npm run -s daily calendar [date]  the yearly articles due on a day (default: today)
 *   npm run -s daily facts            the sentences of the files in daily/ that still need a proof
 *   npm run -s daily check            prints OK or every problem (exit 1) of the files in daily/
 *   npm run -s daily register         puts them into the site and deletes them from daily/
 *
 * daily/new.json      { pillar, topic, slug, title, description, keywords, related, faq, sources, blocks, facts }
 * daily/improve.json  { pillar, slug, title, description, keywords, updateNote, faq, sources, blocks, facts }
 * daily/renew.json    the same as improve, for a yearly article
 *
 * How the texts must sound and how each fact is proven: docs/writing-and-facts.md. A text left out is delivered as a file
 * with only { "skip": { "subject", "reason" } }; register writes the reason in daily/skipped.json.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { PILLAR_TOPICS } from "../src/data/pillarTopics.ts";
import { countWordsInBlocks, computeReadMinutes } from "../src/lib/readMinutes.ts";
import { findDuplicateBodyTexts } from "../src/lib/assertUniqueArticleBodies.ts";
import { normalizeKeywords } from "../src/lib/keywordNormalize.ts";
import { findHabits, languageProblems, plainText } from "./natural-language.mjs";
import { factProblems, norm, unproven } from "./facts.mjs";

const root = process.cwd();
const at = (f) => path.join(root, f);
const read = (f) => fs.readFileSync(at(f), "utf8");
const has = (f) => fs.existsSync(at(f));
const save = (f, data, indent = 1) => fs.writeFileSync(at(f), `${JSON.stringify(data, null, indent)}\n`);
const SITE = "https://protestantguide.com";
const STORE = "src/data/articles/daily.json", LOG = "daily/log.json", DOC = "docs/daily.md";
const WINDOW = 60; // days a renewal waits for its turn; later than that, it waits for the next year
const SKIPPED = "daily/skipped.json", PROOFS = "daily/proofs";
const REST = 60; // days before the same article may change again, so that its result can be measured
const KINDS = ["new", "improve", "renew"];
const BLOCKS = new Set(["p", "h2", "h3", "ul"]);

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const log = () => JSON.parse(read(LOG));
/** What the writer left out, with the reason. An article of the queue waits 30 days, a yearly one 3, before it is tried again. */
const skipped = () => (has(SKIPPED) ? JSON.parse(read(SKIPPED)) : []);
const isPaused = (id, days, date = today()) => skipped().some((s) => s.subject === id && Date.parse(date) - Date.parse(s.date) < days * 864e5);
const all = PROTESTANT_ARTICLES;
const key = (a) => `${a.pillar}/${a.slug}`;
const bySlug = (slug) => all.find((a) => a.slug === slug || key(a) === slug);
const lines = (blocks) => blocks.flatMap((b) => (b.type === "ul" ? b.items : [b.text]));
const prose = (g) => [...lines(g.blocks), ...(g.faq ?? []).flatMap((f) => [f.q, f.a])];
const whole = (g) => [g.title, g.description, ...prose(g)].join("\n");
const says = (text, year) => new RegExp(`(?<!\\d)${year}(?!\\d)`).test(text);
/** Where the year of an article is: in its title and description, or, when they have none, in its text. */
const dated = (a) => (/(?<!\d)20[2-9]\d(?!\d)/.test(`${a.title} ${a.description}`) ? `${a.title} ${a.description}` : whole(a));
const phrases = (keywords) => keywords.split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
const links = (g) => [...prose(g).join("\n").matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => ({ words: m[1], href: m[2].replace(SITE, "") }));
const bare = (href) => href.split("#")[0].replace(/\/+$/, "") || "/";

const queue = () =>
  [...read(DOC).matchAll(/^\| `([a-z0-9-]+\/[a-z0-9-]+)` \| ([^|]+) \| ([^|]+) \|$/gm)].map(([, id, searches, note]) => ({ id, searches: searches.trim(), note: note.trim() }));
/** The rows of "The yearly articles": first day (month-day) and which year the article will speak of. */
const yearly = () =>
  [...read(DOC).matchAll(/^\| `([a-z0-9-]+\/[a-z0-9-]+)` \| (\d\d-\d\d) \| (same|next) \| ([^|]+) \|$/gm)].map(([, id, from, which, note]) => ({ id, from, which, note: note.trim() }));

/** The yearly articles whose time has come and that do not speak of the new year yet, the oldest first. */
function renewals(date = today()) {
  const done = log();
  return yearly()
    .flatMap((row) => {
      const article = bySlug(row.id);
      if (!article) throw new Error(`${row.id} is in the yearly articles of ${DOC} but not on the site`);
      let start = `${date.slice(0, 4)}-${row.from}`;
      if (start > date) start = `${Number(date.slice(0, 4)) - 1}-${row.from}`;
      if (Date.parse(date) - Date.parse(start) > WINDOW * 864e5) return [];
      const year = Number(start.slice(0, 4)) + (row.which === "next" ? 1 : 0);
      return isPaused(row.id, 3, date) || done.some((l) => l.id === row.id && l.year >= year) || says(dated(article), year) ? [] : [{ ...row, start, year }];
    })
    .sort((a, b) => a.start.localeCompare(b.start));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\.?";
const DAY = "(?:Sun(?:day)?|Mon(?:day)?|Tue(?:s(?:day)?)?|Wed(?:nesday)?|Thu(?:rs(?:day)?)?|Fri(?:day)?|Sat(?:urday)?)";
const weekday = (y, m, d) => DAYS[new Date(Date.UTC(y, m, d)).getUTCDay()];
/** Every date said with its weekday: "Friday, January 1, 2027", "Sun, Nov 29", "Jan 1 (Friday)", "January 1, 2027 is a Friday", "Week of Jan 4". */
function dates(text) {
  const found = [], add = (shown, day, mo, d, y) => found.push({ shown, day, month: MONTHS.indexOf(mo.slice(0, 3)), date: Number(d), year: y ? Number(y) : null });
  for (const m of text.matchAll(new RegExp(`\\b(${DAY}),? (${MONTH}) (\\d{1,2})\\b(?:,? (\\d{4})\\b)?`, "g"))) add(m[0], m[1], m[2], m[3], m[4]);
  for (const m of text.matchAll(new RegExp(`\\b(${MONTH}) (\\d{1,2})(?:, (\\d{4}))?,?(?: \\(| is an? | falls on an? | falls on )(${DAY})\\b`, "g"))) add(m[0], m[4], m[1], m[2], m[3]);
  for (const m of text.matchAll(new RegExp(`\\bWeek of (${MONTH}) (\\d{1,2})\\b`, "g"))) add(m[0], "Mon", m[1], m[2], null);
  return found;
}

const letters = (s) => s.normalize("NFKD").replace(/[^a-z]/gi, "").toLowerCase();
/** Every "quotation" (Book 1:2–3) must be the exact World English Bible text of those verses. Another translation is named: (John 3:7, KJV). */
function quotes(g) {
  const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync(at("data/web-bible-chapters.json.gz"))).toString("utf8")), wrong = [];
  const REF = "((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?) (\\d+)(?::(\\d+)(?:[–-](\\d+))?)?(?![\\d:–-])(?!,? \\(?(?:KJV|ESV|NIV|CSB|NKJV|NASB|ASV|Geneva))";
  for (const text of prose(g))
    for (const m of text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").matchAll(new RegExp(`(?:"([^"]{12,})"|“([^”]{12,})”)[.,;]? \\(${REF}`, "g"))) {
      const [, straight, curly, book, chapter, from, to] = m, id = `${book.toLowerCase().replace(/ /g, "-").replace(/^psalm$/, "psalms")}/${chapter}`;
      const verses = bible[id]?.verses;
      if (!bible[`${id.split("/")[0]}/1`] || (!from && !bible[`${id.split("/")[0]}/2`])) continue; // "Thesis 32", "Jude 3"
      if (!verses) { wrong.push(`there is no ${book} ${chapter} in the Bible`); continue; }
      const own = letters(verses.filter((v) => !from || (v.verse >= +from && v.verse <= +(to ?? from))).map((v) => v.text).join(" "));
      for (const part of (straight ?? curly).split(/…|\.\.\.|\[[^\]]*\]/))
        if (letters(part).length > 8 && !own.includes(letters(part))) wrong.push(`not the World English Bible text of ${book} ${chapter}${from ? `:${from}${to ? `–${to}` : ""}` : ""}: "${part.trim().slice(0, 110)}"`);
    }
  return wrong;
}

/** The paragraphs a reader sees, for the language and the facts. */
const paragraphsOf = (g) => [g.description, ...g.blocks.flatMap((b) => (b.type === "p" ? [b.text] : b.type === "ul" ? b.items.map((i) => (/[.!?:]["”')]*$/.test(i) ? i : `${i}.`)) : [])), ...(g.faq ?? []).map((f) => f.a)];
let bibleText;
/** Quotations that are, letter by letter, in a chapter of our Bible named in the same paragraph: they need no other proof. */
function scripture(g) {
  bibleText ??= JSON.parse(zlib.gunzipSync(fs.readFileSync(at("data/web-bible-chapters.json.gz"))).toString("utf8"));
  return paragraphsOf(g).flatMap((p) => {
    const text = plainText(p), chapters = [...text.matchAll(/((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?) (\d+)/g)].map(([, book, n]) => letters((bibleText[`${book.toLowerCase().replace(/ /g, "-").replace(/^psalm$/, "psalms")}/${n}`]?.verses ?? []).map((v) => v.text).join(" ")));
    return [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((q) => letters(q).length > 8 && chapters.some((c) => c.includes(letters(q)))).map(norm);
  });
}
/** An improved article may lose its empty sentences, and little else. */
const hollow = (g) => [...new Set(findHabits(paragraphsOf(g)).map((h) => h.text))].reduce((n, t) => n + t.split(" ").length, 0);

/** How the text sounds, and the proof of each new fact. The whole text of an improved article answers for its language; a yearly one, only what is new in it. */
async function checkWriting(g, old, need, warn, renewed) {
  const now = paragraphsOf(g), before = old ? paragraphsOf(old) : [], known = new Set(before);
  for (const p of languageProblems(renewed ? now.filter((p) => !known.has(p)) : now, { page: !!old && !renewed })) need(false, p);
  const facts = await factProblems({ paragraphs: now, before, facts: g.facts, verified: scripture(g) });
  for (const p of facts.problems) need(false, p);
  facts.warnings.forEach(warn);
  const left = [...new Set(findHabits(now.filter((p) => known.has(p))).filter((h) => h.kind !== "pair").map((h) => h.text))];
  if (renewed && left.length) warn(`${left.length} old sentences sound empty or made for effect; rewrite or remove them:\n${left.slice(0, 40).map((t) => `  ${t.slice(0, 200)}`).join("\n")}`);
}

async function checkOne(kind) {
  const problems = [], warnings = [], need = (ok, text) => ok || problems.push(`${kind}: ${text}`), warn = (t) => warnings.push(`${kind}: ${t}`);
  const isNew = kind === "new", day = today(), done = log();
  let g;
  try { g = JSON.parse(read(`daily/${kind}.json`)); } catch (e) { return { problems: [`${kind}: daily/${kind}.json: ${e.message}`], warnings }; }
  if (g.skip) {
    const { subject, reason } = g.skip;
    need(typeof subject === "string" && subject.trim().length >= 3 && subject.length <= 120, "skip.subject is <pillar>/<slug> of the article, or the subject of the new one");
    need(isNew || bySlug(subject), "skip.subject must be <pillar>/<slug> of the article");
    need(typeof reason === "string" && reason.trim().length >= 20 && reason.length <= 400, "skip.reason says why in Portuguese, in 20 to 400 characters");
    need(Object.keys(g).length === 1, 'a skipped text has only { "skip": { "subject", "reason" } }');
    return { problems, warnings, id: `skipped ${subject}`, words: 0 };
  }
  const text = isNew ? ["pillar", "topic", "slug", "title", "description", "keywords"] : ["pillar", "slug", "title", "description", "keywords", "updateNote"];
  const lists = isNew ? ["related", "faq", "sources", "blocks"] : ["faq", "sources", "blocks"];
  for (const f of text) need(typeof g[f] === "string" && g[f].trim(), `${f} is empty`);
  for (const f of lists) need(Array.isArray(g[f]) && g[f].length, `${f} is empty`);
  for (const f of Object.keys(g)) need(text.includes(f) || lists.includes(f) || f === "facts", `the field ${f} is not used here`);
  if (problems.length) return { problems, warnings };
  for (const b of g.blocks) need(BLOCKS.has(b.type) && (b.type === "ul" ? Array.isArray(b.items) && b.items.length && b.items.every((x) => typeof x === "string" && x.trim()) : typeof b.text === "string" && b.text.trim()), `a block must be { type: p, h2 or h3, text } or { type: ul, items }: ${JSON.stringify(b).slice(0, 90)}`);
  for (const f of g.faq) need(typeof f.q === "string" && f.q.trim().endsWith("?") && typeof f.a === "string" && f.a.trim(), `each question is { q, a } and q ends with "?": ${JSON.stringify(f).slice(0, 90)}`);
  for (const s of g.sources) need(typeof s.label === "string" && s.label.trim() && typeof s.url === "string", `each source is { label, url }: ${JSON.stringify(s).slice(0, 90)}`);
  if (problems.length) return { problems, warnings };

  const old = all.find((a) => key(a) === key(g)), words = countWordsInBlocks(g.blocks), others = all.filter((a) => a !== old);
  let row = null;
  if (isNew) {
    need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug) && g.slug.length <= 70, "the slug may only have lowercase letters, numbers and hyphens, up to 70");
    need(!/(^|-)(19|20)\d\d(-|$)/.test(g.slug), "no year in the slug");
    need(!all.some((a) => a.slug === g.slug), `there is already an article with the slug ${g.slug}`);
    need(g.pillar !== "bible" && PILLAR_TOPICS[g.pillar], `pillar must be one of: ${Object.keys(PILLAR_TOPICS).filter((p) => p !== "bible").join(", ")}`);
    const topics = PILLAR_TOPICS[g.pillar] ?? [];
    need(topics.some((t) => t.id === g.topic), `topic must be one of: ${topics.map((t) => t.id).join(", ")}`);
    need(!read("public/_redirects").split("\n").some((l) => bare(l.split(/\s+/)[0]) === `/${key(g)}`), "this address is an old one in public/_redirects");
    need(!done.some((l) => l.kind === "new" && l.date === day), "a new article was already published today");
    for (const s of g.related) need(all.some((a) => a.pillar === g.pillar && a.slug === s), `related: there is no ${g.pillar}/${s}`);
    need(g.related.length >= 3 && g.related.length <= 5, "related needs 3 to 5 slugs of the same pillar");
    const mine = phrases(g.keywords);
    for (const a of others) { const same = phrases(a.keywords).filter((k) => mine.includes(k)); if (same.length) warn(`/${key(a)}/ already aims at "${same.join('", "')}": be sure it does not answer the same search`); }
    const big = (s) => new Set(s.toLowerCase().match(/[a-z]{4,}/g)?.filter((w) => !/^(bible|protestant|protestants|guide|meaning|what|with|does|explained|verses|christian|about|from|that|this|your)$/.test(w))), title = big(g.title);
    for (const a of others) { const n = [...big(a.title)].filter((w) => title.has(w)).length; if (n >= 2 && n >= title.size * 0.6) warn(`similar article, be sure it does not answer the same search: /${key(a)}/ | ${a.title}`); }
  } else {
    need(old, `/${key(g)}/ does not exist: the address never changes`);
    if (!old) return { problems, warnings };
    need(!done.some((l) => l.kind === "improved" && l.date === day), "an article was already improved today");
    need(JSON.stringify(g.blocks) !== JSON.stringify(old.blocks), "the text did not change");
    need(words >= (countWordsInBlocks(old.blocks) - hollow(old)) * 0.85, `the text went from ${countWordsInBlocks(old.blocks)} to ${words} words; keep what is good`);
    need(g.faq.length >= (old.faq?.length ?? 0), "a question was removed");
    need(g.updateNote.length >= 30 && g.updateNote.length <= 180, `updateNote has ${g.updateNote.length} characters; tell the reader in 30 to 180 what changed`);
    const kept = new Set(links(g).map((l) => bare(l.href)));
    for (const l of links(old)) if (!kept.has(bare(l.href)) && (l.href.startsWith("/") || /(?:guidecatholic|catholicbibleonline)\.com\/./.test(l.href))) need(false, `a good link was removed: ${l.href}`);
    if (kind === "improve") {
      need(queue().some((q) => q.id === key(g)), `${key(g)} is not in the queue of ${DOC}`);
      need(!done.some((l) => l.id === key(g) && Date.parse(day) - Date.parse(l.date) < REST * 864e5), `it already changed in the last ${REST} days`);
    } else {
      row = renewals().find((x) => x.id === key(g));
      if (!row) return { problems: [`${kind}: ${key(g)} is not due today (npm run -s daily calendar)`], warnings };
      if (dated(old) !== whole(old)) need(says(`${g.title} ${g.description}`, row.year), `the title or the description must say ${row.year}`);
      need(says(whole(g), row.year), `the text must say ${row.year}`);
      for (const f of ["title", "description", "keywords"]) need(!says(g[f], row.year - 1), `${f} still says ${row.year - 1}`);
      for (const line of [g.title, g.description, ...prose(g)]) {
        for (const d of dates(line)) {
          // the pages of the New Year also speak of the last days of the year before
          const y = d.year ?? (row.which === "next" && d.month === 11 && !line.includes("Dec ") ? row.year - 1 : row.year), right = weekday(y, d.month, d.date);
          if (!right.startsWith(d.day.slice(0, 3))) need(false, `"${d.shown}": in ${y} it is a ${right}`);
        }
        if (says(line, row.year - 1)) warn(`${row.year - 1} is still in the text, right only if it is history: "${line.slice(0, 140)}"`);
      }
    }
  }

  // a plan with one reading for each day must have every day of its year, once
  const daily = lines(g.blocks).map((l) => l.match(new RegExp(`^(${MONTH}) (\\d{1,2}) — `))).filter(Boolean).map((m) => `${MONTHS.indexOf(m[1].slice(0, 3)) + 1}-${m[2]}`);
  if (daily.length > 300) {
    const year = row?.year ?? Number(whole(g).match(/(?<!\d)20[2-9]\d(?!\d)/)?.[0] ?? day.slice(0, 4)), want = [];
    for (let d = new Date(Date.UTC(year, 0, 1)); d.getUTCFullYear() === year; d.setUTCDate(d.getUTCDate() + 1)) want.push(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`);
    need(daily.join() === want.join(), `the plan has ${daily.length} days; ${year} has ${want.length}, each one once and in order (missing: ${want.filter((d) => !daily.includes(d)).slice(0, 5).join(", ") || "none"})`);
  }

  const size = (f, min, max) => { const n = g[f].length, was = old?.[f]?.length ?? min; need((n >= min && n <= max) || (!isNew && n >= Math.min(min, was) && n <= Math.max(max, was)), `${f} has ${n} characters; use ${min} to ${max}`); };
  size("title", 25, 62);
  size("description", 120, 160);
  const mine = phrases(g.keywords);
  need(mine.length >= 3 && mine.length <= 8, "keywords: 3 to 8 searches, separated by commas");
  need(!others.some((a) => a.title.toLowerCase() === g.title.toLowerCase()), "another article has the same title");
  need(!others.some((a) => normalizeKeywords(a.keywords) === normalizeKeywords(g.keywords)), "another article has the same keywords");
  if (isNew) need(words >= 1000, `${words} words; at least 1000`);
  else if (!row) need(words >= Math.min(900, countWordsInBlocks(old.blocks) + 150), `${words} words; at least ${Math.min(900, countWordsInBlocks(old.blocks) + 150)}`);
  need(g.blocks[0].type === "p", "the text must begin with the answer, in a p");
  const heads = g.blocks.filter((b) => b.type === "h2" || b.type === "h3").map((b) => b.text.toLowerCase());
  need(g.blocks.filter((b) => b.type === "h2").length >= (isNew ? 4 : 3), `at least ${isNew ? 4 : 3} h2`);
  need(new Set(heads).size === heads.length, "two headings are the same");
  need(g.blocks.findIndex((b) => b.type === "h3") < 0 || g.blocks.findIndex((b) => b.type === "h2") < g.blocks.findIndex((b) => b.type === "h3"), "an h3 comes after an h2");
  g.blocks.forEach((b, i) => { const n = g.blocks[i + 1]; if (b.type[0] === "h") need(n && !(n.type === b.type || (b.type === "h3" && n.type === "h2")), `the heading "${b.text}" has no text`); });
  need(g.faq.length >= (isNew ? 4 : 3), `at least ${isNew ? 4 : 3} questions in faq`);
  const said = whole(g);
  need(!/<[a-z/][^>]*>|&[a-z]+;/i.test(said), "plain text, without HTML");
  need(!/\b(as an ai|language model|ai-generated)\b/i.test(said), "do not write about how the text was made");
  need((said.match(/\b(você|não|oração|senhor|nossa|uma|dos|das|para|los|las|del|señor|nuestra)\b/gi) ?? []).length < 6, "the text must be in English only");
  if (isNew) for (const l of [g.title, g.description, ...prose(g)]) need(!/—| – | -- /.test(l), `no dashes as punctuation: "${l.match(/.{0,40}(?:—| – | -- ).{0,30}/)?.[0]}"`);
  const before = new Set(old ? quotes(old) : []);
  for (const q of quotes(g)) before.has(q) ? warn(`${q} (it was already so: correct it, or name the translation: "(John 3:7, KJV)")`) : need(false, q);
  for (const d of findDuplicateBodyTexts([...others, { ...g }])) if (d.second === key(g)) need(false, `the same paragraph is in /${d.first}/: "${d.textPreview}"`);

  // links: [words](/pillar/slug/). The page shows any other address outside as plain text.
  const known = new Set([...fs.readFileSync(at("public/sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/protestantguide\.com([^<]*)<\/loc>/g)].map((m) => bare(m[1])));
  for (const a of all) known.add(`/${key(a)}`);
  const list = links(g), inside = new Set(list.filter((l) => l.href.startsWith("/")).map((l) => bare(l.href)));
  for (const l of list) {
    if (l.href.startsWith("/")) need(known.has(bare(l.href)), `link to a page that does not exist: ${l.href}`);
    else need(/^https:\/\/(guidecatholic|catholicbibleonline)\.com\/.+/.test(l.href), `only pages of this site may be linked in the text; other sites go to sources: ${l.href}`);
  }
  need(!inside.has(`/${key(g)}`), "the article links to itself");
  for (const b of g.blocks) if (b.type[0] === "h") need(!b.text.includes("]("), `no link in a heading: ${b.text}`);
  const guides = [...inside].filter((l) => !/^\/bible(\/|$)/.test(l)).length;
  need(guides >= (isNew ? 5 : 3) || row, `${guides} links to other articles of the site; at least ${isNew ? 5 : 3}`);

  need(g.sources.length >= (isNew ? 4 : 3) || row, `${g.sources.length} sources; at least ${isNew ? 4 : 3}`);
  need(new Set(g.sources.map((s) => s.url)).size === g.sources.length, "a source is repeated");
  const oldSources = new Set(old?.sources?.map((s) => s.url));
  await Promise.all(g.sources.filter((s) => !oldSources.has(s.url)).map(async ({ url }) => {
    let u;
    try { u = new URL(url); } catch { return need(false, `invalid source: ${url}`); }
    need(u.protocol === "https:", `use https: ${url}`);
    need(u.pathname !== "/" || u.search, `a source is a specific page, not a homepage: ${url}`);
    need(!/(^|\.)(wikipedia|reddit|quora|facebook|youtube|tiktok|medium)\.(org|com)$/.test(u.hostname), `not a source for this site: ${url}`);
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)" } });
      await r.body?.cancel();
      if (r.status === 404 || r.status === 410) need(false, `page not found (${r.status}): ${url}`);
      else if (!r.ok) warn(`answered ${r.status}, could not confirm: ${url}`);
    } catch (e) { warn(`did not open (${e.message}): ${url}`); }
  }));
  await checkWriting(g, old, need, warn, kind === "renew");
  return { problems, warnings, words, id: key(g) };
}

const kinds = () => KINDS.filter((k) => has(`daily/${k}.json`));

function register() {
  const store = JSON.parse(read(STORE)), done = log(), day = today(), t = new Date().toISOString();
  const due = new Map(renewals().map((x) => [x.id, x.year]));
  const left = skipped();
  for (const kind of kinds()) {
    const { facts, ...g } = JSON.parse(read(`daily/${kind}.json`));
    if (g.skip) {
      left.unshift({ kind: kind === "new" ? "new" : "improve", subject: g.skip.subject.trim(), reason: g.skip.reason.trim(), date: day, t });
      fs.rmSync(at(`daily/${kind}.json`));
      console.log(`skipped ${g.skip.subject.trim().replace(/,/g, "")}`);
      continue;
    }
    // the proofs of the text stay in the repository, outside the site
    if (facts?.length) { fs.mkdirSync(at(PROOFS), { recursive: true }); save(`${PROOFS}/${g.pillar}--${g.slug}.json`, facts); }
    const id = key(g), old = bySlug(id), i = store.findIndex((a) => key(a) === id);
    const article = kind === "new"
      ? { ...g, published: day, readMinutes: computeReadMinutes(g.blocks) }
      : { ...old, ...g, published: old.published, updated: day, readMinutes: computeReadMinutes(g.blocks) };
    if (i < 0) store.push(article);
    else store[i] = article;
    const year = kind === "renew" ? due.get(id) : undefined;
    done.unshift({ id, kind: kind === "new" ? "new" : "improved", ...(year && { year }), title: g.title, date: day, t });
    fs.rmSync(at(`daily/${kind}.json`));
    console.log(`${kind === "new" ? "new" : year ? `renewed for ${year}` : "improved"} ${id}`);
  }
  save(STORE, store);
  save(LOG, done);
  save(SKIPPED, left.slice(0, 200));
}

const [command, ...rest] = process.argv.slice(2);
if (command === "today") {
  const d = log().filter((l) => l.date === today()), of = (k) => d.find((l) => l.kind === k)?.id ?? "not yet";
  console.log(`${today()} | new: ${of("new")} | improved: ${of("improved")}`);
  for (const s of skipped().filter((x) => x.date === today())) console.log(`skipped today (${s.kind}): ${s.subject}`);
} else if (command === "calendar") {
  for (const x of renewals(rest[0])) console.log(`${x.start} | ${x.year} | ${x.id}`);
} else if (command === "find" && rest.length) {
  const want = rest.join(" ").toLowerCase().split(/[\s-]+/);
  for (const a of all) if (want.every((w) => `${a.slug} ${a.title} ${a.keywords}`.toLowerCase().includes(w))) console.log(`/${key(a)}/ | ${a.title} | ${countWordsInBlocks(a.blocks)} words | ${a.keywords}`);
} else if (command === "show" && bySlug(rest[0])) console.log(JSON.stringify(bySlug(rest[0]), null, 1));
else if (command === "next") {
  const done = log(), over = done.some((l) => l.kind === "improved" && l.date === today()), row = over ? null : renewals()[0];
  const waits = (l) => !l.year || Date.parse(today()) - Date.parse(l.date) < REST * 864e5; // a renewed article still gets its improvement, later
  const q = over || row ? null : queue().find((x) => !isPaused(x.id, 30) && !done.some((l) => l.id === x.id && waits(l)));
  if (!row && !q) console.log("DONE or EMPTY: an article was already improved today, or the queue needs new articles");
  else {
    const id = (row ?? q).id, a = bySlug(id), file = `daily/${row ? "renew" : "improve"}.json`;
    if (!a) throw new Error(`${id} is in ${DOC} but not on the site`);
    save(file, { pillar: a.pillar, slug: a.slug, title: a.title, description: a.description, keywords: a.keywords, updateNote: "", faq: a.faq ?? [], sources: a.sources ?? [], blocks: a.blocks });
    console.log(row ? `RENEW FOR ${row.year}: follow part 3b\nlook at: ${row.note}` : `searches: ${q.searches}\nlook at: ${q.note}`);
    console.log(`article: ${SITE}/${id}/ | ${countWordsInBlocks(a.blocks)} words, last change ${a.updated ?? a.published}\nEdit ${file}.`);
  }
} else if (command === "facts") {
  for (const k of kinds()) {
    const g = JSON.parse(read(`daily/${k}.json`)), old = all.find((a) => key(a) === key(g));
    if (!g.skip) console.log(`${k}:\n${unproven({ paragraphs: paragraphsOf(g), before: old ? paragraphsOf(old) : [], facts: g.facts, verified: scripture(g) }).join("\n") || "every sentence has its proof"}`);
  }
} else if (command === "check") {
  const found = [];
  for (const k of kinds()) found.push(await checkOne(k));
  found.flatMap((f) => f.warnings).forEach((w) => console.log(`Warning: ${w}`));
  const problems = found.length ? found.flatMap((f) => f.problems) : ["There is nothing in daily/"];
  if (has("daily/improve.json") && has("daily/renew.json")) problems.push("a renewal takes the place of the improved article: deliver only one of the two");
  problems.forEach((p) => console.log(`Problem: ${p}`));
  if (problems.length) process.exit(1);
  console.log(`OK: ${found.map((f) => `${f.id} (${f.words} words)`).join(", ")}`);
} else if (command === "register") register();
else if (command === "audit-quotes") for (const a of all) for (const q of quotes(a)) console.log(`${key(a)} | ${q}`);
else {
  console.error("Usage: npm run -s daily today | find <words> | show <slug> | next | calendar [date] | facts | check | register");
  process.exit(1);
}
