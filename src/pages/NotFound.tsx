import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <PageSEO
        title="Page not found | Protestant Guide"
        description="The page you are looking for does not exist or may have moved."
        path="/404"
        noindex
        keywords={getStaticPageKeywords("/404")}
      />
      <div className="flex min-h-screen items-center justify-center bg-background-muted">
        <div className="text-center px-4">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-text-muted">Page not found</p>
          <Link to="/" className="text-accent-ink underline hover:text-accent-ink/90">
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
