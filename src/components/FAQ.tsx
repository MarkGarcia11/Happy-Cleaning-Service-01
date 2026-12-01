import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { ServiceFAQ } from "../data/services";
import { cn } from "../utils/cn";

export function FAQ({ items, title = "Frequently Asked Questions" }: { items: ServiceFAQ[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-8 text-center font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{title}</h2>
      <div className="space-y-3">
        {items.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div
              key={faq.q}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors duration-300",
                isOpen ? "border-brand-200 bg-white shadow-lg shadow-brand-600/5" : "border-ink-100 bg-white/70"
              )}
            >
              <button
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className="font-display text-[15px] font-semibold text-ink-900 sm:text-base">{faq.q}</span>
                <span
                  className={cn(
                    "flex h-8 w-8 flex-none items-center justify-center rounded-full transition-all duration-300",
                    isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-cream-100 text-ink-500"
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-ink-500">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}