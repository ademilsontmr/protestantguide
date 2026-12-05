import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";
import { cn } from "@/lib/utils";

type Props = {
  reference: string;
  className?: string;
  variant?: "inline" | "button";
};

export function ReadScriptureChapterLink({ reference, className, variant = "inline" }: Props) {
  const parsed = parseScriptureReference(reference);
  if (!parsed) return null;

  const label = `Read ${parsed.bookName} ${parsed.chapter} (full chapter)`;

  if (variant === "button") {
    return (
      <Link
        to={parsed.chapterPath}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-primary transition hover:border-accent/50 hover:bg-accent/5",
          className
        )}
      >
        <BookOpen className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden />
        {label}
      </Link>
    );
  }

  return (
    <Link
      to={parsed.chapterPath}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline",
        className
      )}
    >
      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {label}
    </Link>
  );
}
