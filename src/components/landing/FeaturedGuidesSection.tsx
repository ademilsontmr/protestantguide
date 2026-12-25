import { Link } from "react-router-dom";
import { BookOpen, Church, Scroll, Sparkles } from "lucide-react";

const guides = [
  {
    title: "66 Books of the Bible",
    description: "Protestant canon overview—Old and New Testaments with a reading roadmap.",
    to: "/bible-guides/66-books-of-the-bible/",
    icon: BookOpen,
  },
  {
    title: "The Five Solas",
    description: "Scripture alone, grace alone, faith alone, Christ alone, and glory to God alone, explained one by one.",
    to: "/protestantism/five-solas-explained/",
    icon: Church,
  },
  {
    title: "Gospel of John Study",
    description: "Outline, themes, and discussion questions for reading John alone or with a group.",
    to: "/bible-study/book-of-john-study-guide/",
    icon: Scroll,
  },
];

export function FeaturedGuidesSection() {
  return (
    <section className="border-y border-border/60 bg-surface px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Free Protestant resources
          </p>
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            New to the Bible? Try these three
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed">
            Start with the{" "}
            <Link to="/bible/" className="font-medium text-primary underline-offset-2 hover:underline">
              Holy Bible hub
            </Link>{" "}
            or browse{" "}
            <Link to="/bible-study/" className="font-medium text-primary underline-offset-2 hover:underline">
              Bible study
            </Link>{" "}
            for book-by-book help.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.title}
              className="rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:shadow-soft"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <guide.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary">{guide.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{guide.description}</p>
              <Link
                to={guide.to}
                className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                Read guide →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-text-muted">
            <Sparkles className="h-4 w-4 text-gold" />
            New English guides added regularly
          </div>
        </div>
      </div>
    </section>
  );
}
