import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function TermsOfUse() {
  return (
    <>
      <PageSEO
        title="Terms of Use | Protestant Guide"
        description="Terms of use for Protestant Guide Bible resources, quizzes, and editorial content."
        keywords={getStaticPageKeywords("/terms")}
        path="/terms"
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
              <span className="text-text">Terms of Use</span>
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
                  <FileText className="w-4 h-4" />
                  Last updated: December 29, 2024
                </span>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">Terms of Use</h1>
            </header>

            <div className="prose prose-lg max-w-none text-text">
              <p className="leading-relaxed mb-6">
                Welcome to Protestant Guide. By accessing or using this website, you agree to these Terms of Use. If you do
                not agree, please do not use the site.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">1. Acceptance of terms</h2>
              <p className="leading-relaxed mb-6">
                Your use of protestantguide.com constitutes acceptance of these terms. We may update them at any time;
                continued use after changes means you accept the revised terms. Please review this page periodically.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">2. Intellectual property</h2>
              <p className="leading-relaxed mb-6">
                Content on this site—including text, graphics, logos, icons, images, and software—is owned by
                Protestant Guide or its licensors and protected by applicable copyright laws. You may not copy, distribute,
                or modify content without prior written permission, except for personal, non-commercial use with
                copyright notices intact.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">3. Use of content</h2>
              <p className="leading-relaxed mb-6">
                Material on Protestant Guide is provided for informational and spiritual formation purposes. It is not
                professional counseling, medical, or legal advice. Quiz results and guides are educational tools, not
                guarantees of spiritual outcome.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">4. Disclaimer</h2>
              <p className="leading-relaxed mb-6">
                We strive for accurate, Scripture-honoring content but do not warrant that all information is complete or
                error-free. You use the site at your own risk. Protestant Guide is not liable for direct or indirect damages
                arising from use of the site or inability to use it, to the fullest extent permitted by law.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">5. Third-party links</h2>
              <p className="leading-relaxed mb-6">
                The site may link to third-party websites or payment processors. We do not control their content or
                practices and are not responsible for any loss or damage from your use of those services.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">6. Privacy</h2>
              <p className="leading-relaxed mb-6">
                Use of the site is also governed by our{" "}
                <Link to="/privacy/" className="text-accent-ink hover:underline">
                  Privacy Policy
                </Link>
                , which explains how we collect and protect personal information.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">7. Paid quiz and refunds</h2>
              <p className="leading-relaxed mb-6">
                Paid quiz access is delivered digitally on your device after checkout. If you have billing issues, contact{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent-ink hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                with your receipt details. Refund handling follows the policies of our payment provider where applicable.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">8. Governing law</h2>
              <p className="leading-relaxed mb-6">
                These terms are governed by the laws of the United States, without regard to conflict-of-law principles.
                Disputes shall be resolved in courts of competent jurisdiction unless otherwise required by applicable
                consumer protection law in your country of residence.
              </p>

              <p className="mt-12 text-sm text-text-muted italic">
                Questions about these Terms? Email{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent-ink hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                or visit our{" "}
                <Link to="/contact/" className="text-accent-ink hover:underline">
                  contact page
                </Link>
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
