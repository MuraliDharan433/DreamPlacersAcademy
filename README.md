# Dream Placers Academy — IT Training & Placement Institute

Phase 1 rebuild of dreamplacersacademy.com. Static content only: no backend, no
database, no authentication. All copy, contact details and courses are carried
over from the existing site; the design system is this project's own.

## Stack

| Concern         | Choice                                   |
| --------------- | ---------------------------------------- |
| Framework       | Next.js 15 (App Router, React 19)        |
| Language        | TypeScript (strict)                      |
| Styling         | Tailwind CSS v4 (CSS-first `@theme`)     |
| Micro-animation | Framer Motion                            |
| Scroll motion   | GSAP + ScrollTrigger                     |
| Smooth scroll   | Lenis                                    |
| Icons           | Lucide React                             |
| Fonts           | `next/font` — Sora (display), Inter (UI) |

## Commands

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run typecheck
```

> Do not run `npm run build` while `npm run dev` is running — they share `.next`
> and the dev server will start throwing `MODULE_NOT_FOUND`. Stop dev first.

## Pages

`/` · `/about` · `/courses` · `/courses/[slug]` (6 courses) · `/faq` ·
`/contact` · `/privacy` · `/terms`, plus `sitemap.xml`, `robots.txt` and a 404.
Every route is prerendered as static HTML.

## Structure

```
app/          Routes, metadata, sitemap.ts, robots.ts
components/
  ui/         Primitives — Button, Section, Container, Reveal, TextReveal…
  cards/      CourseCard, FeatureCard
  sections/   Composed sections (Hero, AboutIntro, LearningJourney, Pillars…)
  layout/     Navbar, MobileMenu, Footer, WhatsAppButton
  forms/      ContactForm and field primitives
  providers/  SmoothScrollProvider (Lenis ↔ GSAP ticker)
hooks/        useGsap, useLenis, useMediaQuery, useReducedMotion…
lib/          api.ts (data access), seo.ts, motion.ts, utils.ts, validation.ts
data/         Typed static content — the only place copy lives
types/        Shared domain types
styles/       globals.css — theme tokens and base layer
public/assets/Images/   Site imagery (see below)
```

## Replace the placeholder images

`public/assets/Images` currently holds generated placeholder art at **exactly the
filenames the old site used**. Copy your real `assets/Images` folder over it and
every image resolves — no code changes:

```
public/assets/Images/Logo Image.png
public/assets/Images/Cricle Logo Image.png
public/assets/Images/Persons Image.webp
public/assets/Images/Frontend Developer.webp
public/assets/Images/Backend Developer.webp
public/assets/Images/Fullstack Developer.webp
public/assets/Images/Test Engineer.webp
public/assets/Images/DevOps engineer.webp
public/assets/Images/Data Anal.webp
public/assets/Images/background/Hero Page Background.webp
public/assets/Images/background/About Page Bg.webp
```

## SEO

### What is built in

- **Structured data** — `EducationalOrganization` + `LocalBusiness` dual type
  with address, phone, opening hours, `hasMap`, `priceRange`, `knowsAbout` and
  an `areaServed` list covering Tamil Nadu and eight cities. Plus `Course`
  schema per course (mode, ISO-8601 workload, image, provider linked by `@id`),
  `FAQPage` on `/faq`, and `BreadcrumbList` on inner pages.
- **Metadata** — unique title and description per page, canonical URLs,
  `en-IN` locale, `max-image-preview:large` for Google, geo meta tags.
- **Open Graph** — a generated 1200×630 card at `app/opengraph-image.tsx`,
  wired into every page through `createMetadata`.
- **Crawlability** — `sitemap.xml` (course pages weighted 0.8), `robots.txt`,
  `manifest.webmanifest`, one `<h1>` per page, alt text on every image.
- **Local content** — the "Where We Are" section names the campus locality,
  surrounding areas and the Tamil Nadu cities served. This is written for
  students first; the local relevance is a by-product, not keyword stuffing.
- **Core Web Vitals** — every route is static HTML, ~102 kB shared JS,
  transform/opacity-only animation, `next/image` with explicit `sizes`.

### What code cannot do

Ranking in the Tamil Nadu map pack and local results is decided mostly
**off-page**. In rough order of impact:

1. **Google Business Profile** — claim and fully complete it. Exact same name,
   address and phone as this site. Add photos, courses, hours, and post
   updates. This single asset outweighs everything on this page for
   "IT training institute near me" queries.
2. **Reviews** — volume, recency and replies. Ask every placed student.
3. **NAP consistency** — identical name/address/phone on JustDial, Sulekha,
   UrbanPro, Yellow Pages and local directories. Inconsistencies actively hurt.
4. **Backlinks** — college placement pages, local news, partner companies.
5. **Content depth** — a blog answering real student questions ("Full stack
   developer salary in Chennai", "Is DevOps good for freshers") earns the
   informational queries that feed course enquiries.

Then: verify the domain in Google Search Console, submit `sitemap.xml`, and
test with the Rich Results Test.

### Do not

Do not add `aggregateRating` or `Review` schema until you have genuine reviews
on the site — fake review markup is a manual-action penalty, not a shortcut.
Likewise, do not list branch locations you do not actually operate.

## Content

All copy lives in `data/`. Institute name, phone, WhatsApp number, email,
address, Google Maps link and social URLs are in `data/site.ts` — that one file
drives the header, footer, contact page and structured data.

The enquiry form posts to your existing Formspree endpoint
(`https://formspree.io/f/mjkazqlj`) using the same field names as before
(`name`, `mobile`, `course`), so submissions keep landing in the same inbox.

