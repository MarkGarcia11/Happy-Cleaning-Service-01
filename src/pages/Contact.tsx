import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { img } from "../data/images";
import { site, serviceAreas } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { Eyebrow, Section } from "../components/ui";
import { Reveal, WordReveal } from "../components/Reveal";
import { InquiryForm } from "../components/forms";

export function Contact() {
  usePageMeta(
    `Contact Us | ${site.name} — ${site.city}`,
    `Contact Happy Cleaning Service for commercial and residential cleaning in ${site.area}. Call, email or send an inquiry — we respond within one business day.`
  );

  return (
    <>
      <PageHero
        image={img.realBedroomLiving}
        alt="Bright, freshly cleaned living space"
        eyebrow="Contact Us"
        title="Let's Talk About Your Space"
        lead="Questions, scheduling, or a custom cleaning plan — our team responds within one business day. Prefer to talk? Call us directly."
        crumbs={[{ label: "Contact" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Contact details */}
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-ink-100 bg-white p-8">
                <Eyebrow>Reach us directly</Eyebrow>
                <h2 className="font-display text-2xl font-bold text-ink-900">
                  <WordReveal text="We're easy to find." />
                </h2>
                <div className="mt-7 space-y-5">
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-400">
                      <Phone className="h-3.5 w-3.5 text-brand-600" aria-hidden /> Phone
                    </p>
                    {site.phones.map((p) => (
                      <a key={p.href} href={p.href} className="block font-display text-lg font-bold text-ink-900 transition hover:text-brand-600">
                        {p.label}
                      </a>
                    ))}
                  </div>
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-400">
                      <Mail className="h-3.5 w-3.5 text-brand-600" aria-hidden /> Email
                    </p>
                    {site.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="block break-all text-sm font-medium text-ink-600 underline-offset-4 transition hover:text-brand-600 hover:underline">
                        {e}
                      </a>
                    ))}
                  </div>
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-400">
                      <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden /> Location
                    </p>
                    <p className="text-sm font-medium text-ink-600">{site.city}, {site.region}</p>
                    <p className="mt-1 text-xs text-ink-400">Serving {serviceAreas.length}+ communities across {site.area}.</p>
                  </div>
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-400">
                      <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden /> Hours
                    </p>
                    <p className="text-sm font-medium text-ink-600">{site.hours}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="overflow-hidden rounded-3xl">
                <img src={img.realLivingSpace} alt="A Los Angeles home after professional cleaning" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          </div>

          {/* Inquiry form */}
          <div>
            <Reveal>
              <Eyebrow>Send an inquiry</Eyebrow>
              <h2 className="mb-2 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
                <WordReveal text="Tell us what you need." />
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-ink-500">
                Use this form for residential questions, general inquiries and scheduling. For commercial and corporate
                quotes with full facility details, use our{" "}
                <Link to="/request-a-quote" className="font-semibold text-brand-600 underline-offset-4 hover:underline">quote form</Link>.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}