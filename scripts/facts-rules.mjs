/** What needs a proof on this site, and what may prove it (docs/writing-and-facts.md). Used by facts.mjs. */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const CALENDAR_YEAR = 2025; // dates from this year on are checked against the calendar, not against a page
/** A number after these words is a reference, not a year. */
export const REFERENCE_BEFORE = /(?:\bnos?\.|\b[Qq]uestions?|\bQ\.|\b[Cc]anons?|\b[Aa]rticles?|\b[Cc]hapters?|\b[Tt]hes[ie]s|\bPsalms?|\bDays?|\b[Pp]aragraphs?) ?[\d, and–-]*$/;
const ROMAN = "(?:X{0,3}(?:IX|IV|V?I{1,3}|V|X))";
const RULER = new RegExp(`\\b(?:Leo|Pius|Benedict|John Paul|Paul|John|Gregory|Clement|Innocent|Urban|Alexander|Julius|Henry|Edward|James|Charles|Louis|Frederick|Philip|George|William|Elizabeth|Mary) ${ROMAN}\\b(?!:)`, "g");
export function* references(s) {
  for (const [whole, word, n] of s.matchAll(/\b([Qq]uestion|[Cc]anon|[Aa]rticle|[Cc]hapter|[Tt]hesis) (\d{1,4})\b(?!:)/g)) {
    const roman = [[100, "c"], [90, "xc"], [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]].reduce(([left, out], [v, r]) => { while (left >= v) { out += r; left -= v; } return [left, out]; }, [+n, ""])[1];
    // "Q. 45", "45. Q", "Chapter XXV"; the number alone is enough when it stands in the words copied or just before them
    yield [whole, word.toLowerCase() === "chapter" || word.toLowerCase() === "article" ? [n, roman] : [n]];
  }
  for (const [name] of s.matchAll(RULER)) yield [name, [name]];
}
const CHURCHES = "Lutherans?|Reformed|Presbyterians?|Baptists?|Methodists?|Wesleyans?|Anglicans?|Episcopalians?|Pentecostals?|Assemblies of God|Congregationalists?|Mennonites?|Anabaptists?|Moravians?|Quakers?|Puritans?|Nazarenes?|Adventists?|Charismatics?|(?:Roman )?Catholics?|Orthodox|Calvinists?|Arminians?|Evangelicals?|Church of England|Southern Baptist Convention";
const TEACH = "believe|believes|teach|teaches|taught|hold|holds|reject|rejects|deny|denies|confess|confesses|baptize|baptizes|practice(?= (?:infant|believer|baptism|communion|closed|open|the|foot|full))|practices|say|says|use|uses|keep|keeps|celebrate|celebrates|observe|observes|call|calls|list|lists|mark|marks|require|requires|forbid|forbids|allow|allows|permit|permits|ordain|ordains|affirm|affirms|recognize|recognizes|do not|does not";
/** Words that make a sentence a statement of history or of a church's teaching even without a number. */
export const WEIGHTY = new RegExp(`\\b(?:(?<!what )(?:${CHURCHES})(?: \\w+){0,2} (?:${TEACH})|(?:(?:Church|Synod|Convention|Communion)(?:[–-]\\w+ Synod)?(?: \\(U\\.S\\.A\\.\\)| in America| of England| USA)?,?|Churches USA|(?:Christian )?tradition) (?:${TEACH}|has|points|places|puts)|(?:Confession|Catechism|Creed|Articles|Baptist Faith and Message|Book of Concord|Book of Common Prayer|Canons of Dort|Formula of Concord|Book of Discipline)(?: of [A-Z]\\w+)? (?:says?|teach(?:es)?|calls?|states?|defines?|answers?|describes?|asks?|rejects?|affirms?)|(?:Luther|Calvin|Zwingli|Wesley|Knox|Cranmer|Spurgeon|Edwards|Whitefield|Tyndale|Wycliffe|Hus|Bunyan|Melanchthon|Augustine|Lewis) (?:said|wrote|taught|called|argued|believed|rejected|held|kept|translated|preached|founded|was born|died)|founded|excommunicat\\w+|Council of [A-Z]\\w+|Diet of [A-Z]\\w+|burned at the stake|martyred|century|centuries|survey|statistics|(?:Greek|Hebrew|Latin) (?:word|verb|noun|Bible))\\b`);

