# dishacloud.com

Marketing website for **dishacloud** — a solo cloud software studio.
Built with **Next.js 14 (App Router)**, TypeScript, Framer Motion + Lenis smooth scroll.

**Build. Scale. Elevate.**

## Features
- Cinematic, Bugatti-style motion: buttery smooth scroll (Lenis), scroll-reveal, parallax hero, kinetic headline, drifting glow orbs, animated product mocks.
- Product showcase: **ClinicOS** (live) and **MR FUEL** (upcoming).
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
| Copy / headline | `components/Hero.tsx` |
| Products | `products` array in `components/Products.tsx` |
| Capabilities | `caps` array in `components/Features.tsx` |
| SEO / domain | `SITE` + `metadata` in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` |
| Contact email | `components/CTA.tsx`, `components/Footer.tsx` (`hello@dishacloud.com`) |
| Logo mark | `components/Logo.tsx` (SVG) and `app/icon.svg` (favicon) |

## To add before launch
- A raster **Open Graph image** at `app/opengraph-image.png` (1200×630) for rich link previews.
- Real product screenshots to replace the abstract mocks in `components/Products.tsx`.
- Wire the contact CTA to a form/email service if you want inbound leads.

© 2026 dishacloud.com
