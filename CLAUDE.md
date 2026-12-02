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
- **Three.js 0.187 + @react-three/fiber 9 + drei 10 + maath** — the hero 3D scene only (`components/three/pipeline-scene.tsx`), loaded via `next/dynamic({ ssr:false })` on capable desktops (`lib/use-can-render-3d.ts`). Reference: `CloudAI-X/threejs-skills` (MIT), read-only clone in `D:\Youtube-vendor-skills\instagram-2026-11-18\`.
- **GSAP 3.15** (standard no-charge licence, commercial OK) + `@gsap/react` — ScrollTrigger (hero scroll progress) and SplitText (masked line reveals, `primitives/split-reveal.tsx`). Plugins registered in `lib/gsap.ts`.
- **Framer Motion 12** — the SVG pipeline fallback (`pipeline-visual.tsx`). Section entrances are CSS scroll-driven (`.reveal`, no JS).
- **Lenis** smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync (`smooth-scroll.tsx`, off for reduced motion). `lib/lenis-store.ts` exposes `scrollToY`.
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
    layout.tsx        # fonts (Instrument Serif + Geist + Geist Mono via next/font/google), SEO metadata, providers, Lenis, page-bg
    page.tsx          # section composition + JSON-LD ProfessionalService schema
    globals.css       # Tailwind v4 @theme tokens, `cinematic:` custom variant, .serif/.label/.surface, .reveal, .flow-step/.flow-dot
  data/profile.ts     # all resume content (single source of truth) incl. Project type, pipeline, metrics
  lib/                # cn(), gsap.ts, lenis-store.ts, use-can-render-3d.ts, usePrefersReducedMotion
  components/
    providers.tsx              # next-themes (dark) + sonner Toaster
    smooth-scroll.tsx          # Lenis (reduced-motion aware)
    primitives/
      button.tsx              # CVA link-button, server-safe (primary/accent/secondary/ghost)
      section-heading.tsx     # (index) label + h2 (SplitReveal; <em> = serif accent) + description
      split-reveal.tsx        # client; GSAP SplitText masked line reveal (load or scroll)
    layout/                   # navbar (client: scroll state, mobile menu), footer
    sections/
      hero.tsx                # server; headline/CTAs passed into <HeroPipeline>
      hero-pipeline.tsx       # client; 320vh scroll track + sticky frame on `cinematic:`, stage rail, 3D or SVG
      pipeline-visual.tsx     # client; isometric SVG pipeline (self-playing, or controlled by scroll)
      business-impact.tsx     # results strip (each figure names its project)
      projects.tsx            # project rows: problem → what it does → result → tools
      project-diagram.tsx     # illustrative per-project workflow diagrams (labelled as such)
      marquee.tsx, jobs.tsx    # tools ticker; job chips → case cards
      process.tsx             # client; pinned horizontal scroll on `cinematic:`
      stack.tsx, contact.tsx
    three/pipeline-scene.tsx  # R3F: glass conduit, packets, enrich rings, AI prism, action branches, result bars, scroll camera
```

Section order: Hero → Results → Projects → Process → Stack → Contact.
Client components: `navbar`, `preloader`, `hero-pipeline`, `pipeline-visual`, `process`, `split-reveal`, `scramble`, `local-time`, `copy-email`, `three/pipeline-scene`, `providers`, `smooth-scroll`. Everything else renders on the server.

## Design language ("Signal Foundry" v2)

- Rebuilt 2026-12-02 from an analysis of 164 sites (Awwwards portfolio winners, Codrops/three.js studios, CSSDA/Siteinspire/Framer templates, AI products like Raycast, Attio, n8n, Vapi, Modal).
- Background: tinted near-black `#07090c` + static aurora radial glows + masked grid + static SVG film grain (`.page-bg`, `.grain`). Keep these static — an animated full-viewport layer fights the WebGL hero for the compositor.
- Colour roles follow the pipeline: signal cyan `#6ee7ff` → decision violet `#9d8cff` → result lime `#c6ff5a` (outcomes only, with `.glow-result`).
- Type: Geist (tight -0.04em headings), Instrument Serif italic for one accent phrase per heading (`<em>`), Geist Mono `.label` for metadata.
- Surfaces: `.panel` = glass + hairline gradient border. Project diagrams look like app windows and say "Illustrative".
- Page order: Preloader (first visit, CSS failsafe) → Hero (pinned 3D scroll on `cinematic:`) → tools Marquee → Results (ScrambleText numbers) → Jobs chips (link to `#case-<id>`) → Projects (sticky stacking cards on tall desktops, outcome-first titles from `profile.ts`) → Process (pinned horizontal scroll on `cinematic:`) → Stack → Contact (copy-email, live Jaipur time) → Footer (outline wordmark).
- 3D: custom GLSL only (aurora dome, additive "data strand" tubes with travelling pulses + halo tubes as fake bloom, glow points, dust). No postprocessing package.
- No custom cursor, no magnetic buttons, no FAQ/pricing (not in source data).

## Accessibility & SEO

- Semantic landmarks (`<main id="main">`), skip-to-content link, focus-visible rings.
- Heading hierarchy verified: 1× `<h1>`, 1× `<h2>` per section.
- `prefers-reduced-motion` disables Lenis, scroll reveals and hero auto-play (globals.css also zeroes animation/transition durations).
- `metadata` + `viewport` in layout.tsx (title template, OG, Twitter, robots, themeColor) +
  JSON-LD `ProfessionalService` schema in page.tsx.
- next-sitemap: `sitemap.xml` + `robots.txt`.
- Fully static prerender (Lighthouse-friendly): no client-only data fetches.

## Privacy

Only user-approved public contact info. No secrets, no tracking, no client-side analytics.
