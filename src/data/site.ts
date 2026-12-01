/**
 * Verified business information for Happy Cleaning Service.
 * Contact details were taken from the company's existing website
 * (happydeepcleaning.com). Do not invent credentials, certifications or
 * statistics — anything marked EDITABLE should be confirmed by the client.
 */
export const site = {
  name: "Happy Cleaning Service",
  legalName: "Happy Cleaning Service",
  tagline: "A higher standard of clean.",
  city: "Los Angeles",
  region: "California",
  area: "Greater Los Angeles",
  yearsOfExperience: "20+",
  // Verified contact details (from happydeepcleaning.com)
  phones: [
    { label: "(866) 894-1372", href: "tel:+18668941372" },
    { label: "(213) 772-0921", href: "tel:+12137720921" },
  ],
  emails: ["Happydeepcleaning@gmail.com", "happydeepcleaning@happydeepcleaning.com"],
  primaryEmail: "Happydeepcleaning@gmail.com",
  domain: "happydeepcleaning.com",
  hours: "Monday – Saturday: 8:00 AM – 6:00 PM", // EDITABLE: confirm operating hours
  address: "Los Angeles, CA", // EDITABLE: add street address / suite if desired
  socials: [] as { label: string; url: string }[], // EDITABLE: add social profiles when provided
};

export const serviceAreas: string[] = [
  "Los Angeles",
  "Downtown Los Angeles",
  "Hollywood",
  "Beverly Hills",
  "West Hollywood",
  "Santa Monica",
  "Venice",
  "Culver City",
  "Westwood",
  "Brentwood",
  "Pasadena",
  "Glendale",
  "Burbank",
  "Marina Del Rey",
  "Playa Vista",
  "Echo Park",
  "Silver Lake",
  "Long Beach",
];

export const whyChooseUs = [
  {
    title: "20+ years of experience",
    body: "Two decades of caring for homes, offices and specialized spaces across Los Angeles — experience you can feel in every detail.",
  },
  {
    title: "Insured, professional service",
    body: "Your property is protected. We bring professionalism, care and accountability to every single visit.",
  },
  {
    title: "Trained, dependable teams",
    body: "Our professionals are trained, background-checked and consistent — the same care, the same standard, every time.",
  },
  {
    title: "Obsessive attention to detail",
    body: "High-touch surfaces, forgotten corners, final touch points. We clean what others miss, because details build trust.",
  },
  {
    title: "A satisfaction commitment",
    body: "We don't consider a job done until it looks done. If something isn't right, we make it right.",
  },
];

export const processSteps = [
  { title: "Understand", body: "We listen first — your space, your standards, your schedule." },
  { title: "Assess", body: "A walkthrough or detailed consultation to understand the environment." },
  { title: "Plan", body: "A clear scope, checklists and frequency tailored to your facility or home." },
  { title: "Schedule", body: "Reliable scheduling that fits around your operations and your life." },
  { title: "Deliver", body: "Trained professionals deliver a consistent, detailed clean." },
  { title: "Maintain Quality", body: "Inspections, feedback loops and ongoing care keep standards high." },
];