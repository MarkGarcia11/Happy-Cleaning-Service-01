import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Building2,
  Sparkles,
  ShieldCheck,
  Users,
  SearchCheck,
  HeartHandshake,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { img } from "../data/images";
import { services } from "../data/services";
import { site, serviceAreas, whyChooseUs } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { Button, CheckItem, Eyebrow, Section, SectionHeading, StatPill } from "../components/ui";
import { Reveal, WordReveal, Parallax, Floating } from "../components/Reveal";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { Gallery } from "../components/Gallery";

const whyIcons = [Sparkles, ShieldCheck, Users, SearchCheck, HeartHandshake];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.3]);

  return (
    <section ref={ref} className="relative -mt-[76px] flex min-h-[92svh] items-end overflow-hidden bg-ink-950 lg:-mt-[108px]">
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <img
          src={img.heroOffice}
          alt="Professional cleaning team caring for a sunlit corporate office lobby"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/55 to-ink-950/25" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink-950/90 to-transparent" aria-hidden />
      </motion.div>

      <motion.div style={{ y: contentY, opacity }} className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 md:pb-24 md:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fresh-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-fresh-500" />
          </span>
          {site.yearsOfExperience} years of experience · {site.area}
        </motion.div>

        <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl md:text-6xl lg:text-[4.2rem]">
          <WordReveal text="A Higher Standard of Clean." delay={0.15} />
          <br />
          <span className="font-serif italic font-medium text-brand-200">
            <WordReveal text="A More Reliable Partner" delay={0.55} />
          </span>
          <br />
          <WordReveal text="for Your Facility." delay={0.95} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-ink-100 sm:text-lg"
        >
          Professional cleaning solutions designed for commercial, corporate, healthcare, institutional, and residential
          environments across Greater Los Angeles.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Button to="/request-a-quote" variant="primary">Request a Commercial Quote</Button>
          <Button to="/#services" variant="light">Explore Our Services</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <StatPill value={site.yearsOfExperience} label="Years of experience" />
          <StatPill value="LA" label="Local & established" />
          <StatPill value="Insured" label="Protected service" />
          <StatPill value="8" label="Service lines" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function BrandIntro() {
  return (
    <Section className="overflow-hidden">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Parallax distance={26}>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/20">
                <img src={img.residentialLiving} alt="Sunlit Los Angeles living room after professional cleaning" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-10 -right-4 w-44 overflow-hidden rounded-3xl border-4 border-cream-50 shadow-xl sm:-right-8 sm:w-60">
                <img src={img.realOffice} alt="Happy Cleaning Service team at work in an office" className="aspect-square w-full object-cover" loading="lazy" />
              </div>
              <Floating className="absolute -left-4 -top-6 sm:-left-8" delay={1}>
                <div className="rounded-2xl bg-white px-5 py-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-100">
                  <p className="font-display text-2xl font-bold text-brand-600">20+</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">Years of care</p>
                </div>
              </Floating>
            </div>
          </Parallax>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink-900 text-balance sm:text-4xl md:text-[2.6rem]">
            <WordReveal text="More Than Cleaning." />
            <br />
            <span className="font-serif italic font-medium text-brand-600">
              <WordReveal text="It's About How Your Space Makes You Feel." delay={0.25} />
            </span>
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 text-base leading-relaxed text-ink-500 sm:text-lg">
              For more than {site.yearsOfExperience.replace("+", "")} years, Happy Cleaning Service has cared for homes,
              offices and specialized environments across Los Angeles. We're proud of our residential roots — and now
              bringing that same devotion to commercial, healthcare, institutional and post-construction spaces.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <blockquote className="mt-8 rounded-3xl border-l-4 border-brand-500 bg-cream-100 p-6 sm:p-8">
              <p className="font-serif text-lg italic leading-relaxed text-ink-700 sm:text-xl">
                “A clean environment is more than an appearance. It creates comfort, confidence, productivity, and peace
                of mind.”
              </p>
              <footer className="mt-4 text-sm font-semibold text-brand-700">— The Happy Cleaning Service philosophy</footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Trust", "Consistency", "Care", "Peace of mind"].map((v) => (
                <span key={v} className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-600 ring-1 ring-ink-100">
                  {v}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function ServiceCard({ service, featured = false }: { service: (typeof services)[number]; featured?: boolean }) {
  return (
    <Link
      to={service.path}
      className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink-100 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/15 ${featured ? "md:col-span-2" : ""}`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
        <img
          src={service.heroImage}
          alt={service.heroAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" aria-hidden />
        {featured && (
          <span className="absolute left-5 top-5 rounded-full bg-brand-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
            Most requested
          </span>
        )}
        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-200">{service.eyebrow}</p>
          <h3 className={`mt-1 font-display font-bold text-white ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>{service.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className={`flex-1 text-sm leading-relaxed text-ink-500 ${featured ? "" : "line-clamp-3"}`}>{service.lead}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-600">
          Explore service
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-cream-100">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Every Space Has a Standard. <span className="font-serif italic text-brand-600">We Meet It.</span></>}
          body="From boardrooms to build-outs, clinics to condos — one partner, eight service lines, zero compromise."
          className="mb-0"
        />
        <Reveal delay={0.2}>
          <Button to="/request-a-quote" variant="secondary" className="mb-1">Get a Quote</Button>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="sm:col-span-2">
          <ServiceCard service={services[0]} featured />
        </Reveal>
        {services.slice(1, 3).map((s, i) => (
          <Reveal key={s.slug} delay={0.1 * (i + 1)} className="sm:col-span-2 lg:col-span-1">
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.slice(3).map((s, i) => (
          <Reveal key={s.slug} delay={0.06 * i}>
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function WhyUs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why Happy Cleaning"
        title={<>Built on Experience. <span className="font-serif italic text-brand-600">Proven by Care.</span></>}
        body="Five commitments that shape every visit — whether we're servicing a hospital wing or a Hollywood bungalow."
        align="center"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((item, i) => {
          const Icon = whyIcons[i % whyIcons.length];
          return (
            <Reveal key={item.title} delay={0.08 * i} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="group h-full rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/25 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-5.5 w-5.5" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{item.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function CommercialSpotlight() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -40, reduce ? 0 : 40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink-950 py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-fresh-500/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow tone="light">Commercial Spotlight</Eyebrow>
          </Reveal>
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-4xl md:text-[2.7rem]">
            <WordReveal text="Your Facility Deserves a Cleaning Partner You Can Depend On." />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
              Missed visits, rotating crews and vague checklists cost you trust. We replace all three with documented
              programs, consistent trained teams and quality inspections — so your building is always ready to be seen.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Documented checklists per visit", "Consistent, trained crews", "Nights, weekends or both", "Quality inspections & feedback"].map((item) => (
                <CheckItem key={item} tone="light">{item}</CheckItem>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/commercial-cleaning" variant="primary">Explore Commercial Cleaning</Button>
              <Button to="/request-a-quote" variant="light">Request a Quote</Button>
            </div>
          </Reveal>
        </div>

        <Parallax distance={30}>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <motion.img
                style={{ y }}
                src={img.officeCleaningTeam}
                alt="Cleaning professionals servicing a modern open-plan office"
                className="aspect-[4/3] w-full scale-110 object-cover"
                loading="lazy"
              />
            </div>
            <Floating className="absolute -bottom-6 -left-4 sm:-left-8" delay={0.5}>
              <div className="flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-2xl backdrop-blur">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-600">
                  <Building2 className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink-900">Commercial programs</p>
                  <p className="text-xs text-ink-500">Offices · Medical · Institutional</p>
                </div>
              </div>
            </Floating>
          </div>
        </Parallax>
      </div>
    </section>
  );
}

function Promise() {
  return (
    <Section className="bg-cream-100">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <Eyebrow>Our promise</Eyebrow>
        </Reveal>
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 text-balance sm:text-4xl">
          <WordReveal text="We don't consider a job done until it looks done." />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
            Customer reviews from verified clients will be featured here as they're approved for publication. Until
            then, our commitment is simple: show up on time, clean with care, and make it right whenever anything
            isn't perfect.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-ink-800 ring-1 ring-ink-200 transition hover:ring-brand-400">
              Talk to our team
            </Link>
            <Link to="/about" className="rounded-full bg-ink-900 px-6 py-3 font-display text-sm font-semibold text-white transition hover:bg-ink-800">
              Our story
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function AreasPreview() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <Eyebrow>Service Areas</Eyebrow>
          </Reveal>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 text-balance sm:text-4xl">
            <WordReveal text="Proudly Serving Greater Los Angeles" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">
              From Downtown high-rises to beach-city homes, our teams cover the region every day. Don't see your area?
              Ask us — we regularly take on new locations across Southern California.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink-600 ring-1 ring-ink-100 transition hover:ring-brand-300 hover:text-brand-700"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-500" aria-hidden />
                {area}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-8">
              <Button to="/service-areas" variant="secondary">View All Service Areas</Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <Parallax distance={20}>
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/15">
              <img src={img.realLivingSpace} alt="A Los Angeles home after professional cleaning" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" aria-hidden />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                <p className="font-display text-sm font-bold text-ink-900">Local. Established. Dependable.</p>
                <p className="text-xs text-ink-500">{site.city}, {site.region} — and everywhere in between.</p>
              </div>
            </div>
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden>
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-ink-950/40 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl md:text-5xl">
            <WordReveal text="Let's Create a Cleaner, More Welcoming Space." />
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-xl text-base text-brand-50 sm:text-lg">
            Tell us about your facility or home. We'll respond with a clear plan, honest pricing and a start date that works.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button to="/request-a-quote" variant="light">Request a Quote</Button>
            <a
              href={site.phones[0].href}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Call {site.phones[0].label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StructuredData() {
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CleaningService", // EDITABLE: confirm best schema type with your SEO setup
      name: site.legalName,
      areaServed: serviceAreas,
      email: site.primaryEmail,
      telephone: site.phones.map((p) => p.label),
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "US" },
      description:
        "Professional commercial, corporate, healthcare, post-construction, government and residential cleaning across Greater Los Angeles.",
    });
    document.head.appendChild(el);
    return () => {
      document.head.removeChild(el);
    };
  }, []);
  return null;
}

export function Home() {
  usePageMeta(
    "Happy Cleaning Service | Professional Cleaning in Los Angeles",
    "Professional cleaning solutions for commercial, corporate, healthcare, institutional and residential environments across Greater Los Angeles. 20+ years of experience."
  );
  return (
    <>
      <StructuredData />
      <Hero />
      <BrandIntro />
      <Services />
      <WhyUs />
      <ProcessTimeline />
      <CommercialSpotlight />
      <Gallery />
      <Promise />
      <AreasPreview />
      <FinalCTA />
    </>
  );
}