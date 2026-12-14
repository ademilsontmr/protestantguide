import { Link } from "react-router-dom";
import { Church, Layers, Sparkles, Users } from "lucide-react";
import {
  PROTESTANT_DENOMINATION_FAMILIES,
  PROTESTANT_DENOMINATIONS_BLACK,
  PROTESTANT_DENOMINATIONS_HISTORICAL,
  PROTESTANT_DENOMINATIONS_INDEPENDENT,
  PROTESTANT_DENOMINATIONS_MOVEMENTS,
  PROTESTANT_HUB_SOURCES,
  denominationFamilyArticlePath,
  type DenominationFamilyLink,
} from "@/lib/protestantDenominationsNav";

function FamilyGrid({
  title,
  subtitle,
  icon: Icon,
  families,
  sectionNumber,
}: {
  title: string;
  subtitle: string;
  icon: typeof Layers;
  families: DenominationFamilyLink[];
  sectionNumber: string;
}) {
  const headingId = `hub-${sectionNumber.replace(/\./g, "-")}`;
  return (
    <section className="mb-12" aria-labelledby={headingId}>
      <div className="mb-5 flex items-start gap-3">
        <Icon className="mt-1 h-7 w-7 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Section {sectionNumber}</p>
          <h2 id={headingId} className="font-display text-2xl font-bold text-text">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">{subtitle}</p>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {families.map((family) => {
          const globalIndex =
            PROTESTANT_DENOMINATION_FAMILIES.findIndex((f) => f.slug === family.slug) + 1;
          return (
            <li key={family.slug}>
              <Link
                to={denominationFamilyArticlePath(family.slug)}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:border-accent/50 hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-accent-ink">
                  Guide {String(globalIndex).padStart(2, "0")} · {family.shortLabel}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold text-primary group-hover:underline">
                  {family.label}
                </h3>
                {family.note && (
                  <p className="mt-1 text-xs font-medium text-primary/80">{family.note}</p>
                )}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{family.description}</p>
                <p className="mt-3 text-xs text-text-muted">
                  <span className="font-medium text-text">Examples: </span>
                  {family.examples}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Rich hub grid on main-protestant-denominations-explained. */
export function ProtestantDenominationsHub() {
  return (
    <section
      className="not-prose my-10 rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-surface to-accent/5 p-6 md:p-8"
      aria-label="Protestant denomination family guides"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">Denomination hub</p>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">
        Nineteen full guides organized like Pew Research&apos;s U.S. taxonomy: historical families (including Pietist),
        renewal movements, Historically Black Protestant tradition, and independent churches. Pages are editorial entries,
        not mutually exclusive boxes—Presbyterians are Reformed cousins; charismatics may worship in Lutheran parishes.
      </p>

      <FamilyGrid
        sectionNumber="I"
        title="Historical Protestant families"
        subtitle="Thirteen Reformation-era and post-Reformation families—with confessions, liturgies, and enduring polity (including Pietist roots of evangelicalism)."
        icon={Layers}
        families={PROTESTANT_DENOMINATIONS_HISTORICAL}
      />

      <FamilyGrid
        sectionNumber="II"
        title="Renewal and revival movements"
        subtitle="Pentecostal (family + movement), historical holiness, transdenominational charismatic renewal, and contemporary neo-Pentecostal networks."
        icon={Sparkles}
        families={PROTESTANT_DENOMINATIONS_MOVEMENTS}
      />

      <FamilyGrid
        sectionNumber="III"
        title="Historically Black Protestant tradition (United States)"
        subtitle="A cross-cutting stream in American life—Methodist, Baptist, and Pentecostal heritage in African-American churches. Not a single denomination."
        icon={Users}
        families={PROTESTANT_DENOMINATIONS_BLACK}
      />

      <FamilyGrid
        sectionNumber="IV"
        title="Independent and nondenominational churches"
        subtitle="Bible churches, Plymouth Brethren, and congregations that reject historic denominational labels while remaining Protestant in doctrine."
        icon={Church}
        families={PROTESTANT_DENOMINATIONS_INDEPENDENT}
      />

      <aside className="mt-8 rounded-xl border border-border bg-surface/80 p-5 text-sm text-text-muted">
        <p className="font-semibold text-text">Sources for classification</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {PROTESTANT_HUB_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-accent-ink hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

export { protestantDenominationsHubItemListJsonLd } from "@/lib/denominationsHubJsonLd";
