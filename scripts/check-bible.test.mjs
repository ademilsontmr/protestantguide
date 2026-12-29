// node --test scripts/check-bible.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import zlib from "node:zlib";
import { differences, parseUsfm, unzip } from "./lib/official-web-bible.mjs";
import { compare, sample } from "./check-bible.mjs";

test("USFM: poetry, prose, notes, Selah, titles and omitted verses", () => {
  const { 3: c } = parseUsfm(String.raw`\id PSA
\c 3
\d A Psalm by David.
\q1
\v 1 \w Yahweh|strong="H3068"\w*, how\f + \fr 3:1 \ft A \+wh x\+wh* note.\f* many!
\q2 Many rise. \qs Selah.\qs*
\p
\v 2 “\wj \+w Truly|strong="G1"\+w* so.\wj*”
\p
\v 3 \f + \fr 3:3 \ft Some add a verse.\f*
\v 4 One
\p two
\q1 three
\p four`);
  assert.deepEqual(c.verses, [{ verse: 1, text: "Yahweh, how many!\nMany rise. Selah." }, { verse: 2, text: "“Truly so.”" }, { verse: 4, text: "One two\nthree\nfour" }]);
  assert.deepEqual(c.omitted, [3]);
  assert.throws(() => parseUsfm("\\c 1\n\\v 1 a\n\\zz b"), /unknown USFM/);
  assert.throws(() => parseUsfm("\\c 1\n\\v 1 a \\add b\\add*"), /unknown USFM/);
});
/** A zip with one compressed file, enough for unzip(). */
function zip(name, text) {
  const data = zlib.deflateRawSync(text), n = Buffer.from(name), local = Buffer.alloc(30), central = Buffer.alloc(46), end = Buffer.alloc(22);
  local.writeUInt32LE(0x04034b50); local.writeUInt16LE(n.length, 26);
  central.writeUInt32LE(0x02014b50); central.writeUInt16LE(8, 10); central.writeUInt32LE(data.length, 20); central.writeUInt16LE(n.length, 28);
  end.writeUInt32LE(0x06054b50); end.writeUInt16LE(1, 10); end.writeUInt32LE(30 + n.length + data.length, 16);
  return Buffer.concat([local, n, data, central, n, end]);
}
const books = [{ slug: "genesis", name: "Genesis", chapters: 2 }], file = "\\id GEN\n\\c 1\n\\p\n\\v 1 In the beginning.\n\\c 2\n\\p\n\\v 1 So it was.";
const bible = (first = "In the beginning.") => ({ "genesis/1": { reference: "Genesis 1", verses: [{ verse: 1, text: first }] }, "genesis/2": { reference: "Genesis 2", verses: [{ verse: 1, text: "So it was." }] } });
const fetcher = (o = {}) => async (url) => {
  if (url.includes("ebible")) return o.down ? new Response("", { status: 503 }) : new Response(zip("GEN.usfm", o.file ?? file));
  return Response.json({ verses: o.live ?? bible()[/genesis\/\d/.exec(url)[0]].verses });
};
const run = (o, ours = bible()) => compare({ ours, books, quotes: async () => o.quotes ?? [], t: 0, fetcher: fetcher(o), wait: 0 });

test("the archive and the differences", () => {
  assert.deepEqual(unzip(zip("a.usfm", "text")), [["a.usfm", "text"]]);
  assert.throws(() => unzip(Buffer.from("<html>not a zip, an error page</html>")), /not a zip/);
  assert.deepEqual(differences(bible("In the\nbeginning."), bible()), []);
  assert.equal(differences(bible("At first."), bible())[0].ref, "Genesis 1:1");
});
test("equal, changed, wrong on the site, a bad quotation and a source that is down", async () => {
  const ok = await run({});
  assert.deepEqual([ok.verses, ok.changed, ok.live, ok.liveBad, ok.quotes, ok.errors], [2, 0, 1, [], [], []]);
  assert.equal((await run({ file: file.replace("So it", "Thus it") })).examples[0].official, "Thus it was.");
  assert.deepEqual((await run({ live: [] })).liveBad, ["genesis/1"]);
  assert.equal((await run({ quotes: ["a | b"] })).quotes.length, 1);
  assert.match((await run({ down: true })).errors[0], /eBible\.org: HTTP 503/);
});
test("the sample changes every week and stays inside the book", () => assert.deepEqual([0, 1, 2].map((w) => sample(books, w * 6048e5)[0]), ["genesis/1", "genesis/2", "genesis/1"]));
