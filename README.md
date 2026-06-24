# Internet Services Pro — Modern ISP / Telecom Website

A complete redesign of `ispquickroute.shop` (ISPPlansUSA) into a premium, high‑converting,
fully responsive ISP/Telecom marketing site. Built with **Next.js 15 (App Router) + TypeScript +
Tailwind CSS + Framer Motion**. All original business content (services, pricing, FAQs, legal
disclaimer) is preserved and professionally rewritten — the design is built from scratch.

---

## 1. Quick start

```bash
npm install        # install dependencies
npm run dev        # dev server  → http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
```

> Requires Node.js 18.18+ (built and tested on Node 22).

Copy `.env.example` → `.env.local` and fill in values before deploying (all optional for local dev).

---

## 2. Audit of the original site (what we started from)

| Area | Original (ispquickroute.shop) | Redesign |
|------|-------------------------------|----------|
| Brand | "ISPPlansUSA", plain wordmark | "Internet Services Pro", logo‑derived gradient identity |
| Hero | Static text, single CTA | Animated network canvas, counters, glass card, availability checker |
| Services | 3 prices, thin copy | 3 rich service cards w/ features, hover lift |
| Packages | None (only "starting at") | 3 comparison tiers, real speeds, monthly/annual toggle |
| Trust | None | Stats, partner marquee, testimonials, trust badges |
| Tools | None | Speed‑test widget, ZIP availability checker, coverage map |
| FAQ | 10 Q&A (some mismatched) | 10 Q&A, grammar fixed, animated accordion |
| Disclaimer | Present | Preserved verbatim (legally important) in footer |
| Tech | Static template | Next.js, code‑split, SEO, a11y, animations |

Phone numbers, the "marketing partner / not affiliated" disclaimer, and all service
meanings are carried over intact.

---

## 3. Sitemap

```
/                         Single-page experience with anchored sections:
  #home        → Hero (availability checker, stats)
  (partners)   → Provider trust marquee
  #about       → About the company
  #services    → Internet / TV / Phone service cards
  #packages    → Internet package comparison + billing toggle
  #why-us      → Why Choose Us (6 features)
  #coverage    → Speed-test widget + coverage map + service areas
  #testimonials→ Customer success stories (Swiper carousel)
  #faq         → FAQ accordion
  (cta)        → Conversion banner
  #contact     → Contact form + support details

/api/availability   POST  ZIP → available plans (Node runtime)
/api/contact        POST  Lead capture w/ server validation (Node runtime)
/sitemap.xml        Auto-generated
/robots.txt         Auto-generated
```

The single‑page layout is the highest‑converting pattern for ISP lead‑gen. The structure is
component‑based, so promoting any section to its own route (e.g. `/packages`, `/blog`) is trivial.

---

## 4. Folder structure

```
src/
├── app/
│   ├── layout.tsx            Root layout: fonts, metadata, JSON-LD, navbar/footer, providers
│   ├── page.tsx              Homepage — composes all sections
│   ├── globals.css           Tailwind layers, design tokens, utilities
│   ├── sitemap.ts            SEO sitemap
│   ├── robots.ts             SEO robots
│   └── api/
│       ├── availability/route.ts   ZIP availability endpoint
│       └── contact/route.ts        Lead-capture endpoint
├── components/
│   ├── layout/               Navbar, Footer
│   ├── ui/                   Reusable primitives:
│   │   ├── Button, Logo, Icon, SectionHeading
│   │   ├── Reveal (scroll reveal + stagger groups)
│   │   ├── Counter (animated stats)
│   │   ├── NetworkBackground (canvas particle network)
│   │   ├── ScrollProgress (top bar + back-to-top)
│   │   └── AOSInit (AOS library init)
│   └── widgets/              AvailabilityChecker, SpeedTest
├── sections/                 One file per page section (Hero, About, Services, …)
└── lib/
    └── content.ts            Single source of truth for ALL copy/data
```

**Principle:** content (`lib/content.ts`) is fully separated from presentation, so copy/pricing
edits never touch component code.

---

## 5. Component hierarchy

```
RootLayout
├── AOSInit · ScrollProgress · Navbar
├── HomePage
│   ├── Hero ── NetworkBackground, Counter, FloatingChip, AvailabilityChecker
│   ├── Partners (marquee)
│   ├── About ── Reveal, next/image
│   ├── Services ── RevealGroup/RevealItem, Icon (card lift)
│   ├── Packages ── billing toggle, plan cards
│   ├── WhyUs ── feature grid (dark)
│   ├── Coverage ── SpeedTest, animated coverage map
│   ├── Testimonials ── Swiper carousel
│   ├── FAQ ── animated accordion
│   ├── CTA banner
│   └── Contact ── validated form → /api/contact
└── Footer (disclaimer, links, contact)
```

Shared building blocks (`Button`, `Icon`, `Reveal`, `SectionHeading`) are used everywhere for consistency.

---

## 6. Design system (derived from the logo)

The logo is a rocket with a **blue → cyan → green** gradient and a navy wordmark. That maps to:

