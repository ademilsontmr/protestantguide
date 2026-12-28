/** Site search, in the reader's browser: every word must be in the title, the category, the summary or the keywords. */
export interface Searchable {
  title: string;
  excerpt: string;
  category: string;
  keywords?: string;
}

const STOP_WORDS = new Set("a about an and are as at be by can do does for from how i in is it me my of on or our should that the this to was we what when where which who why with you your".split(" "));
const SAME: Record<string, string> = { psalms: "psalm", first: "1", second: "2", third: "3" };

/** Lower case, no accents or punctuation: "Lord's" and "Lords" are the same word. */
export function words(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => SAME[w] ?? w);
}

/** Plural to singular, enough to match by the start of the word: "prayers" finds "prayer", "anxieties" finds "anxiety". */
const singular = (w: string) => (w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) : w.length > 3 && w.endsWith("s") && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w);

/** One letter missing, extra, wrong or swapped with its neighbor. */
function nearlyEqual(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

export interface SearchEntry<T> {
  item: T;
  title: string[];
  rest: string[];
}

export function buildSearchIndex<T extends Searchable>(items: T[]): SearchEntry<T>[] {
  return items.map((item) => ({ item, title: words(item.title), rest: words(`${item.category} ${item.excerpt} ${item.keywords ?? ""}`) }));
}

function rank<T>(index: SearchEntry<T>[], terms: string[], fuzzy: boolean): T[] {
  const found: { item: T; score: number }[] = [];
  for (const { item, title, rest } of index) {
    let score = 0;
    const all = terms.every((term) => {
      const stem = singular(term);
      // A number is exact: "psalm 2" is not "psalm 23"
      const number = /^\d+$/.test(term);
      const same = (w: string) => w === term || w === stem;
      const like = (w: string) => !number && (w.startsWith(stem) || (fuzzy && term.length > 4 && nearlyEqual(w, term)));
      const at = title.findIndex(same);
      // A word at the start of the title usually is its subject.
      const points = at >= 0 ? (at < 3 ? 12 : 10) : title.some(like) ? 6 : rest.some(same) ? 3 : rest.some(like) ? 1 : 0;
      score += points;
      return points > 0;
    });
    if (!all) continue;
    if (` ${title.join(" ")} `.includes(` ${terms.join(" ")} `)) score += 5;
    found.push({ item, score: score - title.length / 100 }); // between equals, the shorter title
  }
  return found.sort((a, b) => b.score - a.score).map((f) => f.item);
}

/** Best results first. With no exact result, drops the verse ("Romans 12:2" finds the chapter), then accepts one wrong letter in the longer words. */
export function searchIndex<T>(index: SearchEntry<T>[], query: string): T[] {
  const terms = (text: string) => {
    const all = words(text);
    const useful = all.filter((w) => !STOP_WORDS.has(w));
    return useful.length ? useful : all;
  };
  const asked = terms(query);
  if (!asked.length) return [];
  const exact = rank(index, asked, false);
  if (exact.length) return exact;
  const chapter = terms(query.replace(/(\d)\s*:\s*\d+(\s*[-–]\s*\d+)?/g, "$1"));
  const byChapter = rank(index, chapter, false);
  return byChapter.length ? byChapter : rank(index, chapter, true);
}
