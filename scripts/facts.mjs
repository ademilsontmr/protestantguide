/**
 * The proof of the facts in a text: a separate step from the writing (docs/writing-and-facts.md, part 2).
 *
 * The writer lists each statement with the page it comes from and the exact words of that page. This script opens every
 * page again and refuses the text when the words are not there, when a year, a pope or a number of the sentence is not in
 * the proof, or when a sentence that needs a proof has none. It cannot tell whether the writer understood the source, so
 * the rereading of part 2 is still needed. What needs a proof on this site is in facts-rules.mjs.
 */
import { plainText, sentences } from "./natural-language.mjs";
import * as rules from "./facts-rules.mjs";

export const norm = (s) => plainText(s).normalize("NFKD").replace(/[\u0300-\u036f\u00ad]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
/** A row of a table is one statement: its cells, joined by " | ". */
const isRow = (s) => s.includes(" | ");
const statements = (paragraphs) => [...new Set(paragraphs.flatMap((p) => (isRow(p) ? [plainText(p)] : sentences(p))))];
const quotesOf = (s) => [...plainText(s).matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((q) => q.split(" ").length >= 5);
const NUMBER = /\b\d{1,3}(?:[.,]\d{3})+\b|\b\d+(?:[.,]\d+)?(?= ?(?:%|percent\b|per cent\b|por cento\b|million\b|billion\b|milh|bilh))/g;
/** What a proof must contain, each one with its other spellings: years, big numbers, popes, numbered paragraphs. */
export function tokensOf(sentence) {
  const s = plainText(sentence), t = new Map();
  for (const m of s.matchAll(/(?<![:\d.,–-])\b([1-9]\d{2,3})\b(?![:\d]|[.,]\d)/g))
    if (+m[1] < rules.CALENDAR_YEAR && +m[1] >= 100 && !["911", "988"].includes(m[1]) && !rules.REFERENCE_BEFORE.test(s.slice(0, m.index)) && !/^ ?(?:words|pages|days|palavras|páginas|dias)\b/.test(s.slice(m.index + m[1].length))) t.set(m[1], [m[1]]);
  for (const [n] of s.matchAll(NUMBER)) t.set(n, [n]);
  for (const [name, spellings] of rules.references(s)) t.set(name, spellings);
  return t;
}
export const needsProof = (sentence, verified = []) => {
  const s = plainText(sentence);
  if (!isRow(s) && (!/[.!?]["')]*$/.test(s) || /\?["')]*$/.test(s))) return false;
  return tokensOf(s).size > 0 || quotesOf(s).some((q) => !isVerified(q, verified)) || (!rules.POINTER.test(s) && (rules.WEIGHTY.test(s) || rules.STATES.test(s) || rules.UNIVERSAL.test(s)));
};
/** Quotations of Scripture that another check already compared with the Bible of the site. */
const isVerified = (q, verified) => verified.some((v) => v.includes(norm(q)) || norm(q).includes(v));
const words = (s) => s.split(/\s+/).length;

async function pageText(url, tries = process.env.GITHUB_ACTIONS ? 3 : 2) {
  try { return await readPage(url); } catch (e) {
    if (tries <= 1 || /not a page of text|answered 4(?!29)/.test(e.message)) throw e;
    await new Promise((r) => setTimeout(r, 4000));
    return pageText(url, tries - 1);
  }
}
async function readPage(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (compatible; fact-check)" } });
  if (!r.ok) throw new Error(`answered ${r.status}`);
  if (!/html|text\/plain/.test(r.headers.get("content-type") ?? "")) throw new Error("is not a page of text; a PDF cannot be compared");
  const bytes = await r.arrayBuffer();
  let html = new TextDecoder("utf-8").decode(bytes);
  if (html.includes("\ufffd")) html = new TextDecoder("windows-1252").decode(bytes);
  return norm(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&([a-z])(?:acute|grave|circ|uml|tilde|cedil|ring);/gi, "$1").replace(/&(?:amp|[lr]dquo|[lr]squo|[nm]dash|hellip|quot|sect|laquo|raquo);/g, " ").replace(/&(?!#)[a-z]+\d*;/gi, " "));
}

/**
 * Problems in the facts of the texts. `before`: the paragraphs already published, whose sentences need no proof now.
 * `verified`: normalized quotations of Scripture that were compared with the Bible of the site.
 */
export async function factProblems({ paragraphs, before = [], facts, verified = [] }) {
  const problems = [], old = new Set(statements(before).map(norm)), all = statements(paragraphs);
  const fresh = all.filter((s) => !old.has(norm(s))), need = fresh.filter((s) => needsProof(s, verified));
  if (facts !== undefined && !Array.isArray(facts)) return { problems: ["facts must be a list"], missing: need, checked: 0, warnings: [] };
  if (!facts?.length) return { problems: need.length ? [`${need.length} sentences state a fact and there is no list of facts (docs/writing-and-facts.md, part 2)`] : [], missing: need, checked: 0, warnings: [] };

  const pages = new Map(), open = (url) => pages.get(url) ?? pages.set(url, pageText(url).then((text) => ({ text }), (e) => ({ error: e.message }))).get(url);
  const whole = all.map(norm).join(" | ");
  // The writer's own check is strict. In the Action some sites refuse GitHub's machines: there, a page that does not open
  // is only a warning, as long as most proofs were read again. Words that are missing from an open page always refuse.
  const lenient = !!process.env.GITHUB_ACTIONS, unread = [], proven = new Map(), scopes = Object.keys(rules.SCOPES);
  await Promise.all(facts.map(async (f, i) => {
    const claims = [f.claim].flat().filter(Boolean), say = (t) => problems.push(`Fact ${i + 1}: ${t}`);
    if (!claims.length || !f.source || !f.evidence) return say("needs claim, source and evidence");
    for (const c of claims) if (!whole.includes(norm(c))) say(`the claim is not in the text word for word: "${c}"`);
    if (!scopes.includes(f.scope)) return say(`scope must be one of: ${scopes.join(", ")}`);
    if ((words(f.evidence) < 4 && !/\.json$/.test(f.source)) || words(f.evidence) > 70) return say(`the evidence has ${words(f.evidence)} words; copy 4 to 70 words of the source, exactly`);
    if (claims.some((c) => rules.UNIVERSAL.test(plainText(c)))) {
      if (f.scope === rules.WIDE && !rules.WIDE_EVIDENCE.test(f.evidence)) return say(`the claim speaks of ${rules.WIDE} and the evidence does not: "${f.evidence}"`);
      if (rules.NARROW.includes(f.scope)) return say(`the claim speaks of ${rules.WIDE}, but its scope is "${f.scope}"`);
    }
    const here = rules.local(f); // a file of this project: the Bible, the calendar
    let text;
    if (here !== null) {
      if (here.error) return say(here.error);
      text = norm(here.text);
    } else {
      let url;
      try { url = new URL(f.source); } catch { return say(`invalid source: ${f.source}`); }
      if (url.protocol !== "https:" || rules.NOT_A_SOURCE.test(url.hostname)) return say(`${url.hostname} is not a source; find the document it relies on`);
      const page = await open(url.href);
      if (page.error && !lenient) return say(`the page could not be read (${page.error}); prove it with another page: ${f.source}`);
      if (page.error) unread.push(f);
      else text = page.text;
    }
    if (text !== undefined) {
      const at = text.indexOf(norm(f.evidence));
      if (at < 0) return say(`these words are not in ${f.source}: "${f.evidence}"`);
      f.page = text;
      f.start = text.slice(Math.max(0, at - 40), at);
    }
    for (const c of claims) for (const s of fresh) if (norm(s).includes(norm(c)) || norm(c).includes(norm(s))) proven.set(s, [...(proven.get(s) ?? []), f]);
  }));
  if (unread.length > facts.length / 2) problems.push(`${unread.length} of ${facts.length} sources did not open, too many to trust the rest`);

  const missing = [];
  for (const s of need) {
    const proofs = proven.get(s);
    if (!proofs) { missing.push(s); continue; }
    const claims = proofs.flatMap((f) => [f.claim].flat()).map(norm), said = norm(s).split(" "), told = new Set(claims.filter((c) => norm(s).includes(c)).flatMap((c) => c.split(" ")));
    if (!claims.some((c) => c.includes(norm(s))) && said.filter((w) => told.has(w)).length < said.length / 2) problems.push(`The proof covers only a small part of this sentence; claim the whole statement: "${s}"`);
    // a numbered paragraph may stand just before the words copied; an unread page cannot show it
    const shown = ` ${proofs.map((f) => `${f.start ?? ""} ${norm(f.evidence)}`).join(" ")} `.replace(/ pp (?=[ivxl]+ )/g, " "); // "PAULUS PP. VI"
    const absent = [...tokensOf(s)].filter(([, spellings]) => !spellings.some((x) => shown.includes(` ${norm(x)} `))).map(([name]) => name);
    if (absent.length && !proofs.some((f) => unread.includes(f))) problems.push(`The proof of this sentence does not mention ${absent.join(", ")}: "${s}"`);
    const missingEvent = rules.EVENTS.filter(([, told, source]) => /\b\d{3,4}\b/.test(s) && told.test(s.replace(/"[^"]*"/g, "")) && !source.test(shown)).map(([name]) => name);
    if (missingEvent.length && !proofs.some((f) => unread.includes(f))) problems.push(`The words copied do not tell the ${missingEvent.join(" or ")}, only something near it; copy the words that do: "${s}"`);
    if (rules.placeNeeded(s) && !proofs.some((f) => f.scope === rules.PLACE)) problems.push(`This sentence states a rule of one country and no proof is from there; prove it with a source of that country, scope "${rules.PLACE}": "${s}"`);
    for (const q of quotesOf(s)) if (!isVerified(q, verified) && !proofs.some((f) => f.page?.includes(norm(q)) || unread.includes(f))) problems.push(`This quotation is not in its source, word for word: "${q}"`);
    if (rules.UNIVERSAL.test(s) && !proofs.some((f) => f.scope === rules.WIDE)) problems.push(`Nothing proves that this is about ${rules.WIDE}: "${s}"`);
    for (const scope of new Set(proofs.filter((f) => !/\.json$/.test(f.source)).map((f) => f.scope))) if (rules.SCOPES[scope].needs && !rules.SCOPES[scope].needs.test(s)) problems.push(`${rules.SCOPES[scope].say}: "${s}"`);
  }
  for (const s of missing) problems.push(`No proof: "${s}"`);
  return { problems, missing, checked: facts.length, warnings: unread.map((f) => `Did not open here, proven only by the writer: ${f.source}`) };
}

/** The sentences without a proof yet, for the writer. */
export function unproven({ paragraphs, before = [], facts = [], verified = [] }) {
  const old = new Set(statements(before).map(norm)), claims = facts.flatMap((f) => [f.claim].flat().filter(Boolean)).map(norm);
  return statements(paragraphs).filter((s) => !old.has(norm(s)) && needsProof(s, verified) && !claims.some((c) => norm(s).includes(c) || c.includes(norm(s))))
    .map((s) => `- ${s}\n    must prove: ${[...tokensOf(s).keys(), ...quotesOf(s).filter((q) => !isVerified(q, verified)).map((q) => `"${q}"`)].join("; ") || "the statement itself"}`);
}
