/** Prints reflections for review: npx tsx scripts/print-reflections.ts jeremiah 3 17 29 */
import path from "path";
import { pathToFileURL } from "url";
import type { BookReflections } from "../src/data/bibleReflections/types";
const [slug, ...chapters] = process.argv.slice(2);
const book: BookReflections = (await import(pathToFileURL(path.resolve(`src/data/bibleReflections/${slug}.ts`)).href)).default;
for (const n of chapters.length ? chapters.map(Number) : Object.keys(book.chapters).map(Number)) {
  const r = book.chapters[n];
  console.log(`## ${slug} ${n}:${r.verse} ${r.title}\n${r.text.join("\n")}\n? ${r.ask}\n`);
}
