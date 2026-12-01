import { site } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { Section } from "../components/ui";

function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <Section className="pt-16 md:pt-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-600">Legal</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-ink-400">Last updated: {updated}</p>
        <div className="prose-legal mt-10 space-y-8">{children}</div>
        <p className="mt-12 rounded-2xl bg-cream-100 p-6 text-sm leading-relaxed text-ink-500">
          Questions about this document? Email us at{" "}
          <a href={`mailto:${site.primaryEmail}`} className="font-semibold text-brand-600 underline-offset-4 hover:underline">
            {site.primaryEmail}
          </a>{" "}
          or call {site.phones[0].label}.
        </p>
      </div>
      <style>{`
        .prose-legal h2 { font-family: var(--font-display); font-weight: 700; font-size: 1.25rem; color: var(--color-ink-900); margin-bottom: 0.75rem; }
        .prose-legal p, .prose-legal li { font-size: 0.925rem; line-height: 1.75; color: var(--color-ink-500); }
        .prose-legal ul { list-style: disc; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
      `}</style>
    </Section>
  );
}

export function PrivacyPolicy() {
  usePageMeta(`Privacy Policy | ${site.name}`, "Privacy policy for Happy Cleaning Service — how we collect, use and protect your information.");
  return (
    <LegalLayout title="Privacy Policy" updated="January 2026">
      <section>
        <h2>1. Information we collect</h2>
        <p>
          When you submit a quote or inquiry form, we collect the information you provide — such as your name, email
          address, phone number, property or facility details and cleaning requirements. We do not collect payment
          information through this website.
        </p>
      </section>
      <section>
        <h2>2. How we use your information</h2>
        <ul>
          <li>To respond to your quote or service inquiry and prepare proposals.</li>
          <li>To schedule, perform and follow up on cleaning services.</li>
          <li>To communicate with you about services you have requested.</li>
          <li>To improve our services and website experience.</li>
        </ul>
      </section>
      <section>
        <h2>3. Sharing of information</h2>
        <p>
          We do not sell your personal information. We may share information with trusted service providers only to the
          extent necessary to deliver our services (for example, email or form-delivery providers), or where required
          by law.
        </p>
      </section>
      <section>
        <h2>4. Data retention</h2>
        <p>
          We retain inquiry and service records only as long as necessary for business, legal and warranty purposes.
          You may request deletion of your information at any time by emailing us.
        </p>
      </section>
      <section>
        <h2>5. Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of the personal information we hold about you. Contact
          us using the details below and we will respond promptly.
        </p>
      </section>
      <section>
        <h2>6. Contact</h2>
        <p>
          {site.legalName}, {site.city}, {site.region}. Email: {site.primaryEmail}. Phone: {site.phones[0].label}.
        </p>
      </section>
      <section>
        <h2>7. Changes to this policy</h2>
        <p>
          We may update this privacy policy from time to time. The "last updated" date above reflects the most recent
          revision. Continued use of this website after changes constitutes acceptance of the revised policy.
        </p>
      </section>
    </LegalLayout>
  );
}

export function TermsAndConditions() {
  usePageMeta(`Terms and Conditions | ${site.name}`, "Terms and conditions for using the Happy Cleaning Service website and services.");
  return (
    <LegalLayout title="Terms and Conditions" updated="January 2026">
      <section>
        <h2>1. About these terms</h2>
        <p>
          These terms govern your use of the {site.legalName} website and any services requested through it. By using
          this website or requesting a quote, you agree to these terms.
        </p>
      </section>
      <section>
        <h2>2. Quotes and estimates</h2>
        <p>
          Quotes provided through this website or by phone are estimates based on the information available at the
          time. Final pricing may be adjusted after a site assessment or if the scope of work changes. Quotes are
          valid for a reasonable period unless stated otherwise.
        </p>
      </section>
      <section>
        <h2>3. Scheduling and access</h2>
        <p>
          Service dates are confirmed upon agreement. Clients are responsible for providing reasonable access to the
          space being cleaned and for notifying us of any hazards, restrictions or security requirements in advance.
        </p>
      </section>
      <section>
        <h2>4. Cancellations and rescheduling</h2>
        <p>
          We ask for reasonable advance notice for cancellations or rescheduling so we can reassign crews efficiently.
          Specific cancellation policies will be confirmed in your service agreement.
        </p>
      </section>
      <section>
        <h2>5. Satisfaction commitment</h2>
        <p>
          If any aspect of a completed service does not meet your expectations, contact us promptly and we will make
          every reasonable effort to remedy the situation.
        </p>
      </section>
      <section>
        <h2>6. Website content</h2>
        <p>
          All website content, including text, design and imagery, is the property of {site.legalName} or its
          licensors and may not be reproduced without permission. Photography marked as illustrative represents
          typical environments and services; actual project work is labeled accordingly in our gallery.
        </p>
      </section>
      <section>
        <h2>7. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, {site.legalName} is not liable for indirect or consequential damages
          arising from the use of this website. Nothing in these terms limits rights that cannot be limited under
          applicable law.
        </p>
      </section>
      <section>
        <h2>8. Contact</h2>
        <p>
          {site.legalName}, {site.city}, {site.region}. Email: {site.primaryEmail}. Phone: {site.phones[0].label}.
        </p>
      </section>
    </LegalLayout>
  );
}