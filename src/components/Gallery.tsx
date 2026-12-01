import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { galleryItems, type GalleryItem } from "../data/images";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

const filters = [
  { id: "all", label: "All" },
  { id: "real", label: "Actual Project Work" },
  { id: "commercial", label: "Commercial" },
  { id: "specialized", label: "Specialized" },
  { id: "residential", label: "Residential" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <motion.figure
        initial={reduce ? {} : { scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={reduce ? {} : { scale: 0.94, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-full w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.src} alt={item.alt} className="max-h-[78vh] w-full rounded-2xl object-contain shadow-2xl" />
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-ink-200">
          <span className="font-display font-semibold text-white">{item.title}</span>
          <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-wider">
            {item.origin === "actual" ? "Actual project work" : "Illustrative photography"}
          </span>
        </figcaption>
        <button
          onClick={onClose}
          className="absolute -top-3 right-0 flex h-10 w-10 -translate-y-full items-center justify-center rounded-full bg-white text-ink-900 shadow-lg transition hover:bg-brand-500 hover:text-white sm:-right-2"
          aria-label="Close image viewer"
        >
          <X className="h-5 w-5" />
        </button>
      </motion.figure>
    </motion.div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const reduce = useReducedMotion();

  const items = galleryItems.filter((g) => filter === "all" || g.category === filter);

  return (
    <Section id="gallery" className="bg-cream-100">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Gallery"
          title="Clean Spaces, Real Results"
          body="Actual project photography from our residential and commercial work, alongside illustrative imagery of the environments we serve."
          className="mb-0"
        />
      </div>

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all duration-300",
              filter === f.id
                ? "bg-ink-900 text-white shadow-lg shadow-ink-900/20"
                : "bg-white text-ink-600 ring-1 ring-ink-100 hover:ring-brand-300 hover:text-brand-600"
            )}
            aria-pressed={filter === f.id}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.button
              layout
              key={item.src}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : Math.min(i * 0.03, 0.2) }}
              onClick={() => setSelected(item)}
              className={cn(
                "group relative overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
                item.tall ? "row-span-2 aspect-[3/4] sm:aspect-[3/4.4]" : "aspect-[4/3]"
              )}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-display text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-brand-200">
                  {item.origin === "actual" ? "Actual project work" : "Illustrative"}
                </p>
              </div>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-800 opacity-0 shadow transition-all duration-300 group-hover:opacity-100" aria-hidden>
                <ZoomIn className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </Section>
  );
}