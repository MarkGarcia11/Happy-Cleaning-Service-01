# Happy Cleaning Service — Website

Complete redesign of the **Happy Cleaning Service** website (happydeepcleaning.com) — a premium,
multi-page marketing site for the company's expansion into commercial, corporate, healthcare,
institutional, post-construction and residential cleaning across Greater Los Angeles.

## Stack

- **React 19 + TypeScript** on **Vite 7** (SPA, deploys to any static host)
- **Tailwind CSS v4** design tokens derived from the brand's existing palette
  (warm orange `#F47C36`, burnt orange `#C25617`, slate `#455A64`)
- **Framer Motion** for scroll reveals, parallax, word-by-word headlines and page interactions
  (all animations respect `prefers-reduced-motion`)
- **Lucide** icons
- **Self-hosted variable fonts** (SIL Open Font License): Plus Jakarta Sans, Inter, Fraunces

## Running locally

```bash
npm install
npm run dev      # development server
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In Vercel: **New Project → Import** the repository.
3. Vercel auto-detects Vite. `vercel.json` already configures the build (`npm run build`,
   output `dist`) and SPA rewrites so every route (`/commercial-cleaning`, `/about`, …)
   resolves correctly. No environment variables are required.

After the first deploy, edit `public/sitemap.xml` and `public/robots.txt` to replace the
placeholder domain with your real Vercel URL.

## Forms — what is connected and what is not

The quote and inquiry forms perform **real** validation and deliver requests in one of two ways:

1. **Default (no configuration):** submitting opens the visitor's email client with the full
   request pre-filled and addressed to `Happydeepcleaning@gmail.com`. Nothing is faked —
   the visitor explicitly sends the email.
2. **Optional backend:** set `VITE_FORM_ENDPOINT` (see `.env.example`) to a Formspree /
   FormSubmit / serverless-function URL. The form will then `POST` the data as JSON and show
   a true success state.

**To connect a real backend:** create `.env` from `.env.example`, set `VITE_FORM_ENDPOINT`,
redeploy. Until then, document this in any sales material — no fake "submissions" occur.

## Assets & photography

**All images are local project files** — nothing is loaded from sandboxes, temporary URLs or
third-party CDNs at runtime:

- `src/assets/images/real/` — **actual project photography** taken from the company's existing
  website (happydeepcleaning.com), used in the gallery under "Actual Project Work" and on
  residential/airbnb/office pages.
- `src/assets/images/{hero,commercial,corporate,medical,construction,government,residential,backgrounds}/`
  — premium **illustrative** photography bundled with the project (labeled as such in the gallery).

Vite bundles all of these into the production build (inlined into `dist/index.html` by the
single-file build plugin), so the deployed site can never reference a missing asset.

The existing site uses the GoDaddy default logo mark; the logo in this project
(`src/components/Logo.tsx`) is an original mark built in the brand's verified orange palette.
Replace it with the official logo file when one is provided.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/commercial-cleaning` | Commercial Cleaning |
| `/office-corporate-cleaning` | Office & Corporate Cleaning |
| `/medical-healthcare-cleaning` | Medical & Healthcare Cleaning |
| `/post-construction-cleaning` | Post-Construction Cleaning |
| `/government-institutional-cleaning` | Government & Institutional Cleaning |
| `/residential-cleaning` | Residential Cleaning |
| `/deep-cleaning` | Deep Cleaning |
| `/airbnb-vacation-rental-cleaning` | Airbnb & Vacation Rental Cleaning |
| `/about` | About Us |
| `/service-areas` | Service Areas |
| `/contact` | Contact Us |
| `/request-a-quote` | Request a Quote (commercial quote form) |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |

## Content accuracy

Verified information only: contact details were taken from the existing website. No invented
certifications, statistics, credentials or testimonials. The homepage "Our promise" section
stands in for testimonials until verified client reviews are approved for publication.
Items marked `EDITABLE` in the source (`src/data/site.ts`) should be confirmed by the client
(e.g. operating hours, street address, social profiles, crew languages).

## Project structure

```
src/
  assets/images/      # all local photography (real + illustrative)
  components/         # Navbar, Footer, Layout, Gallery, FAQ, forms, UI kit, animations
  data/               # site info, service content, image registry
  hooks/              # usePageMeta (SEO)
  pages/              # one module per page + service template
public/               # robots.txt, sitemap.xml
vercel.json           # Vercel build + SPA rewrite configuration
.env.example          # optional environment variables
```