/** The widest scope, how a sentence claims it, and the words the proof must then have. */
export const WIDE = "Protestants in general";
export const UNIVERSAL = new RegExp(`\\b(?:(?:all|every|most|nearly all|almost all) (?:Protestants?|Christians|evangelicals|churches)|(?<!what )Protestants(?: \\w+){0,2} (?:${TEACH})|Protestantism (?:${TEACH}))\\b`);
export const WIDE_EVIDENCE = /Protestant|evangelical|Reformation|Reformers|Christians|churches/i;
export const NARROW = ["one church or confession"];
export const SCOPES = {
  "Protestants in general": {},
  "one church or confession": { needs: new RegExp(`\\b(?:${CHURCHES}|Luther|Calvin|Zwingli|Wesley|Westminster|Heidelberg|Augsburg|Belgic|Dort|Concord|Confession|Catechism|Articles|Baptist Faith|Convention|Synod|Communion|Church|Vatican|Rome|Trent|canon)\\b`), say: "This is the teaching of one church; the sentence must say which" },
  history: {},
  "United States": { needs: /United States|U\.S\.|American?s?\b/, say: "This is about the United States only; the sentence must say so" },
  "meaning of the text": {},
};

/** Places anyone can write in, copies of copies, and our own sites. */
export const NOT_A_SOURCE = /(?:^|\.)(?:wikipedia\.org|wikimedia\.org|wikiwand\.com|fandom\.com|reddit\.com|quora\.com|facebook\.com|x\.com|twitter\.com|instagram\.com|tiktok\.com|youtube\.com|pinterest\.com|medium\.com|substack\.com|blogspot\.[a-z.]+|wordpress\.com|scribd\.com|answers\.com|goodreads\.com|brainyquote\.com|azquotes\.com|protestantguide\.com|guidecatholic\.com|catholicbibleonline\.com)$/;
let bible;
/** The World English Bible inside the project: "/bible/john/3/". */
export function local({ source }) {
  const m = source.match(/^\/bible\/([a-z0-9-]+)\/(\d+)\/$/);
  if (!m) return null;
  bible ??= JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, "data/web-bible-chapters.json.gz"))).toString("utf8"));
  const verses = bible[`${m[1]}/${m[2]}`]?.verses;
  return verses ? { text: verses.map((v) => v.text).join(" ") } : { error: `there is no chapter ${source}` };
}

/** An event the sentence tells, and how a source may tell it. "He joined the Order in 1222" is not proven by "he returned in 1222". */
export const EVENTS = [
  ["birth", /\b(?:was|were) born\b|\bborn (?:in|at|on|near)\b/i, /born|birth|\d{3,4} \d{3,4}/],
  ["death", /\bdied\b/i, /died|dies|death|dead|funeral|passed away|killed|martyr|executed|beheaded|\d{3,4} \d{3,4}/],
  ["joining", /\b(?:joined|entered) the (?:\w+ )?[A-Z]|\bbecame an? (?:Dominican|Franciscan|Jesuit|Carmelite|Benedictine|Augustinian|monk|nun|friar)\b/, /join|enter|habit|profess|became|novi|admitted|vows/],
  ["ordination", /\bordained\b/i, /ordain|ordination|priest|deacon|ordering/],
  ["canonization", /\bcanoni[sz]ed\b|\bdeclared (?:him|her|them)? ?(?:a |to be a )?saint/i, /canoni|declared|saint/],
  ["election", /\belected\b/i, /elect|chosen|chose|appointed|became/],
  ["foundation", /\bfounded\b/i, /found|establish|institut|began|created|start|organi/],
];
/** Rules of one country are not a subject of this site. */
export const PLACE = "United States";
export const placeNeeded = () => false;
export const STATES = /\b(?:Matthew|Mark|Luke|John|Paul) uses? an? (?:Greek|Hebrew)\b/;
/** "To see what comes next, read ..." sends the reader to another page and states nothing. */
export const POINTER = /^(?:To (?:see|learn|know|read|understand)\b.*\b(?:read|see|visit)\b|Read|See|Visit|Ask|Check|Call) /;
