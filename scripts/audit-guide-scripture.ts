/** Fails when a Bible quotation in the quiz results or the PDF guide differs from the vendored WEB text. */
import fs from "fs";
import zlib from "zlib";
import * as chapters from "../src/data/faithGuide/chapters";
import * as portrait from "../src/data/faithGuide/portrait";

type Chapter = { verses: { verse: number; text: string }[] };
const bible: Record<string, Chapter> = JSON.parse(
  zlib.gunzipSync(fs.readFileSync("data/web-bible-chapters.json.gz")).toString("utf8")
);
const normalize = (s: string) => s.replace(/[“”‘’"']|^…|…$/g, "").replace(/\s+/g, " ").trim();

const problems: string[] = [];
let checked = 0;

function check(v: { ref: string; at: string; text: string }) {
  checked++;
  const m = /^(.+)\/(\d+):(\d+)(?:-(\d+))?$/.exec(v.at);
  if (!m) return void problems.push(`${v.ref}: bad location "${v.at}"`);
  const [, book, chapter, from, to] = m;
  const label = `${chapter}:${from}${to ? `-${to}` : ""}`;
  const bookSlug = v.ref.slice(0, v.ref.lastIndexOf(" ")).toLowerCase().replace(/ /g, "-").replace(/^psalm$/, "psalms");
  if (!v.ref.endsWith(` ${label}`) || bookSlug !== book) problems.push(`${v.ref}: label does not match ${v.at}`);
  const verses = bible[`${book}/${chapter}`]?.verses.filter((x) => x.verse >= +from && x.verse <= +(to ?? from)) ?? [];
  const source = normalize(verses.map((x) => x.text).join(" "));
  if (!source.includes(normalize(v.text))) problems.push(`${v.ref}: text differs\n  guide: ${v.text}\n  WEB:   ${source}`);
}

function walk(value: unknown) {
  if (!value || typeof value !== "object") return;
  const v = value as { ref?: unknown; at?: unknown; text?: unknown };
  if (typeof v.ref === "string" && typeof v.at === "string" && typeof v.text === "string") check(v as never);
  Object.values(value).forEach(walk);
}
walk(chapters);
walk(portrait);

// Every reading in the plans must be a real chapter with those verses.
const readings = [
  ...chapters.THIRTY_DAYS.flatMap((w) => w.days),
  ...Object.values(portrait.AREAS).flatMap((a) => a.week.map((d) => d.passage)),
];
for (const r of readings) {
  const m = /^(.+) (\d+)(?::(\d+)(?:-(\d+))?)?$/.exec(r);
  const book = m?.[1].toLowerCase().replace(/ /g, "-").replace(/^psalm$/, "psalms");
  const last = m && Number(m[4] ?? m[3] ?? 1);
  if (!m || !bible[`${book}/${m[2]}`]?.verses.some((v) => v.verse === last)) problems.push(`Reading not found: ${r}`);
}
const paths = Object.values(portrait.AREAS).flatMap((a) => [a.companion.path, ...a.reading.map((x) => x.path)]);
for (const p of paths) {
  if (!fs.existsSync(`public/article-data${p.replace(/\/$/, "")}.json`)) problems.push(`Article not found: ${p}`);
}
const days = chapters.THIRTY_DAYS.flatMap((w) => w.days).length;
if (days !== 30) problems.push(`The 30-day plan has ${days} readings`);

if (problems.length) {
  console.error(`Guide audit FAILED:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`Guide audit PASSED: ${checked} quotations match the WEB text, ${readings.length} readings and ${paths.length} links exist.`);
