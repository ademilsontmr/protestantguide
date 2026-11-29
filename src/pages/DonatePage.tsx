import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CreditCard, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/layout/SiteShell";
import { SITE_ROUTES, QUIZ_CTA } from "@/lib/siteNav";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { DONATE_PAYPAL_URL, DONATE_STRIPE_URL } from "@/lib/donateConfig";

const FAQ = [
  {
    q: "Is Protestant Guide free to use?",
    a: "Yes. Bible guides, prayers, devotionals, study articles, and our faith quiz are available at no charge. Donations help us keep hosting and content open for everyone.",
  },
  {
    q: "Can I donate with Stripe or PayPal?",
    a: "Yes. Choose either secure button below. You pick the amount on the payment page. The transaction is processed only by the provider you select.",
  },
] as const;

export default function DonatePage() {
  const [thanked, setThanked] = useState(false);
  useEffect(() => {
    setThanked(new URLSearchParams(window.location.search).get("thanks") === "1");
  }, []);
  return (
    <>
      <PageSEO
        title="Support Protestant Guide | Donate"
        description="Help keep Protestant Bible resources, devotionals, and study guides free. Donate securely with Stripe or PayPal."
        path="/donate"
        keywords={getStaticPageKeywords("/donate")}
      />

      <SiteShell mainClassName="mx-auto w-full max-w-4xl flex-1 px-4 py-0">
        <div className="border-b border-border/60 bg-background-muted/40 py-3 -mx-4 px-4 mb-0">
          <div className="mx-auto max-w-4xl">
            <nav className="flex items-center gap-2 text-sm text-text-muted" aria-label="Breadcrumb">
              <Link to={SITE_ROUTES.home} className="hover:text-primary">
                Home
              </Link>
              <span>/</span>
              <span className="text-text">Donate</span>
            </nav>
          </div>
        </div>

        <div className="py-12 md:py-16">
            <Link
            to={SITE_ROUTES.home}
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">
            Help keep Protestant resources free
          </p>
          <h1 className="font-display mt-3 text-center text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
            Support Protestant Guide
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-text-muted">
            Your generosity helps us offer Scripture guides, prayers, devotionals, and study content freely
            to readers around the world.
          </p>

          {thanked && (
            <p
              role="status"
              className="mx-auto mt-8 max-w-2xl rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-emerald-800"
            >
              Thank you for your donation! Stripe will email your receipt.
            </p>
          )}

          <section className="mt-14 text-center" aria-labelledby="donate-methods-heading">
            <h2 id="donate-methods-heading" className="font-display text-2xl font-bold text-primary md:text-3xl">
              Choose a secure donation method
            </h2>
            <p className="mt-2 text-text-muted">Thank you for supporting this free Christian resource.</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-border/60 bg-surface p-8 shadow-soft text-left">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 md:mx-0">
                  <CreditCard className="h-7 w-7 text-violet-700" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">Donate with Stripe</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  Make a donation using Stripe&apos;s secure checkout. Card and other methods depend on your
                  region.
                </p>
                <a
                  href={DONATE_STRIPE_URL}
                  rel="nofollow"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-base font-semibold text-white transition hover:bg-violet-700"
                >
                  Donate with Stripe
                  <ArrowRight className="h-4 w-4" />
                </a>
              </article>

              <article className="rounded-2xl border border-border/60 bg-surface p-8 shadow-soft text-left">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 md:mx-0">
                  <Heart className="h-7 w-7 text-sky-600" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">Donate with PayPal</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  Give through PayPal&apos;s secure donation page with your PayPal balance or linked card.
                </p>
                <a
                  href={DONATE_PAYPAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0070ba] text-base font-semibold text-white transition hover:bg-[#005ea6]"
                >
                  Donate with PayPal
                  <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-text-muted">
              You choose the amount. Every gift is appreciated, and sharing this site is also a meaningful way to
              help.
            </p>
            <p className="mt-2 text-xs text-text-muted">
              Donations are securely processed by SmartX Digital to support the Protestant Guide project.
            </p>
          </section>

          <section
            className="mt-16 rounded-2xl border border-border/50 bg-surface p-8 shadow-soft md:p-10"
            aria-labelledby="why-donate-heading"
          >
            <h2 id="why-donate-heading" className="font-display text-2xl font-bold text-primary">
              Why donations matter
            </h2>
            <p className="mt-4 leading-relaxed text-text-muted">
              We believe access to the Bible and sound Protestant teaching should not sit behind a paywall.
              Hosting, email, design, and writing take real cost—your support keeps articles, devotionals,
              prayer guides, and study hubs online for anyone who needs them.
            </p>
            <p className="mt-4 leading-relaxed text-text-muted">
              Whether you give once or when you can, you help another reader open Scripture today. Thank you
              for prayerfully considering a gift.
            </p>
          </section>

          <section className="mt-10 space-y-4" aria-labelledby="donate-faq-heading">
            <h2 id="donate-faq-heading" className="sr-only">
              Donation FAQ
            </h2>
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border/50 bg-surface px-6 py-4 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.a}</p>
              </details>
            ))}
          </section>

          <section className="mt-14 text-center">
            <p className="text-text-muted">
              Prefer to read Scripture or take the faith quiz today? Those resources remain free for everyone.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild className="h-12 rounded-full px-8">
                <Link to={SITE_ROUTES.bible}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Explore Holy Bible
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full px-8">
                <Link to={QUIZ_CTA.to} state={{ startFresh: true }}>
                  Take the faith quiz
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </SiteShell>
    </>
  );
}
