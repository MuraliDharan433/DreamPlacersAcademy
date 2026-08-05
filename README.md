# Nexora Tech Academy — IT Training & Placement Institute

Phase 1 of a premium marketing site for an IT training and placement institute.
Static content only: no backend, no database, no authentication.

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

## Structure

```
app/          Routes, metadata, sitemap.ts, robots.ts
components/
  ui/         Primitives — Button, Section, Container, Reveal, Counter…
  cards/      Course, Project, Trainer, Feature cards
  sections/   Composed page sections (Hero, PlacementStats, FaqSection…)
  layout/     Navbar, MobileMenu, Footer, WhatsAppButton
  forms/      ContactForm and field primitives
  gallery/    Masonry grid and lightbox
  providers/  SmoothScrollProvider (Lenis ↔ GSAP ticker)
hooks/        useGsap, useLenis, useMediaQuery, useReducedMotion…
lib/          api.ts (data access), seo.ts, motion.ts, utils.ts, validation.ts
data/         Typed static content — the only place copy lives
types/        Shared domain types
styles/       globals.css — theme tokens and base layer
public/       Generated SVG placeholder imagery
```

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

Two other seams are deliberately isolated:

- `components/forms/ContactForm.tsx` → `submitEnquiry()` is the only place a
  transport belongs. Replace its body with `POST /api/enquiries`; the markup,
  validation and success state all stay.
- `lib/validation.ts` is pure and framework-free, so the same validator can run
  against the API payload server-side.
- `components/sections/MapPlaceholder.tsx` is a single-file swap for a real
  embedded map, which keeps a third-party script off the page until then.

Icons are stored by *name* (`IconName` → `lib/icons.ts`), not as components, so
content records survive a JSON round-trip.

## Performance & accessibility notes

- Server Components by default; `"use client"` appears only where interaction,
  motion or browser APIs require it.
- Every route prerenders statically, including the six course detail pages via
  `generateStaticParams`.
- Animations are transform/opacity only. Lenis is driven from the GSAP ticker so
  smooth scrolling and ScrollTrigger share one frame loop.
- `prefers-reduced-motion` disables Lenis, skips all GSAP contexts, and forces
  reveal targets visible — nothing is hidden behind an animation that never runs.
- Images use `next/image` with explicit `sizes` and lazy loading below the fold.
- Keyboard support throughout: skip link, focus-visible rings, Escape/arrow keys
  in the lightbox and mobile menu, scroll locking while overlays are open.
- JSON-LD for the organisation, each course, and the FAQ page.

## Content

All copy lives in `data/`. The institute name, contact details, address and
social links are in `data/site.ts` — change that one file to rebrand.

Imagery in `public/images` is generated SVG placeholder art. Replace it with real
photography before launch; the data files reference paths, so no code changes.
