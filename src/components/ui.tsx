import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative px-5 py-20 sm:px-8 md:py-28", className)}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "light" }) {
  return (
    <p
      className={cn(
        "mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
        tone === "brand" ? "text-brand-600" : "text-brand-300"
      )}
    >
      <span className={cn("h-px w-8", tone === "brand" ? "bg-brand-500" : "bg-brand-300")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("mb-12 max-w-3xl md:mb-16", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow tone={tone === "light" ? "light" : "brand"}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "font-display text-3xl font-bold leading-[1.12] tracking-tight text-balance sm:text-4xl md:text-[2.75rem]",
          tone === "light" ? "text-white" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {body && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", tone === "light" ? "text-ink-200" : "text-ink-500")}>
          {body}
        </p>
      )}
    </div>
  );
}

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "light";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const buttonBase =
  "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60";

const buttonVariants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/35 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-white/10 text-ink-900 ring-1 ring-ink-200 backdrop-blur hover:bg-white hover:ring-ink-300 hover:-translate-y-0.5",
  ghost: "text-ink-700 hover:text-brand-600",
  light:
    "bg-white text-ink-900 shadow-lg shadow-black/10 hover:bg-brand-50 hover:-translate-y-0.5",
};

export function Button({ children, to, href, onClick, variant = "primary", className, type = "button", disabled }: ButtonProps) {
  const cls = cn(buttonBase, buttonVariants[variant], className);
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </button>
  );
}

export function CheckItem({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full",
          tone === "light" ? "bg-brand-500/20 text-brand-300" : "bg-fresh-100 text-fresh-600"
        )}
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden>
          <path d="M2 6.5L4.5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={cn("text-sm leading-relaxed", tone === "light" ? "text-ink-200" : "text-ink-600")}>{children}</span>
    </li>
  );
}

export function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md">
      <p className="font-display text-2xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-ink-200">{label}</p>
    </div>
  );
}