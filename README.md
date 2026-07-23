# dishacloud.com

Website for **dishacloud** — a cloud software studio that builds web / mobile / AI
products, deploys them on AWS, and trains full-stack engineers.
Built with **Next.js 14 (App Router)**, TypeScript, Framer Motion + Lenis smooth scroll.

**Build. Scale. Elevate.**

## Pages
| Route | Purpose |
|---|---|
| `/` | **Company** — story, services (web/mobile/Gen AI/cloud), tech stack, products, **training courses**, studio, contact. |
| `/clinicos` | **Product** — the full ClinicOS clinic/hospital OS tour (modules, AI copilot, why it, screenshots). |

## Structure
- Company home components live in `components/company/` (`CompanyHero`, `BuildPipeline`, `Services`, `TechStack`, `Products`, `Training`, `CompanyCTA`).
- ClinicOS product components stay at the top level (`Hero`, `Platform`, `AISection`, `Features`, `FeatureCarousel`, `About`, `CTA`).
- Shared: `Nav`, `Footer`, `Logo`, smooth scroll, custom cursor.

## Features
- Cinematic motion: buttery smooth scroll (Lenis), scroll-reveal, parallax hero, kinetic headline, drifting glow orbs, an animated CI/CD **build pipeline** hero, animated product mocks.
- Company services + **6 training tracks** (MERN, MEAN, React Native, Gen AI with Node, AWS & CI/CD, Git & GitHub).
- Product showcase: **ClinicOS** (live, own page) and **MR FUEL** (upcoming).
- Fully SEO-ready: metadata + Open Graph + Twitter cards, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, SVG favicon, semantic HTML.
- Responsive (desktop / tablet / mobile) with a mobile menu.
- Accessible: honours `prefers-reduced-motion`, keyboard focus, alt text.
- Zero external UI libraries — self-contained, fast, light.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm run start
```

## Deploy (Vercel — recommended)
1. Push this folder to a Git repo (GitHub/GitLab).
2. Import it at https://vercel.com/new.
3. Framework auto-detects **Next.js** — no config needed. Click **Deploy**.
4. Add your domain `dishacloud.com` in Vercel → Project → Settings → Domains.

Also deployable on Netlify, Cloudflare Pages, or any Node host (`npm run build && npm run start`).

## Customise
| What | Where |
|---|---|
| Colours | CSS variables at the top of `app/globals.css` (`--navy`, `--cyan`, `--green`) |
| Company headline | `components/company/CompanyHero.tsx` |
| Services / deliverables | `services` array in `components/company/Services.tsx` |
| Tech stack list | `stack` array in `components/company/TechStack.tsx` |
| Training courses | `courses` array in `components/company/Training.tsx` |
| Products showcase | `components/company/Products.tsx` |
| ClinicOS copy / modules | `components/Hero.tsx`, `components/Platform.tsx` |
| SEO / domain | `SITE` + `metadata` in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` |
| Contact email | `components/CTA.tsx`, `components/Footer.tsx` (`hello@dishacloud.com`) |
| Logo mark | `components/Logo.tsx` (SVG) and `app/icon.svg` (favicon) |

## To add before launch
- A raster **Open Graph image** at `app/opengraph-image.png` (1200×630) for rich link previews.
- Real product screenshots to replace the abstract mocks in `components/Products.tsx`.
- Wire the contact CTA to a form/email service if you want inbound leads.

© 2026 dishacloud.com
