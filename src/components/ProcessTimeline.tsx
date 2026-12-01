import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { processSteps } from "../data/site";
import { Section, SectionHeading } from "./ui";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section className="overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand-600/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fresh-500/10 blur-3xl" aria-hidden />

      <SectionHeading
        eyebrow="Our Process"
        title={
          <>
            A Proven Path from First Call to <span className="font-serif italic text-brand-300">Lasting Quality</span>
          </>
        }
        body="Every engagement follows the same six steps. It's how a 20-year operation keeps its standards consistent — whether we're cleaning one home or an entire floor of an office tower."
        tone="light"
      />

      <div ref={ref} className="relative mt-6">
        {/* Progress line (desktop horizontal) */}
        <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-white/10 lg:block" aria-hidden>
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-brand-600 via-brand-400 to-fresh-500"
            style={{ scaleX: reduce ? 1 : lineScale }}
          />
        </div>

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="mb-5 flex items-center gap-4 lg:block">
                <span className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-lg font-bold text-white shadow-lg shadow-brand-600/30 ring-4 ring-ink-950">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-bold text-white lg:mt-5">{step.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-300">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}