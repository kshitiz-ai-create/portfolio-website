# Kshitiz Khandelwal — AI Automation Consultancy

A premium, SaaS-grade website positioning Kshitiz Khandelwal as the founder of an
AI automation consultancy. Inspired by Linear, Vercel, Stripe, OpenAI, Cursor,
ElevenLabs. Dark-only, static Next.js — no backend, no tracking.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-config via `@theme`, no `tailwind.config.js`)
- **Framer Motion** (reveal, blur-in, counters, magnetic buttons, mouse-glow)
- **Lenis** smooth scroll · **lucide-react** · **next-themes** (dark-only) · **sonner**
- **class-variance-authority** · **geist** + **Inter** fonts
- **next-sitemap** (sitemap.xml + robots.txt) · **Playwright** (visual/responsive tests)

## Commands

```bash
npm install        # install deps
npm run dev       # dev server (:3000)
npm run build     # production build + sitemap (static prerender)
npm run start     # serve production build
npm run lint      # eslint (clean)
npm test          # Playwright suite (desktop/tablet/mobile)
```

## Content

All resume-derived content is the single source of truth in `src/data/profile.ts`.
Do not invent facts absent from the resume. Approved public contact: email + the
LinkedIn profile linked in `profile.linkedin`.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import it in Vercel — it auto-detects Next.js. No config needed.
3. Set `SITE_URL` env var to your production domain (used by sitemap/OG).
4. Deploy. `npm run build` runs automatically (postbuild generates the sitemap).

Production build is fully static-prerendered (Lighthouse-friendly).

## Tests

`npm test` runs 21 Playwright checks across desktop (1440px), tablet (820px), and
mobile (390px): section rendering, heading hierarchy, a11y landmarks, no overflow,
no console errors, navigation, mobile menu, reduced-motion, and screenshots.
