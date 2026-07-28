# Kshitiz Khandelwal — AI Automation Consultancy (Premium)

A premium, SaaS-grade website that positions Kshitiz Khandelwal as the founder of
an AI automation consultancy — NOT a developer portfolio/resume. Inspired by
Linear, Vercel, Stripe, OpenAI, Cursor, ElevenLabs. Static Next.js — no backend,
no API keys, no tracking.

## Source of truth

All resume-derived content lives in `src/data/profile.ts` — the single source of
truth. Do not invent facts; if it's not in the resume or that file, it doesn't ship.

- Original resume: `D:\Work Data\Resume Job\Kshitiz_Khandelwal_Resume (new1).pdf`
- Extraction: `pypdf` (2 pages, 2026-07-28)

Approved public contact: `Kshitizkhandelwal8606@gmail.com` + a LinkedIn name-search
link (resume listed "LinkedIn" with no embedded profile URL — no fabricated URL).
**No resume track-record section** (no Experience/Education block) — this is a
consultancy site, not a resume.

## Stack

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4** — CSS-config via `@theme` in `src/app/globals.css`. **No `tailwind.config.js`** — do not create one.
- **Framer Motion 12** (scroll reveal, blur-in, scale, counters, magnetic buttons, mouse-glow)
- **Lenis** smooth scrolling (`src/components/smooth-scroll.tsx`, gated behind `prefers-reduced-motion`)
- **lucide-react 1.27** — brand icons like `Linkedin` DO NOT EXIST; use `ExternalLink`/`Share2`.
- **next-themes** (dark-only, forced), **sonner** (toaster), **class-variance-authority** (Button variants), **react-icons**, **geist** font pkg.
- No shadcn/ui CLI install — equivalent primitives hand-built in `src/components/primitives/`.
- **next-sitemap** generates `sitemap.xml` + `robots.txt` on postbuild.

## Commands

```bash
npm run dev      # dev server (:3000)
npm run build    # production build (tsc + Turbopack) — fully static prerender
npm run start    # serve production build
npm run lint     # eslint
```

## Structure

```
src/
  app/
    layout.tsx        # fonts (Inter body + Geist headings + Geist Mono), SEO metadata, providers, Lenis, mouse-glow, page-bg/grain
    page.tsx          # section composition + JSON-LD ProfessionalService schema
    globals.css       # Tailwind v4 @theme tokens + premium primitives (.glass, .text-gradient, .glow-card, .signal-line …)
  data/profile.ts     # all resume content (single source of truth)
  lib/utils.ts        # cn() helper
  components/
    providers.tsx              # next-themes (dark) + sonner Toaster
    smooth-scroll.tsx          # Lenis (reduced-motion aware)
    primitives/
      reveal.tsx              # Reveal, RevealStagger, fadeUp/blurIn/scaleIn/stagger variants
      animated-counter.tsx    # count-up on scroll (reduced-motion aware)
      section-heading.tsx      # kicker + gradient title + description
      button.tsx              # CVA Button (primary/accent/secondary/ghost/outline)
      magnetic.tsx            # magnetic-cursor wrapper
      mouse-glow.tsx          # cursor-following cyan glow (desktop, reduced-motion aware)
    layout/                   # navbar (glass, magnetic CTA, mobile menu), footer
    sections/                 # hero, business-impact, featured-projects, process, stack, contact
```

Section order: Hero → Business Impact → Featured Projects → My Process → Technology Stack → Contact.

## Design language ("premium AI consultancy")

- Dark-only. `--background #09090b`, `--card #111113`, `--card-2 #161618`.
- Accents: cyan `#6ee7ff` (`--accent`) + violet `#8b5cf6` (`--accent-2`).
- Geist headings (large, bold, tracking-tight, `text-gradient` white→muted), Inter body.
- 20px radii (`--radius-card` / `rounded-card`); pill buttons `rounded-full`.
- Generous whitespace, glassmorphism sparingly (`.glass`), soft animated radial glows,
  `.glow-card` hover gradient border, `.signal-line` data-flow accents.
- Animated counters, scroll reveals (fade/blur/scale), magnetic buttons, mouse-glow,
  Lenis smooth scroll — all restrained, all gated behind `prefers-reduced-motion`.

## Accessibility & SEO

- Semantic landmarks (`<main id="main">`), skip-to-content link, focus-visible rings.
- Heading hierarchy verified: 1× `<h1>`, 1× `<h2>` per section.
- `prefers-reduced-motion` disables Lenis, counters, mouse-glow, and infinite animations.
- `metadata` + `viewport` in layout.tsx (title template, OG, Twitter, robots, themeColor) +
  JSON-LD `ProfessionalService` schema in page.tsx.
- next-sitemap: `sitemap.xml` + `robots.txt`.
- Fully static prerender (Lighthouse-friendly): no client-only data fetches.

## Privacy

Only user-approved public contact info. No secrets, no tracking, no client-side analytics.
