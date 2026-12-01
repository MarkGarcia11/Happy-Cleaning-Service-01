import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Mail, Phone } from "lucide-react";
import { site } from "../data/site";
import { services } from "../data/services";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/*  Form plumbing                                                       */
/* ------------------------------------------------------------------ */

type Values = Record<string, string>;
type Errors = Partial<Record<string, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[\d\s()+.-]{7,}$/;

function validate(values: Values, rules: Record<string, (v: string) => string | null>): Errors {
  const errors: Errors = {};
  for (const [key, rule] of Object.entries(rules)) {
    const err = rule(values[key] ?? "");
    if (err) errors[key] = err;
  }
  return errors;
}

const required =
  (label: string) =>
  (v: string): string | null =>
    v.trim() ? null : `${label} is required.`;

const optionalPhone = (v: string): string | null => (!v.trim() || phoneRe.test(v) ? null : "Enter a valid phone number.");
const emailRule = (label: string) => (v: string): string | null => {
  if (!v.trim()) return `${label} is required.`;
  return emailRe.test(v) ? null : "Enter a valid email address.";
};

/* ------------------------------------------------------------------ */
/*  Field components                                                    */
/* ------------------------------------------------------------------ */

function Field({ label, error, children, required: req }: { label: string; error?: string; children: ReactNode; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-display text-[13px] font-semibold text-ink-700">
        {label} {req && <span className="text-brand-600" aria-hidden>*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {error}
        </span>
      )}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-300 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25";

/* ------------------------------------------------------------------ */
/*  Submission logic                                                    */
/* ------------------------------------------------------------------ */

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Honest form delivery:
 *  - If VITE_FORM_ENDPOINT is configured (see .env.example), the form data is
 *    POSTed to that endpoint as JSON (e.g. Formspree, FormSubmit, a serverless
 *    function or an email API).
 *  - Otherwise the visitor's email client is opened with a fully pre-filled
 *    message to the business email address, so no request is ever lost.
 * Nothing is faked — the visitor always gets a real, working delivery path.
 */
async function deliverRequest(subject: string, values: Values): Promise<void> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  const bodyText = Object.entries(values)
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k.replace(/([A-Z])/g, " $1").trim()}: ${v}`)
    .join("\n");

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, ...values }),
    });
    if (!res.ok) throw new Error("Endpoint responded with " + res.status);
    return;
  }

  const mailto = `mailto:${site.primaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  window.location.href = mailto;
}

