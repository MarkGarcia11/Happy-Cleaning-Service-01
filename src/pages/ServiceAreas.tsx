import { MapPin, Phone } from "lucide-react";
import { img } from "../data/images";
import { site, serviceAreas } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { Button, Eyebrow, Section, SectionHeading } from "../components/ui";
import { Reveal, WordReveal } from "../components/Reveal";

export function ServiceAreas() {
  usePageMeta(
    `Service Areas | ${site.name} — ${site.area}`,
    `Happy Cleaning Service provides commercial and residential cleaning across ${site.area}: Los Angeles, Beverly Hills, Santa Monica, Pasadena, Long Beach and more.`
  );

  return (
    <>
      <PageHero
        image={img.civicBuilding}
        alt="Institutional building interior in Los Angeles"
        eyebrow="Service Areas"
        title={`Cleaning Coverage Across ${site.area}`}
        lead="Our teams serve homes and businesses throughout the greater Los Angeles region — with crews positioned across the city for fast, reliable scheduling."
        crumbs={[{ label: "Service Areas" }]}
      />

      <Section>
        <SectionHeading
          eyebrow="Where we work"
          title={<>Communities We're <span className="font-serif italic text-brand-600">Proud to Serve</span></>}
          body="If you're located in or near one of these areas, we can help. Outside the list? Ask us — we evaluate new locations regularly."
          align="center"
        />
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
          {serviceAreas.map((area, i) => (
            <Reveal key={area} delay={0.03 * i}>
              <div className="group flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/8">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-500/12 text-brand-600 transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span className="font-display text-sm font-semibold text-ink-700">{area}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mx-auto mt-14 max-w-4xl">
          <div className="grid overflow-hidden rounded-[2rem] bg-ink-950 md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <Eyebrow tone="light">Not on the list?</Eyebrow>
              <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                <WordReveal text="We regularly serve locations beyond our core areas." />
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-300 sm:text-base">
                Commercial clients especially benefit from a single partner across multiple sites. Tell us where you are
                and we'll confirm coverage — usually the same day.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary">Ask About Your Area</Button>
                <a
                  href={site.phones[1].href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" aria-hidden /> {site.phones[1].label}
                </a>
              </div>
            </div>
            <div className="relative min-h-56">
              <img src={img.realAirbnbLiving} alt="Well-kept Los Angeles rental interior" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 to-transparent md:bg-gradient-to-r md:from-ink-950/80" aria-hidden />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}