/**
 * Does the text sound like a person who knows the subject? Finds the habits that make a page sound like a machine:
 * slogans, contrasts for effect, chains of tiny sentences, openings that say nothing and sentences repeated from a mold.
 * The rules for the writer, with examples, are in docs/writing-and-facts.md. Used by daily.mjs (the texts of the day)
 * and by audit-language.mjs (the whole site).
 *
 * It only finds patterns that can be described. A text that passes is not good yet: the writer still has to read it aloud.
 */

/** Links as the reader sees them, straight quotes, no tags. */
const ENTITY = { amp: "&", quot: '"', ldquo: '"', rdquo: '"', apos: "'", lsquo: "'", rsquo: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", lt: "<", gt: ">" };
export const plainText = (s) =>
  s.replace(/\[([^\]]*)\]\((?:\/|https?:)[^)\s]*\)/g, "$1").replace(/\*\*/g, "").replace(/<[^>]+>/g, "").replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&([a-z]+);/gi, (e, n) => ENTITY[n] ?? e).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

const ABBREVIATION = /\b(?:St|Sts|Dr|Fr|Mr|Mrs|Ms|Rev|Msgr|Bl|Ven|no|nos|cf|vol|ch|v|vv|can|cann|art|c|ca|U\.S|a\.m|p\.m|A\.D|B\.C|e\.g|i\.e|[A-Z])\.$/;
/** Sentences of a paragraph; "St. Paul" and "no. 1376" do not end one. */
export function sentences(paragraph) {
  const out = [];
  for (const piece of plainText(paragraph).split(/(?<=[.!?]["')]*)\s+(?=["'(]*[A-Z0-9])/)) {
    if (out.length && ABBREVIATION.test(out.at(-1))) out[out.length - 1] += ` ${piece}`;
    else out.push(piece);
  }
  return out.filter(Boolean);
}
const wordCount = (s) => s.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
/** Text inside quotation marks belongs to someone else: Scripture and the Fathers may be as terse as they like. */
const own = (s) => s.replace(/"[^"]*"/g, '""').replace(/(^|[ (])"(?!")[^"]*$/, '$1""'); // a quotation may go on in the next sentence

/** "need clarity before sentiment": two bare ideas around "before". Times and actions ("before Mass", "before receiving") are fine. */
const TIMES = "mass|nightfall|begin|communion|confession|bed|bedtime|dawn|sunrise|sunset|noon|midnight|breakfast|lunch|dinner|supper|meals?|work|school|sleep|birth|death|christmas|easter|lent|advent|pentecost|marriage|baptism|ordination|surgery|exams?|travel|then|that|this|they|there|these|those|christ|jesus|pilate|others?|people|anyone|everyone|again|vatican|leaving|you|your|each|every|some|any|what|when|will|must|have|with|from|about|after|also|long|just|even|shortly|immediately|right|night|week|month|year|hours?|days?|weeks?|months?|years?|minutes?|moments?|centuries|decades|ever|never|once|kneel|come|came|stand|stood|appear(?:ed)?|bow(?:ed)?|went|lived|died|said|happened|existed|began|none|before|minutes";
const BEFORE = new RegExp(`\\b(?!(?:${TIMES})\\b)[a-z]{4,} before (?!(?:${TIMES})\\b)(?![a-z]+ing\\b)[a-z]{4,}(?=[.,;:!?]|$)`);

/** "Stephen's blood follows Bethlehem's song", "Depth beats a cluttered checklist". */
const MAXIM_VERBS = "orders|beats|guards|anchors|shapes|echoes|mirrors|refuses|outlasts|crowns|frames|deserves|feeds|steadies|sharpens|trains|softens|grounds|outranks|trumps|matters|lingers|heals|answers|disciplines|humbles";
const MAXIM = new RegExp(`^(?!(?:He|She|It|This|That|There|Who|What|When|Where|Why|How|If|In|On|At|So|But|And|Today|Now|Then)\\b)(?:(?:[\\w'-]+ ){1,4}(?:${MAXIM_VERBS})(?: [\\w'-]+){0,6}|(?:[\\w'-]+ ){0,2}[\\w-]+'s [\\w'-]+ (?:follows|precedes|meets|completes|names|serves|becomes) (?:[\\w'-]+ ){0,2}[\\w-]+'s [\\w'-]+)[.!]$`);

/** The first sentence of a page or section must give something. These give nothing. */
const HOLLOW = /^(?:(?:American |Many |Most |Some )?(?:Catholics|Christians|Families|Parents|Believers|Readers) (?:approaching|seeking|searching|looking|wondering|navigating|who (?:want|seek|search|wonder|approach))|Few (?:things|feasts|prayers|questions|saints|moments)|There is something|There(?:'s| is) a reason|Throughout (?:history|the ages|the centuries)|Since the dawn|For (?:centuries|generations|millennia),|In a world|In an age|At its (?:heart|core)|At first glance|Imagine |Picture |Have you ever|Ever wondered|When it comes to|This (?:guide|article|page) (?:explains|explores|separates|offers|walks|focuses|will)|Below you will|In this (?:guide|article))/i;

/** "X, not Y": honest once or twice, a tic after that. */
const CONTRAST = /(?:,| but|;) (?:and )?(?:not|never) (?!(?:only|all|every|even|yet|until|because|long|far|least|once|always|in the United States|on)\b)(?:[\w'-]+ ?){1,9}(?=[.,;:!?)]|$)|\bnot (?:just|merely|simply|only) [^.;]{2,80}?,? but\b|\b(?:is|are|was) (?:not|never) (?:an? |the )?[\w' -]{2,40}[,;] (?:it|they|but|he|she)\b|\brather than (?:an? |the )?[\w'-]+(?: [\w'-]+){0,4}\.$/;

/** Figures and formulas found again and again in old pages of this family of sites. */
const EMPTY = /\b(?:(?:journey|story|road|path|star|way) is (?:ours|our own|yours)|(?:has|does|is|might) (?:God|Christ|the Lord) (?:giving|given|asking|calling|inviting) (?:you|me|us)|spiritual key|portable catechesis|echo the altar|filler|floating icon|the mystery is stable|real cost|kitchen-table|scorekeeper|theatrical|vague inspiration|branding exercises?|collapses into|refuses? that bargain|refuse to split|entering a stream|is formation, not|catechize as effectively|invites? us to (?:reflect|consider|embrace|ponder)|reminds? us that|speaks? to (?:the heart|our)|serves as a (?:powerful |beautiful )?reminder|a (?:powerful|profound|beautiful) reminder|rich (?:history|heritage|tradition)|timeless|deeply rooted|spiritual journey|faith journey|more than just|stands as)\b/i;

/** "to seek, to find, to worship, and to go home": a row of verbs for the music of it. */
const SERIES = /[:,] to [a-z]+, to [a-z]+,? (?:and )?to [a-z]+/;

export const MAX_CONTRASTS = 3, MAX_PAIRS = 2, SHORT = 7;
const quote = (s) => `"${s.length > 150 ? `${s.slice(0, 147)}...` : s}"`;

/** Words said to God may be as short, balanced and repeated as they like. */
const CALLED = /^(?:(?:and|come|dear|heavenly|almighty|gracious|loving|merciful|eternal|holy|our|my|o|most|good|sweet|blessed) )*(?:lord|father|god|jesus|christ|spirit|savior|shepherd|mother|mary|yahweh|(?:st\.|saint) [a-z]+)(?: (?:jesus|christ|god|almighty|and [a-z]+|of [a-z ]{1,30}|in heaven|our [a-z]+|the [a-z]+))*,/i;
const isPrayer = (p) => /\bAmen[.!]?["']?$/.test(p) || (CALLED.test(p) && /\b(?:you|your|thee|thy|grant|me|us)\b/i.test(p));

/** Every habit found in the paragraphs, as { kind, text }. */
export function findHabits(all) {
  const paragraphs = all.filter((p) => !isPrayer(plainText(p)));
  const found = [], add = (kind, text) => found.push({ kind, text });
  const seen = new Map();
  for (const paragraph of paragraphs) {
    const list = sentences(paragraph);
    if (list.length && HOLLOW.test(list[0])) add("opening", list[0]);
    let run = [];
    for (const s of [...list, ""]) {
      if (s && /[a-z]/.test(s) && /[.!]["')]*$/.test(s) && wordCount(s) <= SHORT) { run.push(s); continue; }
      if (run.length >= 3) add("staccato", run.join(" "));
      run = [];
    }
    for (const s of list) {
      const t = own(s), n = wordCount(s);
      const whole = /[.!?]["'”’)]*$/.test(s); // a cell of a table or a line of a creed is not a sentence
      if (n <= 16 && BEFORE.test(t)) add("slogan", s);
      if (n <= 9 && n >= 3 && !/\d|"|:/.test(t) && MAXIM.test(t)) add("maxim", s);
      if (whole && CONTRAST.test(t)) add("contrast", s);
      const halves = t.split("; ");
      if (whole && halves.length === 2 && halves.every((h) => wordCount(h) <= 9 && !/\d/.test(h))) add("pair", s);
      if (EMPTY.test(t) || SERIES.test(t)) add("empty", s);
      if (n >= 7) {
        const key = s.toLowerCase().replace(/[^a-z0-9 ]/g, "");
        seen.set(key, [(seen.get(key)?.[0] ?? 0) + 1, s]);
      }
    }
  }
  for (const [times, s] of seen.values()) if (times > 1) found.push({ kind: "repeated", text: s, times });
  return found;
}

const SAY = {
  opening: "This opening gives the reader nothing; begin with the answer or a fact",
  staccato: "Three or more tiny sentences in a row; join them and say how one leads to the other",
  slogan: 'A slogan in the shape "X before Y"; say what to do and why',
  maxim: "A maxim for effect; say plainly what happened, who did it or what the Church teaches",
  empty: "A figure or stock formula that says nothing; give the fact behind it",
  repeated: "The same sentence appears twice in the page",
};

/** Problems that stop a new or improved text. A contrast or a balanced pair is a tic only when it comes back. */
export function languageProblems(paragraphs, { page = false } = {}) {
  // a whole old page may have a few more, by its length
  const room = page ? Math.floor(paragraphs.join(" ").split(/\s+/).length / 400) : 0;
  const found = findHabits(paragraphs), problems = [];
  // in an old page a fact may come back once in the questions, and a line of the liturgy always
  const allowed = (h) => page && h.kind === "repeated" && (h.times < 3 || /^["“]|[,"”]$/.test(h.text));
  for (const { kind, text } of found.filter((h) => !allowed(h))) if (SAY[kind]) problems.push(`${SAY[kind]}: ${quote(text)}`);
  for (const [kind, max, say] of [["contrast", Math.max(MAX_CONTRASTS, room), '"X, not Y" and its variations'], ["pair", Math.max(MAX_PAIRS, room), "Short balanced halves around a semicolon"]]) {
    const all = found.filter((f) => f.kind === kind);
    if (all.length > max) problems.push(`${say}: ${all.length} times, at most ${max} in a page. Say directly what is true:\n${all.map((f) => `    ${quote(f.text)}`).join("\n")}`);
  }
  return problems;
}
