import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { site, serviceAreas } from "../data/site";
import { services } from "../data/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-200">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">
              A clean environment is more than an appearance. It creates comfort, confidence, productivity, and peace of mind.
              For {site.yearsOfExperience} years, Happy Cleaning Service has delivered that promise across {site.area}.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-2.5 text-ink-100 transition hover:text-brand-300">
                  <Phone className="h-4 w-4 text-brand-400" aria-hidden />
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${site.primaryEmail}`} className="flex items-center gap-2.5 text-ink-100 transition hover:text-brand-300">
                <Mail className="h-4 w-4 text-brand-400" aria-hidden />
                {site.primaryEmail}
              </a>
              <p className="flex items-center gap-2.5 text-ink-300">
                <MapPin className="h-4 w-4 text-brand-400" aria-hidden />
                {site.city}, {site.region}
              </p>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="mb-5 font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={s.path} className="text-ink-300 transition hover:text-brand-300">
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company">
            <h3 className="mb-5 font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-ink-300 transition hover:text-brand-300">About Us</Link></li>
              <li><Link to="/service-areas" className="text-ink-300 transition hover:text-brand-300">Service Areas</Link></li>
              <li><Link to="/contact" className="text-ink-300 transition hover:text-brand-300">Contact Us</Link></li>
              <li><Link to="/request-a-quote" className="text-ink-300 transition hover:text-brand-300">Request a Quote</Link></li>
              <li><Link to="/#gallery" className="text-ink-300 transition hover:text-brand-300">Gallery</Link></li>
            </ul>
            <h3 className="mb-4 mt-8 font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Hours</h3>
            <p className="text-sm text-ink-300">{site.hours}</p>
          </nav>

          {/* Areas + legal */}
          <div>
            <h3 className="mb-5 font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Service Areas</h3>
            <p className="text-sm leading-relaxed text-ink-300">
              {serviceAreas.slice(0, 12).join(" ·")} and surrounding {site.area} communities.
            </p>
            <h3 className="mb-4 mt-8 font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/privacy-policy" className="text-ink-300 transition hover:text-brand-300">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-ink-300 transition hover:text-brand-300">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-400 sm:flex-row">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>
            Proudly serving {site.city}, {site.region} and beyond.
          </p>
        </div>
      </div>
    </footer>
  );
}