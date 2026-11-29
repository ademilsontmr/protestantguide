import { BookOpen, Heart, Scroll, Search, Sparkles, Users } from "lucide-react";

const benefits = [
  {
    icon: BookOpen,
    title: "Holy Bible first",
    description:
      "Every pillar points back to the 66-book Protestant canon and Christ-centered reading.",
  },
  {
    icon: Search,
    title: "SEO-friendly structure",
    description:
      "Clear URLs, titles, and meta descriptions aligned with how people search on Google and Bing.",
  },
  {
    icon: Scroll,
    title: "Bible study depth",
    description: "Book guides, doctrines, and topical studies without Catholic sacramental framework.",
  },
  {
    icon: Heart,
    title: "Prayer & devotionals",
    description: "Daily habits and Scripture-based prayers for real life—not rote tradition alone.",
  },
  {
    icon: Users,
    title: "Protestant clarity",
    description: "Reformation history, denominations, and beliefs explained in plain English.",
  },
  {
    icon: Sparkles,
    title: "Christian living",
    description: "Marriage, parenting, work, and mental health under biblical teaching.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Why Protestant Guide?
          </h2>
          <p className="mt-4 text-text-muted">
            A Protestant, English-first site organized for discovery, discipleship, and search visibility.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
