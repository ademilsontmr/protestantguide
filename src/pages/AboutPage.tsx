import { Link } from "react-router-dom";
import { linkTo } from "@/lib/site";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { aboutPageJsonLd } from "@/lib/structuredData";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { PILLARS } from "@/lib/pillars";

export default function AboutPage() {
  return (
    <>
      <PageSEO
        title="About Protestant Guide | Protestant Scripture Resources"
        description="Protestant Guide helps English-speaking Protestants read Scripture, pray, study, and live as disciples—with free guides and tools."
        path="/about"
        keywords={getStaticPageKeywords("/about")}
        jsonLd={aboutPageJsonLd(
          "/about",
          "About Protestant Guide",
          "Protestant Guide helps English-speaking Protestants read Scripture, pray, study, and live as disciples—with free guides and tools."
        )}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">About us</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text md:text-4xl">About Protestant Guide</h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted">
            Protestant Guide exists to help Protestants live their faith more deeply and consciously. We publish
            Scripture-first guides—Bible overviews, prayer, devotionals, study tools, Reformation teaching, and
            everyday discipleship—in clear English for search and for the church.
          </p>
          <p className="mt-4 leading-relaxed text-text-muted">
            We hold to the authority of the 66 books of the Protestant canon, salvation by grace alone through
            faith alone in Christ alone, and the priority of local church fellowship. Our editors review content
            for biblical alignment before it goes live; see{" "}
            <Link to={linkTo("/editorial-team")} className="text-accent-ink hover:underline">
              our editorial team and review standards
            </Link>
            .
          </p>
          <h2 className="font-display mt-10 text-2xl font-bold text-primary">What you&apos;ll find</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-text-muted">
            {PILLARS.map((p) => (
              <li key={p.id}>
                <Link to={linkTo(p.path)} className="text-accent-ink hover:underline">
                  {p.navLabel}
                </Link>
                — {p.intro.slice(0, 120)}…
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-text-muted">
            Questions?{" "}
            <Link to="/contact/" className="text-accent-ink hover:underline">
              Contact us
            </Link>
            . Want to support hosting?{" "}
            <Link to="/donate/" className="text-accent-ink hover:underline">
              Donate
            </Link>
            .
          </p>
        </main>
        <Footer />
      </div>
    </>
  );
}
