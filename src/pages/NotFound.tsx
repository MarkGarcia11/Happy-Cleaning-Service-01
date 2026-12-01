import { Link } from "react-router-dom";
import { Home as HomeIcon, Sparkles } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFound() {
  usePageMeta("Page Not Found | Happy Cleaning Service");
  return (
    <section className="flex min-h-[70svh] items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-xl shadow-brand-600/30">
          <Sparkles className="h-7 w-7" aria-hidden />
        </span>
        <p className="font-display text-6xl font-bold text-ink-900">404</p>
        <h1 className="mt-3 font-display text-xl font-bold text-ink-700">This page slipped through the cracks.</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          The page you're looking for doesn't exist or has been moved. Let's get you back to something cleaner.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5"
          >
            <HomeIcon className="h-4 w-4" aria-hidden /> Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-ink-800 ring-1 ring-ink-200 transition hover:ring-brand-400"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}