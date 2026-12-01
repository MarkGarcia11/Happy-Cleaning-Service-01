import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Phone, X, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "../data/site";
import { servicesByGroup } from "../data/services";
import { cn } from "../utils/cn";

const groupLabels: Record<string, string> = {
  commercial: "Commercial",
  specialized: "Specialized",
  residential: "Residential",
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServices(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      {/* Top utility bar */}
      <div className="relative z-50 hidden bg-ink-900 text-ink-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2 text-xs">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-fresh-500" />
            Professional cleaning across {site.area} — {site.yearsOfExperience} years of experience
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.primaryEmail}`} className="flex items-center gap-1.5 transition hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {site.primaryEmail}
            </a>
            {site.phones.map((p) => (
              <a key={p.href} href={p.href} className="flex items-center gap-1.5 font-semibold text-white transition hover:text-brand-300">
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          solid ? "bg-cream-50/90 shadow-[0_1px_0_0_rgba(22,36,44,0.08),0_8px_30px_-12px_rgba(22,36,44,0.15)] backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8" aria-label="Main">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn("rounded-full px-4 py-2 font-display text-sm font-semibold transition", isActive ? "text-brand-600" : "text-ink-700 hover:text-brand-600")
              }
            >
              Home
            </NavLink>

            {/* Services mega dropdown */}
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-sm font-semibold transition",
                  servicesOpen ? "bg-white text-brand-600 shadow-sm" : "text-ink-700 hover:text-brand-600"
                )}
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
              >
                Services
                <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} aria-hidden />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                  >
                    <div className="grid grid-cols-3 gap-2 rounded-3xl border border-ink-100 bg-white p-5 shadow-2xl shadow-ink-900/10">
                      {(["commercial", "specialized", "residential"] as const).map((g) => (
                        <div key={g} className="rounded-2xl bg-cream-50 p-4">
                          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">{groupLabels[g]}</p>
                          <ul className="space-y-1">
                            {servicesByGroup(g).map((s) => (
                              <li key={s.slug}>
                                <Link
                                  to={s.path}
                                  className="block rounded-lg px-2.5 py-1.5 text-[13px] font-medium leading-snug text-ink-600 transition hover:bg-white hover:text-brand-700"
                                >
                                  {s.navLabel}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/about" className={({ isActive }) => cn("rounded-full px-4 py-2 font-display text-sm font-semibold transition", isActive ? "text-brand-600" : "text-ink-700 hover:text-brand-600")}>
              About
            </NavLink>
            <NavLink to="/service-areas" className={({ isActive }) => cn("rounded-full px-4 py-2 font-display text-sm font-semibold transition", isActive ? "text-brand-600" : "text-ink-700 hover:text-brand-600")}>
              Service Areas
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => cn("rounded-full px-4 py-2 font-display text-sm font-semibold transition", isActive ? "text-brand-600" : "text-ink-700 hover:text-brand-600")}>
              Contact
            </NavLink>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.phones[0].href}
              className="flex items-center gap-2 rounded-full px-3 py-2 font-display text-sm font-bold text-ink-800 transition hover:text-brand-600"
            >
              <Phone className="h-4 w-4 text-brand-600" aria-hidden />
              {site.phones[0].label}
            </a>
            <Link
              to="/request-a-quote"
              className="rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-2.5 font-display text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-800 shadow-md ring-1 ring-ink-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream-50 pt-24 lg:hidden"
          >
            <div className="px-6 pb-12">
              <Link to="/" className="block border-b border-ink-100 py-4 font-display text-xl font-bold text-ink-900">
                Home
              </Link>
              <button
                className="flex w-full items-center justify-between border-b border-ink-100 py-4 font-display text-xl font-bold text-ink-900"
                onClick={() => setMobileServices((v) => !v)}
                aria-expanded={mobileServices}
              >
                Services
                <ChevronDown className={cn("h-5 w-5 text-brand-600 transition-transform", mobileServices && "rotate-180")} aria-hidden />
              </button>
              <AnimatePresence initial={false}>
                {mobileServices && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {(["commercial", "specialized", "residential"] as const).map((g) => (
                      <div key={g} className="py-2">
                        <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">{groupLabels[g]}</p>
                        {servicesByGroup(g).map((s) => (
                          <Link key={s.slug} to={s.path} className="block rounded-xl px-2 py-2.5 text-[15px] font-medium text-ink-600">
                            {s.navLabel}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {[
                { to: "/about", label: "About Us" },
                { to: "/service-areas", label: "Service Areas" },
                { to: "/contact", label: "Contact Us" },
                { to: "/privacy-policy", label: "Privacy Policy" },
                { to: "/terms-and-conditions", label: "Terms & Conditions" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="block border-b border-ink-100 py-4 font-display text-xl font-bold text-ink-900">
                  {l.label}
                </Link>
              ))}
              <div className="mt-8 space-y-3">
                <Link
                  to="/request-a-quote"
                  className="block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-4 text-center font-display text-base font-semibold text-white shadow-lg shadow-brand-600/25"
                >
                  Request a Quote
                </Link>
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-display text-base font-bold text-ink-900 ring-1 ring-ink-100">
                    <Phone className="h-4 w-4 text-brand-600" aria-hidden /> {p.label}
                  </a>
                ))}
                <a href={`mailto:${site.primaryEmail}`} className="flex items-center justify-center gap-2 py-2 text-sm text-ink-500 underline-offset-4 hover:underline">
                  <Mail className="h-4 w-4" aria-hidden /> {site.primaryEmail}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}