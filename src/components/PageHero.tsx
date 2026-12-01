import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  lead,
  crumbs = [],
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  lead: string;
  crumbs?: { label: string; to?: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink-950">
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <img src={image} alt={alt} className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950/80" aria-hidden />
      </motion.div>

      <motion.div style={{ y: textY }} className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-300">
            <li>
              <Link to="/" className="transition hover:text-white">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                {c.to ? (
                  <Link to={c.to} className="transition hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-200 backdrop-blur"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl md:text-[3.4rem]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ink-100 sm:text-lg"
        >
          {lead}
        </motion.p>
      </motion.div>

      {/* Bottom curve */}
      <svg className="relative block w-full text-cream-50" viewBox="0 0 1440 48" fill="currentColor" preserveAspectRatio="none" aria-hidden>
        <path d="M0 48h1440V24C1200 40 960 48 720 48S240 40 0 24v24z" />
      </svg>
    </section>
  );
}