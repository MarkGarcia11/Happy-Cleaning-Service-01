import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { serviceBySlug, services } from "../data/services";
import { NotFound } from "./NotFound";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { Button, CheckItem, Eyebrow, Section, SectionHeading } from "../components/ui";
import { Reveal, WordReveal } from "../components/Reveal";
import { FAQ } from "../components/FAQ";
import { site } from "../data/site";

export function ServicePage() {
  const { slug } = useParams();
  const service = slug ? serviceBySlug(slug) : undefined;

  usePageMeta(
    service ? `${service.name} | ${site.name} — ${site.city}` : "Service | Happy Cleaning Service",
    service?.lead
  );

  if (!service) return <NotFound />;

  const related = services.filter((s) => s.group === service.group && s.slug !== service.slug).slice(0, 3);
  const otherServices = services.filter((s) => s.group !== service.group).slice(0, 3);

  return (
    <>
      <PageHero
        image={service.heroImage}
        alt={service.heroAlt}
        eyebrow={service.eyebrow}
        title={service.title}
        lead={service.lead}
        crumbs={[{ label: "Services" }, { label: service.name }]}
      />

      {/* Intro */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
            </Reveal>
            <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-ink-900 text-balance sm:text-3xl">
              <WordReveal text={service.name} />
            </h2>
            {service.intro.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-[17px]">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="mt-8">
                <p className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-ink-700">Who we serve</p>
                <div className="flex flex-wrap gap-2">
                  {service.audience.map((a) => (
                    <span key={a} className="rounded-full bg-cream-100 px-4 py-2 text-[13px] font-medium text-ink-600 ring-1 ring-cream-200">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="grid gap-4">
              {service.images.map((image, i) => (
                <div
                  key={image.src}
                  className={`overflow-hidden rounded-3xl shadow-xl shadow-ink-900/10 ${i === 1 ? "ml-6 sm:ml-12" : ""}`}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* What's included */}
      <Section className="bg-cream-100">
        <SectionHeading
          eyebrow="What's Included"
          title={<>The Details Behind <span className="font-serif italic text-brand-600">the Standard</span></>}
          body="A clear, honest scope — so you always know exactly what a visit covers."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {service.includes.map((group, i) => (
            <Reveal key={group.area} delay={0.08 * i}>
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7 transition-shadow duration-500 hover:shadow-xl hover:shadow-ink-900/8">
                <h3 className="mb-5 flex items-center gap-3 font-display text-lg font-bold text-ink-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/12 text-brand-600">
                    <CheckCircle2 className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  {group.area}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Highlights */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          {service.highlights.map((h, i) => (
            <Reveal key={h.title} delay={0.1 * i}>
              <div className="relative h-full rounded-3xl bg-ink-950 p-8 text-white">
                <span className="absolute right-6 top-6 font-serif text-5xl italic text-brand-500/40" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">{h.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-cream-100">
        <FAQ items={service.faqs} />
      </Section>

      {/* Related services */}
      <Section>
        <SectionHeading eyebrow="Keep Exploring" title="Related Services" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...related, ...otherServices].slice(0, 3).map((s, i) => (
            <Reveal key={s.slug} delay={0.08 * i}>
              <Link
                to={s.path}
                className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={s.heroImage} alt={s.heroAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-ink-900">{s.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-500">{s.lead}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA band */}
      <section className="bg-gradient-to-br from-ink-950 to-ink-900 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="max-w-2xl font-display text-2xl font-bold leading-tight text-white text-balance sm:text-3xl">{service.ctaTitle}</h2>
            <p className="mt-3 text-ink-300">{service.ctaBody}</p>
          </div>
          <div className="flex flex-none flex-wrap justify-center gap-4">
            <Button to="/request-a-quote" variant="primary">Request a Quote</Button>
            <a
              href={site.phones[0].href}
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Call {site.phones[0].label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}