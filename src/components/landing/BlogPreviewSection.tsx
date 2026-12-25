import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

/** Static cards so the homepage does not download the full article corpus. */
const featured = [
  {
    slug: "66-books-of-the-bible",
    pillar: "Holy Bible",
    title: "66 Books of the Bible: Protestant Canon Explained",
    description:
      "Why Protestants confess 66 inspired books, how the Old and New Testaments fit together, and a practical reading map.",
    to: "/bible-guides/66-books-of-the-bible/",
  },
  {
    slug: "lords-prayer-meaning",
    pillar: "Prayers",
    title: "The Lord's Prayer: Meaning Line by Line",
    description:
      "Jesus' model prayer in Matthew 6—worship, submission, daily bread, forgiveness, and victory over evil.",
    to: "/prayers/lords-prayer-meaning/",
  },
  {
    slug: "what-is-protestantism",
    pillar: "Protestantism",
    title: "What Is Protestantism? Beliefs and History",
    description:
      "The Reformation, core beliefs, and how Protestant teaching differs on authority and salvation.",
    to: "/protestantism/what-is-protestantism/",
  },
  {
    slug: "one-year-bible-reading-plan",
    pillar: "Devotionals",
    title: "One-Year Bible Reading Plan (Protestant)",
    description:
      "A balanced 365-day plan through the Old and New Testaments, with Psalms and Proverbs each week.",
    to: "/devotionals/one-year-bible-reading-plan/",
  },
  {
    slug: "book-of-john-study-guide",
    pillar: "Bible Study",
    title: "Gospel of John Study Guide",
    description:
      "Key themes, outline, and discussion questions for John—useful for small groups and new believers.",
    to: "/bible-study/book-of-john-study-guide/",
  },
  {
    slug: "faith-and-mental-health",
    pillar: "Christian Living",
    title: "Faith and Mental Health: A Biblical Balance",
    description:
      "Hope for anxiety or depression—Spirit, community, prayer, and professional help without shame.",
    to: "/christian-living/faith-and-mental-health/",
  },
];

export function BlogPreviewSection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-4 py-1.5 text-sm text-primary">
            <BookOpen className="h-4 w-4" />
            Start here
          </div>
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Good places to begin
          </h2>
          <p className="mt-3 text-text-muted">
            One guide from each section: how the Bible fits together, how Jesus taught us to pray, what
            Protestants believe, and how faith meets an ordinary week.
          </p>
        </div>

        <div className="mb-10 text-center">
          <Link
            to="/bible-guides/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary"
          >
            Browse all Bible guides
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="flex h-28 items-center justify-center border-b border-border bg-primary/5">
                <BookOpen className="h-9 w-9 text-primary" strokeWidth={1.5} />
              </div>
              <div className="p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-ink">
                  {post.pillar}
                </p>
                <h3 className="font-display text-xl font-semibold leading-snug text-primary">
                  <Link to={post.to} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-muted">
                  {post.description}
                </p>
                <Link
                  to={post.to}
                  className="mt-4 inline-flex text-sm font-semibold text-accent-ink hover:underline"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
