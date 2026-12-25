import { Link } from "react-router-dom";
import { linkTo } from "@/lib/site";
import { BookOpen, ChevronRight, Church, Heart, Scroll, Sun } from "lucide-react";
import { NAV_PILLARS } from "@/lib/pillars";
import type { PillarId } from "@/lib/pillars";

const PILLAR_ICONS: Record<PillarId, typeof BookOpen> = {
  bible: BookOpen,
  "bible-guides": BookOpen,
  prayers: Heart,
  devotionals: Sun,
  "bible-study": Scroll,
  protestantism: Church,
  "christian-living": Heart,
};

export function PillarsSection() {
  return (
    <section className="border-y border-border bg-secondary/30 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Six pillars of the site
          </h2>
          <p className="mt-3 text-text-muted">
            Read Scripture, learn to pray it, and see how Protestants have understood it. Pick the
            section that fits what you need today.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NAV_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <article
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
                  </div>
                  {pillar.badge && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                      {pillar.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">{pillar.h1}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{pillar.intro}</p>
                <Link
                  to={linkTo(pillar.path)}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline"
                >
                  Open {pillar.navLabel}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
