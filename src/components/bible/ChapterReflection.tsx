import type { ChapterReflection as Reflection } from "@/data/bibleReflections/types";
import type { BibleVerse } from "@/lib/bibleApi";

/** A verse taken from the middle of a speech has a quotation mark without its pair: drop it at the ends, add it inside. */
function balancedQuotes(verse: string): string {
  let text = verse.replace(/\s+/g, " ").replace(/“ ?‘ ?“/g, "“").trim();
  const surplus = () => text.split("“").length - text.split("”").length;
  if (surplus() > 0) text = text.replace(/^[“‘\s]+/, "");
  if (surplus() < 0) text = text.replace(/[”’\s]+$/, "");
  if (/^‘/.test(text) && !/[.,;:!?]’/.test(text)) text = text.slice(1);
  if (surplus() > 0) text += "”";
  if (surplus() < 0) text = `“${text}`;
  return text;
}

/** Devotional reflection on one chapter, shown below the Scripture text. */
export function ChapterReflection({
  reflection,
  chapterName,
  verses,
}: {
  reflection: Reflection;
  /** "Genesis 7" or "Psalm 12". */
  chapterName: string;
  verses?: BibleVerse[];
}) {
  const focus = verses?.find((v) => v.verse === reflection.verse);
  return (
    <section aria-labelledby="chapter-reflection" className="mt-12">
      <h2 id="chapter-reflection" className="font-display text-2xl font-bold text-primary">
        Reflection on {chapterName}: {reflection.title}
      </h2>
      {focus && (
        <blockquote className="mt-5 border-l-4 border-accent pl-4 text-base italic leading-relaxed text-text">
          {balancedQuotes(focus.text)}
          <cite className="mt-1 block text-sm not-italic text-text-muted">
            {chapterName}:{reflection.verse}
          </cite>
        </blockquote>
      )}
      {reflection.text.map((para, i) => (
        <p key={i} className="mt-4 text-base leading-relaxed text-text">
          {para}
        </p>
      ))}
      <p className="mt-5 rounded-xl bg-accent/10 px-4 py-3 text-base leading-relaxed text-text">
        <strong className="text-primary">To think about:</strong> {reflection.ask}
      </p>
    </section>
  );
}
