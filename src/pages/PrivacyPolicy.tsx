import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function PrivacyPolicy() {
  return (
    <>
      <PageSEO
        title="Privacy Policy | Protestant Guide"
        description="Privacy policy for Protestant Guide—how we collect, use, and protect personal data on our Protestant Bible site."
        keywords={getStaticPageKeywords("/privacy")}
        path="/privacy"
      />

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>

        <div className="bg-background-muted/50 py-3">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted">
              <Link to="/" className="hover:text-accent-ink">
                Home
              </Link>
              <span>/</span>
              <span className="text-text">Privacy Policy</span>
            </nav>
          </div>
        </div>

        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-accent-ink hover:text-accent-ink/80 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>

            <header className="mb-8">
              <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                <span className="bg-accent/10 text-accent-ink px-3 py-1 rounded-full text-xs font-medium">Legal</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  Last updated: December 5, 2026
                </span>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                Privacy Policy
              </h1>
            </header>

            <div className="prose prose-lg max-w-none text-text">
              <p className="leading-relaxed mb-6">
                At Protestant Guide, your privacy matters. This Privacy Policy explains what personal information we
                collect, how we use it, and how we protect it when you use protestantguide.com.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">1. Information we collect</h2>
              <p className="leading-relaxed mb-6">
                We collect information you voluntarily provide when you take the faith quiz, contact us, or sign up for
                updates. This may include your name, email address, quiz responses, and any message you send us.
              </p>
              <p className="leading-relaxed mb-6">
                Quiz progress and results may be stored in your browser&apos;s local storage on your device so you can
                continue or unlock paid results on the same browser. We do not use a user account database for quiz
                sessions unless we clearly tell you otherwise on a specific form.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">2. How we use information</h2>
              <p className="leading-relaxed mb-4">We use collected information to:</p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>Deliver quiz results and related spiritual growth resources.</li>
                <li>Process payments through our payment partners (for example, Stripe).</li>
                <li>Send updates or newsletters only if you opt in.</li>
                <li>Respond to questions and support requests.</li>
                <li>Improve site content, performance, and user experience.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">3. Data protection</h2>
              <p className="leading-relaxed mb-6">
                We use reasonable technical and organizational measures to protect personal information. Access is
                limited to people who need it to operate Protestant Guide. No method of transmission or storage is 100%
                secure, but we work to safeguard your data.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">4. Third-party services</h2>
              <p className="leading-relaxed mb-6">
                We do not sell your personal information. We may share data with trusted service providers who help us run
                the site (hosting, email, analytics, or payment processing) only as needed and under confidentiality
                obligations. Payments and donations are handled by our payment providers (Stripe and PayPal); we do not
                store full card numbers on our servers.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">5. Advertising (Google AdSense)</h2>
              <p className="leading-relaxed mb-6">
                Protestant Guide shows ads served by Google AdSense to help cover the cost of running the site. Third-party
                vendors, including Google, use cookies to serve ads based on your prior visits to this website and other
                websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based
                on your visits to this site and/or other sites on the internet.
              </p>
              <p className="leading-relaxed mb-6">
                You can opt out of personalized advertising by visiting Google&apos;s{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink hover:underline"
                >
                  Ads Settings
                </a>
                . You can also opt out of some other third-party vendors&apos; use of cookies for personalized
                advertising at{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink hover:underline"
                >
                  aboutads.info
                </a>
                . To learn more, read{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink hover:underline"
                >
                  how Google uses information from sites that use its services
                </a>
                .
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">6. Cookies and local storage</h2>
              <p className="leading-relaxed mb-6">
                We use your browser&apos;s local storage to save quiz progress and results on your device. Our
                advertising partners, including Google, set cookies to show and measure ads as described above. Where
                the law requires your consent for these cookies, such as in the European Economic Area, the United
                Kingdom, and Switzerland, we ask for it before personalized ads are shown, and you can change your
                choice at any time. You can also block or delete cookies through your browser settings.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">7. Your rights</h2>
              <p className="leading-relaxed mb-6">
                Depending on where you live, you may have the right to access, correct, or delete personal information we
                hold about you. To make a request, email{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent-ink hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                or use our{" "}
                <Link to="/contact/" className="text-accent-ink hover:underline">
                  contact page
                </Link>
                .
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">8. Changes to this policy</h2>
              <p className="leading-relaxed mb-6">
                We may update this Privacy Policy from time to time. Changes will be posted on this page with a revised
                &quot;Last updated&quot; date.
              </p>

              <p className="mt-12 text-sm text-text-muted italic">
                Questions about privacy? Contact us at{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent-ink hover:underline">
                  {SITE_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </article>

        </main>

        <Footer />
      </div>
    </>
  );
}
