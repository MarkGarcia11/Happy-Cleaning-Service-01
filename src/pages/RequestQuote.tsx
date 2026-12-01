import { CheckCircle2, Clock, FileText, PhoneCall } from "lucide-react";
import { img } from "../data/images";
import { site } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { Eyebrow, Section } from "../components/ui";
import { Reveal, WordReveal } from "../components/Reveal";
import { QuoteForm } from "../components/forms";

const steps = [
  { icon: FileText, title: "Share your space", body: "Facility type, size, frequency and anything special about the environment." },
  { icon: PhoneCall, title: "We follow up", body: "Usually within one business day — sometimes with a walkthrough offer." },
  { icon: Clock, title: "Clear plan & start date", body: "A scoped program, honest pricing and a schedule that fits your operations." },
];

export function RequestQuote() {
  usePageMeta(
    `Request a Quote | ${site.name} — Commercial & Residential Cleaning`,
    "Request a commercial or residential cleaning quote from Happy Cleaning Service. 20+ years of professional cleaning across Greater Los Angeles."
  );

  return (
    <>
      {/* Compact hero */}
      <section className="relative overflow-hidden bg-ink-950 py-16 md:py-24">
        <div className="absolute inset-0" aria-hidden>
          <img src={img.corporateWorkspace} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/70 to-ink-950" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow tone="light">Request a quote</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl">
            <WordReveal text="A Clean Space Is One Conversation Away." />
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
            Fill in the details below and our team will prepare a tailored proposal — no pressure, no obligation,
            just a clear plan for your facility or home.
          </p>
        </div>
      </section>

      <Section className="-mt-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          {/* Sidebar */}
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-ink-100 bg-white p-7">
                <h2 className="font-display text-lg font-bold text-ink-900">What happens next</h2>
                <ol className="mt-6 space-y-6">
                  {steps.map(({ icon: Icon, title, body }, i) => (
                    <li key={title} className="flex gap-4">
                      <span className="relative flex-none">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/12 text-brand-600">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        {i < steps.length - 1 && <span className="absolute left-1/2 top-12 h-6 w-px -translate-x-1/2 bg-ink-100" aria-hidden />}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-ink-900">{title}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-500">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl bg-ink-950 p-7 text-white">
                <h2 className="font-display text-lg font-bold">Prefer to talk?</h2>
                <p className="mt-2 text-sm text-ink-300">Call us and speak directly with our team.</p>
                <div className="mt-5 space-y-2">
                  {site.phones.map((p) => (
                    <a key={p.href} href={p.href} className="flex items-center gap-3 font-display text-lg font-bold transition hover:text-brand-300">
                      <PhoneCall className="h-4 w-4 text-brand-400" aria-hidden /> {p.label}
                    </a>
                  ))}
                </div>
                <p className="mt-5 flex items-center gap-2 text-xs text-ink-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-fresh-500" aria-hidden /> {site.hours}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}