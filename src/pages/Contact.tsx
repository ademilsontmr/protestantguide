import { Link } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { contactPageJsonLd } from "@/lib/structuredData";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function Contact() {
  return (
    <>
      <PageSEO
        title="Contact | Protestant Guide"
        description="Contact the Protestant Guide team—questions about Protestant Bible resources, prayers, devotionals, and study guides."
        keywords={getStaticPageKeywords("/contact")}
        path="/contact"
        jsonLd={contactPageJsonLd(
          "/contact",
          "Contact Protestant Guide",
          "Contact the Protestant Guide team—questions about Protestant Bible resources, prayers, devotionals, and study guides."
        )}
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
              <span className="text-text">Contact</span>
            </nav>
          </div>
        </div>

        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-accent-ink hover:text-accent-ink/80 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>

            <header className="mb-12">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                Contact us
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                Questions, suggestions, or feedback about Protestant Guide? We would love to hear from you.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-2xl border border-border/50">
                  <h2 className="font-display text-lg font-bold text-text mb-2">Email</h2>
                  <p className="text-text-muted text-sm mb-3">
                    Write to us directly—we read every message.
                  </p>
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className="text-accent-ink font-medium hover:underline break-all"
                  >
                    {SITE_EMAIL}
                  </a>
                </div>
                <div className="p-6 bg-surface rounded-2xl border border-border/50">
                  <h3 className="font-display text-lg font-bold text-text mb-2">Response times</h3>
                  <p className="text-text-muted text-sm">
                    We reply Monday through Friday. Most messages receive a reply within two business days.
                  </p>
                </div>
              </div>

              <div className="bg-surface p-8 rounded-2xl border border-border/50 shadow-sm">
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
                      Full name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text mb-1">
                      Subject
                    </label>
                    <select
                      id="subject"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                    >
                      <option value="question">Question</option>
                      <option value="suggestion">Suggestion</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none resize-none"
                      placeholder="How can we help?"
                    />
                  </div>
                  <p className="text-xs text-text-muted">
                    This form is for your convenience. For a faster reply, email us at{" "}
                    <a href={`mailto:${SITE_EMAIL}`} className="text-accent-ink hover:underline">
                      {SITE_EMAIL}
                    </a>
                    .
                  </p>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-button-text font-semibold gap-2 py-6">
                    <Send className="w-4 h-4" />
                    Send message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </article>

        </main>

        <Footer />
      </div>
    </>
  );
}