function SuccessPanel({ kind, onReset }: { kind: "quote" | "inquiry"; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-3xl border border-fresh-500/30 bg-fresh-100/60 p-8 text-center sm:p-12"
    >
      <CheckCircle2 className="mx-auto h-14 w-14 text-fresh-600" aria-hidden />
      <h3 className="mt-5 font-display text-2xl font-bold text-ink-900">
        {kind === "quote" ? "Quote request ready" : "Inquiry ready"}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-600">
        {import.meta.env.VITE_FORM_ENDPOINT
          ? "Thank you! Your request has been sent. We'll review the details and get back to you as soon as possible — usually within one business day."
          : "Your email application should now open with your request pre-filled. Press send to deliver it to us. You can also reach us directly using the contacts below."}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href={`mailto:${site.primaryEmail}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-800 ring-1 ring-ink-200 transition hover:ring-brand-400">
          <Mail className="h-4 w-4 text-brand-600" aria-hidden /> {site.primaryEmail}
        </a>
        <a href={site.phones[0].href} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-800 ring-1 ring-ink-200 transition hover:ring-brand-400">
          <Phone className="h-4 w-4 text-brand-600" aria-hidden /> {site.phones[0].label}
        </a>
      </div>
      <button onClick={onReset} className="mt-6 text-sm font-semibold text-brand-600 underline-offset-4 hover:underline">
        Submit another request
      </button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Commercial / general quote form                                     */
/* ------------------------------------------------------------------ */

const quoteInitial: Values = {
  fullName: "",
  company: "",
  businessEmail: "",
  phone: "",
  facilityType: "",
  facilityLocation: "",
  squareFootage: "",
  numberOfFacilities: "1",
  requiredServices: "",
  cleaningFrequency: "",
  preferredStartDate: "",
  additionalRequirements: "",
};

const quoteRules: Record<string, (v: string) => string | null> = {
  fullName: required("Full name"),
  businessEmail: emailRule("Business email"),
  phone: optionalPhone,
  facilityType: required("Facility type"),
  facilityLocation: required("Facility location"),
  cleaningFrequency: required("Cleaning frequency"),
};

export function QuoteForm() {
  const [values, setValues] = useState<Values>(quoteInitial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values, quoteRules);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("submitting");
    try {
      await deliverRequest(`Commercial quote request — ${values.company || values.fullName}`, values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") return <SuccessPanel kind="quote" onReset={() => { setValues(quoteInitial); setStatus("idle"); }} />;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName} required>
          <input className={inputCls} value={values.fullName} onChange={set("fullName")} placeholder="Jordan Rivera" autoComplete="name" />
        </Field>
        <Field label="Company">
          <input className={inputCls} value={values.company} onChange={set("company")} placeholder="Acme Property Group" autoComplete="organization" />
        </Field>
        <Field label="Business email" error={errors.businessEmail} required>
          <input className={inputCls} type="email" value={values.businessEmail} onChange={set("businessEmail")} placeholder="you@company.com" autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input className={inputCls} type="tel" value={values.phone} onChange={set("phone")} placeholder="(213) 555-0100" autoComplete="tel" />
        </Field>
        <Field label="Facility type" error={errors.facilityType} required>
          <select className={inputCls} value={values.facilityType} onChange={set("facilityType")}>
            <option value="">Select facility type…</option>
            {["Office / corporate", "Medical / dental", "Government / institutional", "Retail", "Industrial / warehouse", "School / education", "Multi-family property", "Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Facility location" error={errors.facilityLocation} required>
          <input className={inputCls} value={values.facilityLocation} onChange={set("facilityLocation")} placeholder="City, neighborhood or address" />
        </Field>
        <Field label="Approximate square footage">
          <input className={inputCls} value={values.squareFootage} onChange={set("squareFootage")} placeholder="e.g. 12,000 sq ft" inputMode="numeric" />
        </Field>
        <Field label="Number of facilities">
          <select className={inputCls} value={values.numberOfFacilities} onChange={set("numberOfFacilities")}>
            {["1", "2", "3", "4", "5", "6+"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Required services">
          <select className={inputCls} value={values.requiredServices} onChange={set("requiredServices")}>
            <option value="">Select services…</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Multiple / not sure yet</option>
          </select>
        </Field>
        <Field label="Cleaning frequency" error={errors.cleaningFrequency} required>
          <select className={inputCls} value={values.cleaningFrequency} onChange={set("cleaningFrequency")}>
            <option value="">Select frequency…</option>
            {["Daily", "2–3 times per week", "Weekly", "Biweekly", "Monthly", "One-time project", "Not sure yet"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred start date">
          <input className={inputCls} type="date" value={values.preferredStartDate} onChange={set("preferredStartDate")} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Additional requirements">
            <textarea className={cn(inputCls, "min-h-28 resize-y")} value={values.additionalRequirements} onChange={set("additionalRequirements")} placeholder="Access hours, security requirements, special surfaces, current issues…" />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          <AlertCircle className="h-4 w-4 flex-none" aria-hidden />
          Something went wrong sending your request. Please email us directly at {site.primaryEmail}.
        </p>
      )}

      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-400">
          By submitting, you agree to our <Link to="/privacy-policy" className="underline underline-offset-2">privacy policy</Link>. We never share your information.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex flex-none items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:translate-y-0 disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Submit Quote Request"
          )}
        </button>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Residential inquiry form                                            */
/* ------------------------------------------------------------------ */

const inquiryInitial: Values = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  neighborhood: "",
  bedrooms: "",
  bathrooms: "",
  cleaningType: "",
  frequency: "",
  preferredDate: "",
  details: "",
};

const inquiryRules: Record<string, (v: string) => string | null> = {
  name: required("Name"),
  email: emailRule("Email"),
  phone: optionalPhone,
  propertyType: required("Property type"),
  neighborhood: required("Neighborhood / city"),
  cleaningType: required("Cleaning type"),
};

export function InquiryForm() {
  const [values, setValues] = useState<Values>(inquiryInitial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values, inquiryRules);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("submitting");
    try {
      await deliverRequest(`Residential inquiry — ${values.neighborhood}`, values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") return <SuccessPanel kind="inquiry" onReset={() => { setValues(inquiryInitial); setStatus("idle"); }} />;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} required>
          <input className={inputCls} value={values.name} onChange={set("name")} placeholder="Sam Alvarez" autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email} required>
          <input className={inputCls} type="email" value={values.email} onChange={set("email")} placeholder="you@email.com" autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input className={inputCls} type="tel" value={values.phone} onChange={set("phone")} placeholder="(213) 555-0100" autoComplete="tel" />
        </Field>
        <Field label="Property type" error={errors.propertyType} required>
          <select className={inputCls} value={values.propertyType} onChange={set("propertyType")}>
            <option value="">Select property type…</option>
            {["House", "Condo / apartment", "Townhome", "Vacation rental / Airbnb", "Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Neighborhood / city" error={errors.neighborhood} required>
          <input className={inputCls} value={values.neighborhood} onChange={set("neighborhood")} placeholder="e.g. Pasadena" />
        </Field>
        <Field label="Cleaning type" error={errors.cleaningType} required>
          <select className={inputCls} value={values.cleaningType} onChange={set("cleaningType")}>
            <option value="">Select cleaning type…</option>
            <option>Regular residential cleaning</option>
            <option>Deep cleaning</option>
            <option>Airbnb / vacation rental turnover</option>
            <option>Post-construction (residential)</option>
            <option>Move-in / move-out</option>
            <option>Not sure — advise me</option>
          </select>
        </Field>
        <Field label="Bedrooms">
          <select className={inputCls} value={values.bedrooms} onChange={set("bedrooms")}>
            <option value="">Select…</option>
            {["Studio", "1", "2", "3", "4", "5+"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Bathrooms">
          <select className={inputCls} value={values.bathrooms} onChange={set("bathrooms")}>
            <option value="">Select…</option>
            {["1", "1.5", "2", "2.5", "3", "3.5", "4+"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred frequency">
          <select className={inputCls} value={values.frequency} onChange={set("frequency")}>
            <option value="">Select…</option>
            {["Weekly", "Biweekly", "Monthly", "One-time", "Between guests (turnover)"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred start date">
          <input className={inputCls} type="date" value={values.preferredDate} onChange={set("preferredDate")} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Anything we should know?">
            <textarea className={cn(inputCls, "min-h-24 resize-y")} value={values.details} onChange={set("details")} placeholder="Pets, parking instructions, areas of focus…" />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          <AlertCircle className="h-4 w-4 flex-none" aria-hidden />
          Something went wrong sending your inquiry. Please email us directly at {site.primaryEmail}.
        </p>
      )}

      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-400">We usually respond within one business day.</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex flex-none items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:translate-y-0 disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Send Inquiry"
          )}
        </button>
      </div>
    </form>
  );
}