## Before launch

- **Social links** — Instagram and Facebook are `#` placeholders in
  `data/site.ts`, carried over from the old site.
- **Pincode** — deliberately left out of the address rather than guessed. Add it
  to `data/site.ts` once confirmed.
- **Privacy and Terms** — drafts. They avoid invented retention periods and
  refund percentages, and point at your enrolment agreement for the binding
  terms. Have them reviewed.
- **FAQ answers** — drafted, and deliberately free of placement percentages or
  guarantees. Add real figures only where you can back them.
- **Course curricula, durations and levels** — drafted for the detail pages.
  Check them against what you actually teach.

## Not built (deliberately)

Testimonials, placement statistics, student projects and a photo gallery were
part of the original brief but are **not** in this build, because there is no
real data for them. Publishing invented student names, employers or salary
figures for a real institute is a liability, not a design detail. Send real
content and each section can be added — the card and section patterns are
already in place.

## Swapping static data for the REST API (Phase 2)

Nothing outside `lib/api.ts` imports from `data/`. Every reader calls an async
function such as `getCourses()`, so migration is a change of function bodies:

```ts
export async function getCourses(): Promise<Course[]> {
  const res = await fetch(`${process.env.API_URL}/courses`, {
    next: { revalidate: 300 },
  });
  return res.json();
}
```

Pages and components are untouched by that change — they already `await` these
functions inside server components.

Two other seams are isolated the same way:

- `components/forms/ContactForm.tsx` → `submitEnquiry()` is the only place a
  transport lives. Point it at `POST /api/enquiries` and the markup, validation
  and success state all stay.
- `lib/validation.ts` is pure and framework-free, so the same validator can run
  against the API payload server-side.
- `components/sections/MapEmbed.tsx` embeds Google Maps via the no-API-key
  `output=embed` endpoint. Swap the `src` for the Maps Embed API
  (`maps/embed/v1/place`) if a Maps API key is ever provisioned.

Icons are stored by *name* (`IconName` → `lib/icons.ts`), not as components, so
content records survive a JSON round-trip from MongoDB.

## Performance & accessibility

- Server Components by default; `"use client"` only where interaction, motion or
  browser APIs require it.
- Animations are transform/opacity only. Lenis is driven from the GSAP ticker so
  smooth scrolling and ScrollTrigger share one frame loop.
- `prefers-reduced-motion` disables Lenis, skips every GSAP context, and forces
  reveal targets visible — nothing hides behind an animation that never runs.
- `next/image` throughout with explicit `sizes` and lazy loading below the fold.
- Skip link, focus-visible rings, Escape handling and scroll locking in the
  mobile menu.
- JSON-LD for the organisation (with course catalogue), each course, the FAQ
  page, and breadcrumbs — mirroring the structured data from the old site so the
  existing search listing carries over.
