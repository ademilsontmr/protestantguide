import { Navbar } from "@/components/landing/Navbar";
import { organizationJsonLd } from "@/lib/structuredData";
import { PageSEO } from "@/components/seo/PageSEO";
import { HeroSection } from "@/components/landing/HeroSection";
import { PillarsSection } from "@/components/landing/PillarsSection";
import { BlogPreviewSection } from "@/components/landing/BlogPreviewSection";
import { FeaturedGuidesSection } from "@/components/landing/FeaturedGuidesSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { Footer } from "@/components/landing/Footer";
import { HOME_PAGE_KEYWORDS } from "@/lib/staticPageKeywords";

const Index = () => {
  return (
    <>
      <PageSEO
        title="Protestant Guide: Bible, Prayers, Devotionals & Reformation"
        description="English Protestant resources: the Holy Bible (66 books), Christian prayers, daily devotionals, Bible study, Reformation teaching, and Christian living."
        keywords={HOME_PAGE_KEYWORDS}
        path="/"
        jsonLd={organizationJsonLd()}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <PillarsSection />
          <BlogPreviewSection />
          <FeaturedGuidesSection />
          <BenefitsSection />
          <HowItWorksSection />
          <TestimonialsSection />
          <FinalCTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
