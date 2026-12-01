import { Award, HandHeart, History, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import { img } from "../data/images";
import { site, whyChooseUs } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { Button, Eyebrow, Section, SectionHeading } from "../components/ui";
import { Reveal, WordReveal, Parallax, Floating } from "../components/Reveal";
import { ProcessTimeline } from "../components/ProcessTimeline";

const values = [
  {
    icon: HandHeart,
    title: "Care in every corner",
    body: "We treat every space as if it were our own — because the people inside it deserve nothing less.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability you can plan around",
    body: "Showing up when we say we will, completing what we commit to, and communicating every step.",
  },
  {
    icon: Sparkles,
    title: "Details over shortcuts",
    body: "The difference between cleaned and truly clean lives in the details. That's where we live.",
  },
];

export function About() {
  usePageMeta(
    `About Us | ${site.name} — ${site.city}`,
    "Happy Cleaning Service brings 20+ years of Los Angeles cleaning experience to commercial, corporate, healthcare, institutional and residential spaces."
  );

  return (
    <>
      <PageHero
        image={img.realBreakroom}
        alt="Happy Cleaning Service team caring for an office break room"
        eyebrow="About Us"
        title="Two Decades of Care, One Standard of Clean"
        lead="Happy Cleaning Service grew from a residential cleaning business into a full-service cleaning partner for Los Angeles — offices, healthcare facilities, institutions, post-construction spaces and homes."
        crumbs={[{ label: "About Us" }]}
      />

      {/* Story */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <Parallax distance={22}>
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/20">
                <img src={img.realOffice} alt="Happy Cleaning Service professionals cleaning an office" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
            </Parallax>
            <Floating className="absolute -bottom-8 right-4 sm:-right-6" delay={0.8}>
              <div className="rounded-2xl bg-ink-950 px-6 py-5 text-white shadow-2xl">
                <p className="font-display text-3xl font-bold text-brand-400">{site.yearsOfExperience}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-300">Years in business</p>
              </div>
            </Floating>
          </div>
          <div className="order-1 lg:order-2">
            <Reveal><Eyebrow>Our story</Eyebrow></Reveal>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink-900 text-balance sm:text-4xl">
              <WordReveal text="It Started with Homes. It Became a Promise." />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 text-base leading-relaxed text-ink-500 sm:text-lg">
                For more than {site.yearsOfExperience.replace("+", "")} years, families across Los Angeles have trusted
                Happy Cleaning Service with their homes. That trust is why we exist: the belief that a clean environment
                is more than an appearance — it creates comfort, confidence, productivity, and peace of mind.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg">
                Today, we bring that same devotion to businesses and institutions: corporate offices, medical and
                healthcare facilities, government and community buildings, post-construction projects and vacation
                rentals. Same values. Same obsessive attention to detail. A wider stage.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: History, label: "20+ years of experience" },
                  { icon: MapPinned, label: "Greater LA coverage" },
                  { icon: Award, label: "Consistent quality standards" },
                  { icon: ShieldCheck, label: "Insured, professional service" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink-100">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-500/12 text-brand-600">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-[13px] font-semibold text-ink-700">{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-cream-100">
        <SectionHeading
          eyebrow="What guides us"
          title={<>The Values Behind <span className="font-serif italic text-brand-600">Every Visit</span></>}
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={0.1 * i}>
              <div className="group h-full rounded-3xl bg-white p-8 text-center ring-1 ring-ink-100 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/10">
                <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/25 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <v.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-bold text-ink-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ProcessTimeline />

      {/* Commitments */}
      <Section>
        <SectionHeading
          eyebrow="Our commitments"
          title="What You Can Count On"
          align="center"
        />
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={0.07 * i} className={i > 2 ? "sm:col-span-2 lg:col-span-1 sm:[&>*]:h-full" : "sm:[&>*]:h-full"}>
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7">
                <h3 className="font-display text-base font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3} className="mt-12 text-center">
          <Button to="/request-a-quote">Work With Us</Button>
        </Reveal>
      </Section>
    </>
  );
}