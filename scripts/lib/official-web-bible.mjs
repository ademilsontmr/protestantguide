import zlib from "node:zlib";

/**
 * Reads the World English Bible from its publisher, eBible.org (public domain, "Yahweh" edition), in USFM.
 * Poetry keeps one line per `\q` paragraph; prose joins with a space. Footnotes, cross references, headings, speakers and
 * psalm titles are not verse text and stay out; "Selah" is part of the verse. The verses the WEB leaves out on textual
 * grounds (Acts 8:37…) are only a footnote there, so they arrive empty and are listed in `omittedVerses`.
 */
export const OFFICIAL_URL = "https://ebible.org/Scriptures/eng-web_usfm.zip";

const CODES = "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split(" ");
const PROSE = new Set(["p", "m", "mi", "nb", "pi", "pi1", "pc", "li", "li1"]);
const POETRY = /^q\d?$/;
const NOT_TEXT = new Set(["id", "ide", "h", "toc1", "toc2", "toc3", "mt1", "mt2", "mt3", "ms1", "s1", "cl", "cp", "d", "sp", "b", "ip", "is1", "ili"]);

/** The text files of a zip archive: [[name, text]]. */
export function unzip(buf) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error("the official file is not a zip archive");
  const files = [];
  for (let i = 0, at = buf.readUInt32LE(end + 16); i < buf.readUInt16LE(end + 10); i++) {
    const [method, size, name, extra, comment, local] = [buf.readUInt16LE(at + 10), buf.readUInt32LE(at + 20), buf.readUInt16LE(at + 28), buf.readUInt16LE(at + 30), buf.readUInt16LE(at + 32), buf.readUInt32LE(at + 42)];
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28), data = buf.subarray(start, start + size);
    const file = buf.toString("utf8", at + 46, at + 46 + name);
    if (/\.usfm$/i.test(file)) files.push([file, (method ? zlib.inflateRawSync(data) : data).toString("utf8")]);
    at += 46 + name + extra + comment;
  }
  return files;
}

/** One book in USFM → { chapter: { verses: [{ verse, text }], omitted: [] } }. Throws on a marker it does not know. */
export function parseUsfm(usfm) {
  const clean = usfm
    .replace(/\\(f|x) .*?\\\1\*/gs, "")
    .replace(/\\\+?w ([^|\\]*)(?:\|[^\\]*)?\\\+?w\*/g, "$1")
    .replace(/\\(qs|wj|\+wh|bk|\+bk|k) (.*?)\\\1\*/gs, "$2");
  const chapters = {};
  let chapter = 0, verse = 0, poetry = false, broke = false;
  const add = (raw) => {
    const text = raw.replace(/\s+/g, " ").trim();
    if (!text || !verse) return;
    const parts = chapters[chapter][verse];
    if (parts.length) parts.push(broke ? "\n" : " ");
    parts.push(text);
    broke = false;
  };
  for (const line of clean.split(/\r?\n/)) {
    const m = /^\\([a-z]+\d?)(?:\s+(.*))?$/s.exec(line.trim());
    if (!m) { if (line.includes("\\")) throw new Error(`unknown USFM: ${line.slice(0, 80)}`); add(line); continue; }
    const [, tag, rest = ""] = m;
    if (/\\/.test(rest) && !NOT_TEXT.has(tag)) throw new Error(`unknown USFM: ${line.slice(0, 80)}`);
    if (tag === "c") { chapter = Number(rest); verse = 0; chapters[chapter] = {}; }
    else if (tag === "v") {
      const [, n, text] = /^(\d+)\s*(.*)$/s.exec(rest);
      verse = Number(n);
      if (chapters[chapter][verse]) throw new Error(`verse ${chapter}:${verse} appears twice`);
      chapters[chapter][verse] = [];
      add(text);
    } else if (POETRY.test(tag) || PROSE.has(tag)) {
      const now = POETRY.test(tag);
      broke = now || poetry;
      poetry = now;
      add(rest);
    } else if (!NOT_TEXT.has(tag)) throw new Error(`unknown USFM marker \\${tag}`);
  }
  return Object.fromEntries(Object.entries(chapters).map(([c, list]) => {
    const all = Object.entries(list).map(([v, parts]) => ({ verse: Number(v), text: parts.join("") }));
    return [c, { verses: all.filter((v) => v.text), omitted: all.filter((v) => !v.text).map((v) => v.verse) }];
  }));
}

/** The whole Bible in the shape of data/web-bible-chapters.json.gz. `books` is listBibleBooks(). */
export function officialBible(zip, books, translation) {
  const files = new Map(unzip(zip).map(([, text]) => [/^\uFEFF?\\id (\w{3})/.exec(text)?.[1], text])), bible = {};
  books.forEach((book, i) => {
    const text = files.get(CODES[i]);
    if (!text) throw new Error(`the official file has no ${book.name}`);
    for (const [c, { verses, omitted }] of Object.entries(parseUsfm(text)))
      bible[`${book.slug}/${c}`] = { reference: `${book.name} ${c}`, verses, translation, ...(omitted.length && { omittedVerses: omitted }) };
  });
  return bible;
}

export async function download(fetcher = fetch, wait = 5000) {
  let error;
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((r) => setTimeout(r, wait * i));
    try {
      const r = await fetcher(OFFICIAL_URL, { signal: AbortSignal.timeout(60_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) { error = e; }
  }
  throw new Error(`eBible.org: ${error.message}`);
}

/** Verses whose text is not the same: [{ ref, ours, official }]. Line breaks do not count. */
export function differences(ours, official) {
  const flat = (b) => new Map(Object.values(b).flatMap((c) => c.verses.map((v) => [`${c.reference}:${v.verse}`, v.text.replace(/\s+/g, " ")])));
  const a = flat(ours), b = flat(official);
  return [...new Set([...a.keys(), ...b.keys()])].filter((k) => a.get(k) !== b.get(k)).map((ref) => ({ ref, ours: a.get(ref) ?? "", official: b.get(ref) ?? "" }));
}
