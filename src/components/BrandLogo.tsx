import { Link } from "react-router-dom";
import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "default" | "onDark";
  size?: "sm" | "md";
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
      <rect width="32" height="32" rx="6" fill="currentColor" />
      <path
        d="M16 6v20M10 12h12"
        stroke="hsl(var(--gold))"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ variant = "default", size = "md", className }: BrandLogoProps) {
  const wordmark = variant === "onDark" ? "text-button-text" : "text-primary";
  const textSize = size === "sm" ? "text-lg" : "text-xl";
  const markSize = size === "sm" ? 24 : 28;

  return (
    <Link
      to="/"
      className={cn("flex items-center gap-2", className)}
      aria-label={`${SITE_NAME} home`}
    >
      <span
        className={cn(
          variant === "onDark" && "rounded-md bg-background p-0.5 leading-none"
        )}
      >
        <LogoMark size={markSize} />
      </span>
      <span className={cn("font-display font-semibold tracking-tight", textSize, wordmark)}>
        Protestant<span className="text-gold">Guide</span>
      </span>
    </Link>
  );
}
