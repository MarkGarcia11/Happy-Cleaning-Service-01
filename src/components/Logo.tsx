import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

/**
 * Happy Cleaning Service brand mark.
 * The existing happydeepcleaning.com site uses the GoDaddy default mark,
 * so this original logo carries the brand's verified palette:
 * warm orange (#F47C36) and burnt orange (#C25617) with a fresh sparkle.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="hcs-mark" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FB934E" />
          <stop offset="1" stopColor="#C25617" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#hcs-mark)" />
      <path
        d="M30 14c7 8.8 12.5 15.4 12.5 22a12.5 12.5 0 1 1-25 0C17.5 29.4 23 22.8 30 14z"
        fill="#FDFAF6"
      />
      <path d="M30 26c3.4 4.3 6 7.4 6 10.6a6 6 0 1 1-12 0c0-3.2 2.6-6.3 6-10.6z" fill="#F47C36" opacity="0.25" />
      <path
        d="M49 10l1.9 5.1L56 17l-5.1 1.9L49 24l-1.9-5.1L42 17l5.1-1.9L49 10z"
        fill="#FDFAF6"
      />
      <path d="M14 40l1.2 3.3 3.3 1.2-3.3 1.2L14 49l-1.2-3.3-3.3-1.2 3.3-1.2L14 40z" fill="#FDFAF6" opacity="0.85" />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Happy Cleaning Service — home">
      <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105" />
      <span className="leading-none">
        <span className={cn("block font-display text-[15px] font-extrabold tracking-tight", tone === "light" ? "text-white" : "text-ink-900")}>
          Happy Cleaning
        </span>
        <span className={cn("mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em]", tone === "light" ? "text-brand-300" : "text-brand-600")}>
          Service
        </span>
      </span>
    </Link>
  );
}