| Token | Use | Hex |
|-------|-----|-----|
| `brand` (blue) | Primary — trust, telecom | `#1761d9` |
| `cyan` | Accent — speed, fiber | `#06b6d4` |
| `leaf` (green) | Secondary — growth, "Pro" | `#2eb84e` |
| `ink` (navy) | Text & dark sections | `#0a1628` |

- Signature gradient `bg-brand-gradient` (blue→cyan→green) on CTAs, headings, the logo and accents.
- Fonts: **Sora** (display/headings) + **Inter** (body), via `next/font` (self‑hosted, zero layout shift).
- Reusable utility classes in `globals.css`: `.glass`, `.card` / `.card-hover`, `.eyebrow`, `.text-gradient`, `.section`.
- Full 50–950 color scales defined in `tailwind.config.ts`.

---

## 7. Animations

| Type | Implementation |
|------|----------------|
| Scroll reveal / fade‑in | `Reveal`, `RevealGroup`/`RevealItem` (Framer Motion `whileInView`) + AOS attributes available |
| Counter / animated stats | `Counter` (rAF easeOutExpo, fires on in‑view) |
| Hover & card lift | Framer `whileHover` + Tailwind transitions |
| Button micro‑interactions | gradient position shift, arrow nudge, glow shadow |
| Network/particle background | `NetworkBackground` canvas (drifting nodes + proximity lines) |
| Floating elements | `animate-float` / `float-slow` keyframes + Framer loops |
| Gradient animation | `animate-gradient-x` on hero headline & buttons |
| Progress indicators | `ScrollProgress` top bar + speed‑test gauge arc |
| Carousel | Swiper (autoplay, pagination, responsive breakpoints) |
| Accordion / toggles | Framer `AnimatePresence` height transitions |

All motion respects `prefers-reduced-motion` (canvas renders one static frame, transitions collapse).

---

## 8. Responsiveness

Mobile‑first, fluid through every breakpoint:

- **Mobile** — single column, hamburger menu w/ animated drawer, stacked cards.
- **Tablet** (`md`) — 2‑up grids, 2 testimonials per view.
- **Laptop/Desktop** (`lg`) — full multi‑column layouts, 3‑up grids, floating chips appear.
- **Ultra‑wide** — container capped at a comfortable max width; backgrounds extend full‑bleed.

---

## 9. Performance, SEO & accessibility

- **SSR/SSG** — homepage is statically prerendered; APIs are dynamic Node handlers.
- **Code splitting** — interactive widgets are client components; static sections ship no JS.
- **Images** — `next/image` (AVIF/WebP, lazy loading, responsive `sizes`); remote hosts allow‑listed.
- **Fonts** — `next/font` with `display: swap`, no external requests.
- **SEO** — full metadata, Open Graph/Twitter, canonical, `sitemap.xml`, `robots.txt`, Organization JSON‑LD.
- **A11y** — semantic landmarks, skip link, `aria-*` on menu/accordion/switch, focus‑visible rings, color contrast, reduced‑motion.

Production build: homepage ≈ **198 kB** First Load JS, all routes compile with **zero type/lint errors**.

---

## 10. Tech stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript
- **Backend:** Next.js Route Handlers on the **Node.js runtime** (`/api/availability`, `/api/contact`) — covers the Node/Express role without a separate server. To use a standalone Express service instead, point the `fetch` calls in the widgets at its URL via an env var.
- **Styling:** Tailwind CSS (custom design system)
- **Animation:** Framer Motion · AOS · custom canvas · CSS keyframes
- **UI libs:** React Icons · Swiper.js

---

## 11. Deployment

### Vercel (recommended)
1. Push the repo to GitHub/GitLab.
2. Import the project in Vercel — it auto‑detects Next.js.
3. Add env vars from `.env.example` in **Project → Settings → Environment Variables**.
4. Deploy. Vercel handles build, image optimization and the Node API routes automatically.

### Any Node host (Render, Railway, VPS, Docker)
```bash
npm install
npm run build
npm run start      # serves on $PORT (default 3000)
```
Put it behind a reverse proxy (Nginx) for TLS, or containerize with a standard Node 20+ image.

---

## 12. Environment configuration

See `.env.example`. All variables are optional for local dev; set them in production:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap, OG tags |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL` | Email delivery for contact leads |
| `COVERAGE_API_URL`, `COVERAGE_API_KEY` | Real coverage/availability provider |
| `NEXT_PUBLIC_GA_ID` | Analytics |

The contact and availability routes have clearly marked **integration points** where you connect
your real CRM / email provider / coverage database.

---

## 13. Editing content

All copy, pricing, FAQs, testimonials, coverage areas and the legal disclaimer live in
**`src/lib/content.ts`**. Update that one file to change site content — no component edits needed.

> **Note:** Speed‑test and availability results are front‑end demos (clearly labeled). Wire them to
> real data sources via the env vars and API integration points above before going live. The
> "not affiliated with [providers]" disclaimer is preserved verbatim and is legally important — keep it.
```
