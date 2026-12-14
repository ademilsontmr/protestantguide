import { Link } from "react-router-dom";
import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "default" | "onDark";
  /** "header": smaller on phones so the logo and the header buttons fit on one row. */
  size?: "sm" | "md" | "header";
  className?: string;
};

export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("shrink-0 text-primary", className)}
    >
      <rect width="32" height="32" rx="7" fill="currentColor" />
      {/* Open Bible */}
      <g fill="hsl(var(--gold))">
        <path d="M15.25 10.6C12.9 9.1 10.1 8.6 7 8.9V21.9C10.1 21.6 12.9 22.1 15.25 23.6Z" />
        <path d="M16.75 10.6C19.1 9.1 21.9 8.6 25 8.9V21.9C21.9 21.6 19.1 22.1 16.75 23.6Z" />
      </g>
      <path
        d="M5.6 10.6V23.2C9.4 22.9 13 23.5 16 25.2C19 23.5 22.6 22.9 26.4 23.2V10.6"
        fill="none"
        stroke="hsl(var(--gold))"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ variant = "default", size = "md", className }: BrandLogoProps) {
  const wordmark = variant === "onDark" ? "text-button-text" : "text-primary";
  const textSize = size === "sm" ? "text-lg" : size === "header" ? "text-base sm:text-xl" : "text-xl";
  const markSize = size === "sm" ? 24 : 28;
  const markClass = size === "header" ? "h-6 w-6 sm:h-7 sm:w-7" : undefined;

  return (
    <Link
      to="/"
      className={cn("flex items-center", size === "header" ? "gap-1.5 sm:gap-2" : "gap-2", className)}
      aria-label={`${SITE_NAME} home`}
    >
      <span
        className={cn(
          variant === "onDark" && "rounded-md bg-background p-0.5 leading-none"
        )}
      >
        <LogoMark size={markSize} className={markClass} />
      </span>
      <span className={cn("font-display font-semibold tracking-tight", textSize, wordmark)}>
        Protestant<span className="text-accent-ink">Guide</span>
      </span>
    </Link>
  );
}
