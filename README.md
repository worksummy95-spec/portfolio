# Sumanth Manjunath: Portfolio v4, "The Working Register" (Next.js)

Branch `v4`, built on the v3 redesign: a draggable hero, a command bar and an evidence-charts section. Content, routes, redirects and SEO are
carried over from v2; the look, layout and motion are new. See `DESIGN.md` for the system
and `PRODUCT.md` for the brief. `main` and the live site at sumanthm.co.in are untouched.

## Stack
- Next.js 15 (App Router, fully static: 6 SSG case pages) · React 18 · TypeScript (strict)
- Tailwind CSS 3.4 (colour tokens are CSS variables in `app/globals.css`, light and dark)
- Archivo Variable and Martian Mono, self-hosted via Fontsource
- Motion (motion.dev), anime.js v4, Lenis (smooth scroll), Phosphor icons
- All motion respects `prefers-reduced-motion`

## Run
```bash
npm ci
npm run dev          # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start
```

## Structure
```
app/                      layout (fonts, theme script, chrome), homepage, case route, sitemap, robots
lib/content.ts            SINGLE SOURCE OF TRUTH: copy, cases, systems, register rows, redirects
components/
  chrome/    Chrome (formula bar + sheet tabs), Command (search), Intro
  sections/  Hero, Method, Work, Evidence, Legend, Systems, Builds, Record, Capabilities, Pov, Contact
  case/      CaseStudy (case record, chapters, next case)
  ui/        Blocks, Shot (lightbox), SocialWall, Stamp, Reveal
scripts/make-og.mjs       regenerates the Open Graph images and the Apple icon
```

## Routes
| Route | Case |
|---|---|
| `/work/brand-communications-reputation` | 01 Brand, Communications & Reputation |
| `/work/digital-strategy-seo-growth` | 02 Digital Strategy, SEO & Growth |
| `/work/digital-commerce-performance` | 03 Digital Commerce & Performance |
| `/work/enterprise-digital-platform-governance` | 04 Enterprise Digital Platform & Website Governance |
| `/work/business-process-improvement-governance` | 05 Business Process Improvement & Governance |
| `/work/digital-product-ai-adoption` | 06 Digital Product, AI & Adoption Systems |

Permanent redirects: `/v2`, `/work/reframing-a-brand`, `/work/making-aluminium-matter`,
`/work/public-narrative`, `/work/real-world`, `/work/digital-layer`,
`/work/business-process-governance` → see `legacyRedirects` in `lib/content.ts`.

## Evidence discipline (enforced in content)
Framework ≠ implementation · evaluation ≠ selection · audit finding ≠ remediation ·
planning ≠ completion · activity ≠ outcome · technical fluency ≠ software engineering.
Status vocabulary: Built · Validated · Specified · Framework · Roadmap · Coordinated · Measured.
Deloitte audit: **Final stage · formal closure pending**.
