import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookMarked, BookOpen, Compass, Flame, GraduationCap, HeartHandshake, Landmark, Sunrise, type LucideIcon } from "lucide-react";
import { ARTICLE_CATALOG } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { listBibleBooks } from "@/lib/bibleBooks";
import { getPillar, NAV_PILLARS, type PillarId } from "@/lib/pillars";
import { linkTo } from "@/lib/site";
import { SITE_ROUTES } from "@/lib/siteNav";
import { buildSearchIndex, searchIndex, type Searchable } from "@/lib/siteSearch";

const STEP = 20;

interface Result extends Searchable {
  path: string;
  icon: LucideIcon;
}

const ICONS: Record<PillarId, LucideIcon> = {
  bible: BookOpen,
  "bible-guides": BookMarked,
  prayers: Flame,
  devotionals: Sunrise,
  "bible-study": GraduationCap,
  protestantism: Landmark,
  "christian-living": HeartHandshake,
};

const page = (path: string, title: string, excerpt: string, icon: LucideIcon = Compass): Result => ({ path, title, excerpt, icon, category: "Page" });

const books = listBibleBooks();
const index = buildSearchIndex<Result>([
  ...NAV_PILLARS.map((p) => page(linkTo(p.path), p.navLabel, p.seoDescription, ICONS[p.id])),
  page(SITE_ROUTES.dailyVerse, "Bible Verse of the Day", "Today's verse, with a short reflection.", Sunrise),
  page(SITE_ROUTES.randomVerse, "Random Bible Verse", "Draw a verse whenever you want one.", BookOpen),
  page(SITE_ROUTES.bibleVerses, "Bible Verses by Topic", "Verses on love, peace, faith, hope, and more.", BookOpen),
  page(SITE_ROUTES.denominationQuiz, "Which Protestant Denomination Am I?", "A short quiz on what you believe."),
  page(SITE_ROUTES.quiz, "Faith Quiz", "Thirty questions on Scripture, prayer, church, and witness."),
  ...ARTICLE_CATALOG.map((a) => ({ path: articlePath(a), title: a.title, excerpt: a.description, keywords: a.keywords, category: getPillar(a.pillar)?.navLabel ?? "Guide", icon: ICONS[a.pillar] })),
  ...books.map((b) => ({ path: linkTo(`/bible/${b.slug}`), title: b.name, excerpt: `${b.chapters} ${b.chapters === 1 ? "chapter" : "chapters"}, with the full text.`, category: "Holy Bible", icon: BookOpen })),
]);

/** One entry per chapter ("Psalm 23", "John 3"), only for searches with a number. */
const chapters = () =>
  buildSearchIndex<Result>(
    books.flatMap((b) =>
      Array.from({ length: b.chapters }, (_, i) => ({ path: linkTo(`/bible/${b.slug}/${i + 1}`), title: `${b.name === "Psalms" ? "Psalm" : b.name} ${i + 1}`, excerpt: "Full text of the chapter.", category: "Holy Bible", icon: BookOpen })),
    ),
  );

export default function SiteSearchResults({ query }: { query: string }) {
  const hasNumber = /\d/.test(query);
  const all = useMemo(() => (hasNumber ? [...index, ...chapters()] : index), [hasNumber]);
  const results = useMemo(() => searchIndex(all, query), [all, query]);
  const [shown, setShown] = useState(STEP);
  useEffect(() => setShown(STEP), [query]);

  return (
    <section aria-label="Search results" className="max-w-2xl">
      <p role="status" className="mb-3 text-sm text-text-muted">
        {results.length === 0
          ? `Nothing found for “${query.trim()}”. Try fewer words or another spelling.`
          : `${results.length.toLocaleString("en-US")} ${results.length === 1 ? "result" : "results"}`}
      </p>
      <ul className="divide-y divide-border/60">
        {results.slice(0, shown).map(({ path, title, excerpt, category, icon: Icon }) => (
          <li key={path}>
            <Link to={path} className="group flex gap-4 py-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-text group-hover:underline">{title}</span>
                <span className="mt-1 line-clamp-2 text-sm text-text-muted">{excerpt}</span>
                <span className="mt-1 block text-xs font-medium text-accent-ink">{category}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length > shown && (
        <button
          type="button"
          onClick={() => setShown(shown + STEP)}
          className="mx-auto mt-6 flex h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-text hover:border-accent"
        >
          Show more
        </button>
      )}
    </section>
  );
}
