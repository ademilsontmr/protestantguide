import { lazy, Suspense, useRef } from "react";
import { Search, X } from "lucide-react";

// Loaded only when the reader starts to search.
const loadResults = () => import("./SiteSearchResults");
const Results = lazy(loadResults);

export function SiteSearchBox({ query, onChange }: { query: string; onChange: (query: string) => void }) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      className="relative max-w-2xl"
      onSubmit={(event) => {
        event.preventDefault();
        input.current?.blur(); // closes the keyboard of the phone
      }}
    >
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" aria-hidden="true" />
      <input
        ref={input}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        value={query}
        onFocus={() => void loadResults().catch(() => undefined)}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search the site"
        placeholder="Search verses, prayers, topics…"
        className="h-14 w-full rounded-2xl border border-border bg-surface pl-12 pr-12 text-base text-text shadow-sm placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear the search"
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-text-muted hover:text-text"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </form>
  );
}

export const SiteSearchResults = ({ query }: { query: string }) => (
  <Suspense fallback={<div className="min-h-[50vh]" aria-busy="true" />}>
    <Results query={query} />
  </Suspense>
);
