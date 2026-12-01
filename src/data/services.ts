import { img } from "./images";

export interface ServiceIncludeGroup {
  area: string;
  items: string[];
}

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  path: string;
  name: string;
  navLabel: string;
  group: "commercial" | "specialized" | "residential";
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  images: { src: string; alt: string }[];
  intro: string[];
  includes: ServiceIncludeGroup[];
  highlights: { title: string; body: string }[];
  audience: string[];
  faqs: ServiceFAQ[];
  ctaTitle: string;
  ctaBody: string;
}

export const services: Service[] = [
  {
    slug: "commercial-cleaning",
    path: "/commercial-cleaning",
    name: "Commercial Cleaning",
    navLabel: "Commercial Cleaning",
    group: "commercial",
    eyebrow: "For facilities that can't compromise",
    title: "Commercial Cleaning You Can Build Your Day Around",
    lead: "Reliable, detailed cleaning programs for offices, retail, industrial and mixed-use facilities across Greater Los Angeles — delivered by trained teams on a schedule you can count on.",
    heroImage: img.officeCleaningTeam,
    heroAlt: "Professional cleaning team servicing a modern open-plan office",
    images: [
      { src: img.realOffice, alt: "Happy Cleaning Service team cleaning an office workspace" },
      { src: img.corporateWorkspace, alt: "Pristine corporate boardroom interior" },
    ],
    intro: [
      "A facility sets the tone for everything that happens inside it. How staff arrive in the morning, how clients are received, how a brand is perceived — all of it starts with the environment. Happy Cleaning Service provides commercial cleaning programs designed around your operation: consistent crews, documented checklists and quality checks that keep standards high week after week.",
      "With more than 20 years of cleaning experience in Los Angeles, we understand that commercial spaces have rhythms of their own. Whether you need nightly service, weekly visits or one-time projects, we build a plan around your building, your people and your priorities.",
    ],
    includes: [
      {
        area: "Workspaces & common areas",
        items: [
          "Dust, wipe and disinfect all surfaces",
          "Disinfect phones, keyboards, doorknobs, handles and light switches",
          "Spot-clean glass doors and entry points",
          "Vacuum and mop all floors",
          "Empty all trash and recycling",
        ],
      },
      {
        area: "Kitchens & break rooms",
        items: [
          "Clean and sanitize sinks and countertops",
          "Spot-clean cabinet exteriors",
          "Clean microwave interior and exterior",
          "Wipe appliance exteriors",
        ],
      },
      {
        area: "Restrooms",
        items: [
          "Disinfect fixtures, counters and mirrors",
          "Sanitize toilets, showers and sinks",
          "Restock supplies (coordination available)",
          "Floor scrubbing and detailing",
        ],
      },
      {
        area: "Program management",
        items: [
          "Documented checklists per visit",
          "Consistent, trained crews",
          "Quality inspections and feedback loops",
          "Flexible scheduling — nights, weekends or both",
        ],
      },
    ],
    highlights: [
      { title: "Consistent crews", body: "Familiar faces who know your building, its quirks and its standards." },
      { title: "Documented quality", body: "Checklists and inspections so nothing is left to memory." },
      { title: "Business-hours or after-hours", body: "Service schedules designed around your operations, not the other way around." },
    ],
    audience: ["Office buildings", "Retail & showrooms", "Medical & dental front offices", "Fitness & wellness facilities", "Property management companies"],
    faqs: [
      { q: "Do you provide supplies and equipment?", a: "Yes. Our teams arrive fully equipped with professional-grade equipment and supplies. If you prefer to supply specific products, we're happy to work with your standards." },
      { q: "Can you work around our business hours?", a: "Absolutely. Most commercial clients choose early-morning or after-hours service so your team never interrupts your day. We also offer weekend coverage." },
      { q: "How is pricing determined?", a: "Pricing depends on square footage, scope, frequency and access. Request a quote and we'll walk through the details with you — no obligation." },
    ],
    ctaTitle: "Your Facility Deserves a Cleaning Partner You Can Depend On",
    ctaBody: "Tell us about your space and we'll design a program that fits it.",
  },
  {
    slug: "office-corporate-cleaning",
    path: "/office-corporate-cleaning",
    name: "Office & Corporate Cleaning",
    navLabel: "Office & Corporate",
    group: "commercial",
    eyebrow: "Corporate office cleaning",
    title: "Offices That Feel as Good as They Look",
    lead: "Corporate cleaning programs for headquarters, coworking spaces and multi-floor offices — clean, quiet, consistent and completely reliable.",
    heroImage: img.corporateWorkspace,
    heroAlt: "Immaculate executive boardroom in a corporate office",
    images: [
      { src: img.realOffice, alt: "Office workspace being cleaned" },
      { src: img.realBreakroom, alt: "Office break room cleaned and restocked" },
    ],
    intro: [
      "We understand that a clean and welcoming environment is very important to boosting productivity — and to the way your company presents itself. From daily janitorial service to detailed periodic projects, our corporate teams keep workplaces fresh, functional and welcoming for your team and your guests.",
      "Corporate clients rely on us for discretion, reliability and communication. We coordinate with facilities managers, respect secure areas, and adapt to building protocols so service is seamless.",
    ],
    includes: [
      {
        area: "Daily & recurring service",
        items: [
          "Dust, wipe and disinfect all surfaces",
          "Clean all high-touch surfaces and shared equipment",
          "Vacuum, mop and machine-scrub floors",
          "Empty trash and recycling from every station",
          "Clean and sanitize kitchen and break-room areas",
        ],
      },
      {
        area: "Executive & meeting spaces",
        items: [
          "Boardroom and conference-room detailing",
          "Glass polishing and streak-free finishes",
          "Furniture refresh and touch-up",
          "Pre-event and post-event turnover cleaning",
        ],
      },
      {
        area: "Periodic projects",
        items: [
          "Carpet and upholstery care coordination",
          "High-window and blind dusting",
          "Floor stripping, waxing and buffing",
          "Post-event and move-in/move-out cleaning",
        ],
      },
    ],
    highlights: [
      { title: "Productivity by design", body: "A tidy, fresh environment supports focus, morale and client perception." },
      { title: "Discreet & secure", body: "Background-checked professionals who respect confidential spaces and protocols." },
      { title: "One partner, multiple floors", body: "Consistent service across every level, wing and satellite office." },
    ],
    audience: ["Corporate headquarters", "Coworking operators", "Law, finance & consulting firms", "Tech offices", "Multi-tenant office buildings"],
    faqs: [
      { q: "Can you service multiple office locations?", a: "Yes. We manage multi-site programs with consistent standards, coordinated scheduling and a single point of contact." },
      { q: "Do you clean shared equipment and phones?", a: "Yes — high-touch items like phones, keyboards, desk phones, printers and conference equipment are disinfected on every visit." },
      { q: "What if we need a one-time event clean?", a: "We offer one-time and pre/post-event cleaning for meetings, launches and gatherings. Request a quote with your date and headcount." },
    ],
    ctaTitle: "Give Your Team a Workspace They're Proud Of",
    ctaBody: "Corporate-grade cleaning, tailored to your floor plan and your culture.",
  },
  {
    slug: "medical-healthcare-cleaning",
    path: "/medical-healthcare-cleaning",
    name: "Medical & Healthcare Cleaning",
    navLabel: "Medical & Healthcare",
    group: "specialized",
    eyebrow: "Healthcare environments",
    title: "Care Starts with a Cleaner Environment",
    lead: "Disinfection-focused cleaning for medical offices, clinics, dental practices and healthcare facilities — performed with precision, discretion and respect for patient spaces.",
    heroImage: img.medicalFacility,
    heroAlt: "Bright, disinfected healthcare examination room",
    images: [
      { src: img.medicalFacility, alt: "Healthcare waiting room, freshly cleaned" },
      { src: img.realOffice, alt: "Clinical-adjacent workspace cleaning" },
    ],
    intro: [
      "Healthcare environments demand more than visible cleanliness. Happy Cleaning Service provides disinfection-focused cleaning for medical, dental and wellness facilities, with attention to high-touch clinical surfaces, patient waiting areas and support spaces.",
      "Our teams follow strict protocols, use appropriate products for the surfaces they treat, and work around your clinical schedule. We're happy to align our procedures with the specific requirements and compliance standards your facility already follows.",
    ],
    includes: [
      {
        area: "Clinical & exam spaces",
        items: [
          "Disinfection of exam tables, chairs and equipment exteriors",
          "Countertop and sink sanitizing",
          "Floor disinfection and mopping",
          "Touch-point focused cleaning: switches, handles, panels",
        ],
      },
      {
        area: "Patient-facing areas",
        items: [
          "Waiting room detailing and seating disinfection",
          "Restrooms sanitized and restocked coordination",
          "Reception desks, glass and entry points",
          "Break rooms and staff areas",
        ],
      },
      {
        area: "Program standards",
        items: [
          "Protocols aligned with your facility's requirements",
          "Color-coded and cross-contamination-aware practices",
          "Documented cleaning logs where requested",
          "Training on sensitive-area precautions",
        ],
      },
    ],
    highlights: [
      { title: "Disinfection discipline", body: "High-touch points treated first, every visit, without exception." },
      { title: "Protocol-driven", body: "We align with your facility's procedures and documentation needs." },
      { title: "Quiet, respectful service", body: "Cleaning scheduled around patient care, not in its way." },
    ],
    audience: ["Medical & dental offices", "Outpatient clinics", "Therapy & wellness practices", "Veterinary clinics", "Senior care common areas"],
    faqs: [
      { q: "What products do you use in clinical spaces?", a: "We use products appropriate for healthcare surfaces and can work with the specific products and concentrations your facility approves." },
      { q: "Can you clean between patients?", a: "Yes. Turnover cleaning between appointments can be scheduled for practices that need rapid, reliable turnaround." },
      { q: "Do you provide cleaning logs?", a: "Where your facility requires documentation, we maintain cleaning logs and checklists to support your compliance processes." },
    ],
    ctaTitle: "A Healthier Environment for Your Patients and Staff",
    ctaBody: "Talk to us about a disinfection-focused program for your facility.",
  },
  {
    slug: "post-construction-cleaning",
    path: "/post-construction-cleaning",
    name: "Post-Construction Cleaning",
    navLabel: "Post-Construction",
    group: "specialized",
    eyebrow: "Final-stage cleaning",
    title: "From Job Site to Move-In Ready",
    lead: "Detailed post-construction and renovation cleaning that removes dust, debris and residue — so new spaces are ready to be enjoyed, occupied or handed over.",
    heroImage: img.postConstruction,
    heroAlt: "Post-construction cleaning of a newly renovated home",
    images: [
      { src: img.postConstruction, alt: "Workers finishing a newly renovated interior" },
      { src: img.realDeepLiving, alt: "Deep-cleaned living space" },
    ],
    intro: [
      "Construction ends; the dust doesn't. Post-construction cleaning is the bridge between a finished build and a space that's truly ready. We handle fine dust removal, debris clearance, sticker and residue removal, and detailed cleaning of every surface — floors, fixtures, glass, cabinets and more.",
      "We work with homeowners, property managers, contractors and developers on projects of every scale: single-room renovations, full home remodels, office build-outs and commercial fit-outs.",
    ],
    includes: [
      {
        area: "Whole-space dust removal",
        items: [
          "Complete dust removal from all surfaces, including high and low",
          "Cleaning of vents, fixtures and ceiling fans",
          "Window tracks, sills and glass detailing",
          "Cabinet interiors and exteriors, including drawers",
        ],
      },
      {
        area: "Residue & finish care",
        items: [
          "Removal of adhesive, paint and caulk residue",
          "Sticker and label removal from glass and fixtures",
          "Floor cleaning appropriate to the surface type",
          "Bathroom and kitchen detailed sanitizing",
        ],
      },
      {
        area: "Handover ready",
        items: [
          "Final-touch detail for inspections and photography",
          "Debris and packaging removal coordination",
          "Punch-list walkthroughs with your contractor",
          "Scheduled final cleans before move-in or opening",
        ],
      },
    ],
    highlights: [
      { title: "Fine-dust specialists", body: "Construction dust travels everywhere. We track it down — including places others skip." },
      { title: "Contractor-friendly", body: "We coordinate directly with GCs and property managers to hit handover dates." },
      { title: "Photo-ready results", body: "Detailed finishes that hold up to inspections, listings and launch day." },
    ],
    audience: ["Home renovations & remodels", "Office build-outs", "Commercial fit-outs", "New construction handovers", "Short-term rental turnovers after work"],
    faqs: [
      { q: "How many stages does post-construction cleaning involve?", a: "Most projects involve a rough clean (debris and heavy dust), then a final detail clean. Larger projects may use a three-stage process. We'll recommend the right approach after reviewing the space." },
      { q: "Do you handle debris removal?", a: "We remove cleaning-generated debris and packaging. Larger construction debris disposal is typically handled by the contractor — we can coordinate where needed." },
      { q: "Can you clean around new flooring and surfaces?", a: "Yes. We select products and methods appropriate to the surfaces present, including wood, stone, tile and new fixtures." },
    ],
    ctaTitle: "Make the Finish Line Feel Like the Starting Line",
    ctaBody: "Send us your project details and timeline — we'll take it from there.",
  },
  {
    slug: "government-institutional-cleaning",
    path: "/government-institutional-cleaning",
    name: "Government & Institutional Cleaning",
    navLabel: "Government & Institutional",
    group: "specialized",
    eyebrow: "Public & institutional spaces",
    title: "Trusted Care for Public-Facing Institutions",
    lead: "Dependable cleaning for government offices, civic buildings, schools, libraries and community institutions — professional service that respects the public trust.",
    heroImage: img.civicBuilding,
    heroAlt: "Polished civic building interior",
    images: [
      { src: img.civicBuilding, alt: "Institutional hall interior" },
      { src: img.realOffice, alt: "Institutional workspace cleaning" },
    ],
    intro: [
      "Institutional spaces serve the public every day, and they deserve cleaning partners who understand that responsibility. Happy Cleaning Service supports government offices, civic facilities, schools and community organizations with reliable, professional and discreet service.",
      "We bring the same documented checklists, trained crews and quality standards we apply to corporate environments — adapted to the security, scheduling and accessibility requirements of institutional settings.",
    ],
    includes: [
      {
        area: "Public areas",
        items: [
          "Lobbies, counters and waiting areas detailed daily",
          "Glass entry points and touch surfaces disinfected",
          "Restrooms sanitized and restocked coordination",
          "Corridors, stairwells and elevators maintained",
        ],
      },
      {
        area: "Work & meeting spaces",
        items: [
          "Offices and workstations cleaned to standard",
          "Council chambers and conference rooms prepared",
          "Archival-sensitive dusting practices on request",
          "Break rooms and shared facilities maintained",
        ],
      },
      {
        area: "Institutional standards",
        items: [
          "Background-checked personnel",
          "Security and access protocol compliance",
          "Service logs and documentation available",
          "Bilingual crew communication available", // EDITABLE: confirm languages
        ],
      },
    ],
    highlights: [
      { title: "Public-trust mindset", body: "We understand institutions are seen — and held to a higher standard." },
      { title: "Security-aware", body: "Crews trained to follow site access, badge and safety protocols." },
      { title: "Budget-friendly programs", body: "Scoped plans that fit institutional budgets and procurement processes." },
    ],
    audience: ["City & county offices", "Civic centers & libraries", "Public schools & universities", "Community centers", "Nonprofit institutions"],
    faqs: [
      { q: "Can your teams follow site security requirements?", a: "Yes. Our crews are background-checked and trained to follow site-specific access, identification and safety protocols." },
      { q: "Do you support procurement paperwork?", a: "We provide the documentation needed for institutional purchasing processes, including scopes of work and service agreements." },
      { q: "Can you handle large public events?", a: "Yes — pre- and post-event cleaning for chambers, halls and community spaces can be scheduled alongside your recurring service." },
    ],
    ctaTitle: "Service Your Community Can Count On",
    ctaBody: "Let's discuss a cleaning program that meets your institution's standards.",
  },
  {
    slug: "residential-cleaning",
    path: "/residential-cleaning",
    name: "Residential Cleaning",
    navLabel: "Residential",
    group: "residential",
    eyebrow: "Homes & apartments",
    title: "A Cleaner Home, A Lighter Mind",
    lead: "Recurring and one-time residential cleaning for homes, condos and apartments across Los Angeles — the same care we give businesses, delivered to your front door.",
    heroImage: img.residentialLiving,
    heroAlt: "Sunlit Los Angeles living room after professional cleaning",
    images: [
      { src: img.realLivingSpace, alt: "Living space cleaned by Happy Cleaning Service" },
      { src: img.realBedroomLiving, alt: "Bedroom and living area after a professional clean" },
    ],
    intro: [
      "Your home should feel like your sanctuary. Our residential service covers kitchens, bedrooms, living areas and bathrooms with the same checklist discipline we apply to commercial clients — because a clean home affects how you live in it.",
      "Whether you need weekly, biweekly or monthly service, or a one-time refresh before guests arrive, we show up on schedule, respect your space and leave it genuinely clean.",
    ],
    includes: [
      {
        area: "Kitchen",
        items: [
          "Sanitize sinks and countertops",
          "Empty trash bins",
          "Clean interior & exterior microwave",
          "Clean exterior of all appliances",
          "Vacuum & mop floors",
        ],
      },
      {
        area: "Bedrooms & living areas",
        items: [
          "Dust all accessible surfaces",
          "Clean all high-touch surfaces",
          "Vacuum & mop floors",
          "Tidy and straighten on request",
        ],
      },
      {
        area: "Bathrooms",
        items: [
          "Wipe & sanitize countertops",
          "Clean & sanitize showers, tubs and sinks",
          "Clean mirrors",
          "Vacuum & mop, empty trash",
        ],
      },
    ],
    highlights: [
      { title: "Your home, respected", body: "Background-checked professionals who treat your home with care." },
      { title: "Flexible frequency", body: "Weekly, biweekly, monthly or one-time — your schedule, your choice." },
      { title: "Consistent quality", body: "The same thorough checklist on every single visit." },
    ],
    audience: ["Houses & townhomes", "Condos & apartments", "Busy families", "Professionals & remote workers", "Seniors who need a hand"],
    faqs: [
      { q: "Do I need to be home during cleaning?", a: "No. Many clients provide entry instructions and let us work on schedule. We're happy to coordinate lockboxes, codes or key arrangements." },
      { q: "Do you bring supplies?", a: "Yes, our teams bring equipment and supplies. If you prefer specific products for your home, let us know and we'll use yours." },
      { q: "What if I need something extra done?", a: "Just ask — add-ons like inside oven cleaning, fridge cleaning, laundry or window washing can be added to any visit." },
    ],
    ctaTitle: "Reclaim Your Weekends",
    ctaBody: "Let us handle the cleaning while you enjoy your home.",
  },
  {
    slug: "deep-cleaning",
    path: "/deep-cleaning",
    name: "Deep Cleaning",
    navLabel: "Deep Cleaning",
    group: "residential",
    eyebrow: "Top-to-bottom detail",
    title: "The Clean Your Home Gets When It Really Matters",
    lead: "An intensive, top-to-bottom clean that reaches the surfaces regular cleaning doesn't — ideal for first-time clients, seasonal resets and special occasions.",
    heroImage: img.deepCleanKitchen,
    heroAlt: "Spotless kitchen after a deep cleaning service",
    images: [
      { src: img.realDeepKitchen, alt: "Deep-cleaned kitchen with spotless appliances" },
      { src: img.realDeepBath, alt: "Bathroom sanitized during a deep clean" },
    ],
    intro: [
      "Deep cleaning involves a thorough cleaning of your entire home. We recommend it if you're a first-time client, if your home hasn't been cleaned in more than two months, or before any big gathering — it resets everything, from baseboards to appliance interiors.",
      "It takes more time than a standard clean, and that's the point. Deep cleaning is where the forgotten layers come off: inside the oven, behind fixtures, along baseboards and window sills.",
    ],
    includes: [
      {
        area: "Kitchen — deep",
        items: [
          "Clean interior & exterior of oven, microwave, refrigerator and stove",
          "Clean interior and exterior of kitchen cabinets",
          "Clean all countertops and sink",
          "Wet-wipe all baseboards, windowsills and spot-clean walls",
          "Empty trash bins",
        ],
      },
      {
        area: "Bedroom & living areas — deep",
        items: [
          "Spot-clean walls and baseboards",
          "Dust and wipe ceiling fans and light fixtures",
          "Move light furniture to clean beneath and behind",
          "Vacuum and mop floors, including edges",
        ],
      },
      {
        area: "Bathroom — deep",
        items: [
          "Clean and sanitize baseboards and walls",
          "Dust all high-touch surfaces",
          "Deep scrub showers, tubs, tile and grout",
          "Clean mirrors, countertops, empty trash",
        ],
      },
    ],
    highlights: [
      { title: "A full reset", body: "The closest thing to a move-out clean, without moving out." },
      { title: "Ideal first visit", body: "Start any recurring service with a deep clean as the perfect baseline." },
      { title: "Extra add-ons", body: "Inside-window, garage, patio and more available on request." },
    ],
    audience: ["First-time clients", "Seasonal resets", "Before & after events", "New residents", "Homes that need a rescue clean"],
    faqs: [
      { q: "How long does a deep clean take?", a: "It depends on home size and condition — most homes take several hours, sometimes with a second visit for very thorough results. We'll give you an honest estimate." },
      { q: "Is deep cleaning a good first appointment?", a: "Yes — many clients book a deep clean first so every following regular visit starts from a spotless baseline." },
      { q: "Do you clean inside appliances?", a: "Ovens, microwaves and fridges are included in our deep kitchen service. Other appliance details can be added." },
    ],
    ctaTitle: "Give Your Home the Full Reset",
    ctaBody: "Book a deep clean and feel the difference detail makes.",
  },
  {
    slug: "airbnb-vacation-rental-cleaning",
    path: "/airbnb-vacation-rental-cleaning",
    name: "Airbnb & Vacation Rental Cleaning",
    navLabel: "Airbnb & Rentals",
    group: "residential",
    eyebrow: "Turnover cleaning",
    title: "Five-Star Turnovers, Every Single Time",
    lead: "Fast, reliable turnover cleaning for Airbnb, VRBO and vacation rentals — guest-ready rooms, fresh linens and staging exactly to your standard.",
    heroImage: img.airbnbRental,
    heroAlt: "Styled boutique vacation rental bedroom ready for guests",
    images: [
      { src: img.realAirbnbLiving, alt: "Vacation rental living area prepared for guests" },
      { src: img.realAirbnbBedroom, alt: "Vacation rental bedroom with fresh linens" },
    ],
    intro: [
      "For short-term rental hosts, cleaning isn't a chore — it's the business. Reviews, bookings and your reputation depend on the state of your property between guests. We provide turnover cleaning that readies every room, restocks essentials and stages your space exactly as you specify.",
      "We work with hosts of single properties to small portfolios, coordinating around check-in and check-out windows so your calendar never slips.",
    ],
    includes: [
      {
        area: "Kitchen — turnover",
        items: [
          "Sanitize sinks and countertops",
          "Empty trash bins; wash, dry and put dishes away",
          "Clean interior & exterior microwave and fridge",
          "Clean exterior of all appliances",
          "Vacuum & mop floors; re-fill and re-stock kitchen essentials",
        ],
      },
      {
        area: "Bedroom & living areas — turnover",
        items: [
          "Dust and sanitize all accessible surfaces",
          "Clean all high-touch surfaces",
          "Change all linens with clean ones",
          "Stage the property as per your reference",
          "Vacuum, mop and empty trash",
        ],
      },
      {
        area: "Bathroom — turnover",
        items: [
          "Wipe and sanitize countertops",
          "Clean and sanitize showers, tubs and sinks",
          "Clean mirrors; replace towels with fresh ones",
          "Re-fill bathroom essentials; vacuum, mop and empty trash",
        ],
      },
    ],
    highlights: [
      { title: "Calendar-aware scheduling", body: "Turnovers timed to your check-in and check-out windows." },
      { title: "Staging to your reference", body: "We follow your photos and checklist so every listing matches its photos." },
      { title: "Damage spotting", body: "Fresh eyes every visit — we flag issues before your guests do." },
    ],
    audience: ["Airbnb & VRBO hosts", "Boutique property managers", "Vacation rental portfolios", "Corporate housing", "Mid-term rental operators"],
    faqs: [
      { q: "Can you handle same-day turnovers?", a: "In most cases, yes — tell us your check-in/check-out pattern and we'll build your schedule around it. Same-day requests are subject to crew availability." },
      { q: "Do you restock supplies?", a: "Yes. We re-fill and re-stock kitchen and bathroom essentials. If you'd like us to purchase and inventory supplies too, ask about our host supply service." },
      { q: "Will you photograph the clean for me?", a: "We can share confirmation photos of the finished turnover on request, so you can verify readiness remotely." },
    ],
    ctaTitle: "Protect Your Reviews. We'll Handle the Turnover.",
    ctaBody: "Partner with a cleaning team that understands hosting.",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const servicesByGroup = (group: Service["group"]) => services.filter((s) => s.group === group);