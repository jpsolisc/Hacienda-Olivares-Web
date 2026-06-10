# Hacienda Olivares — Project Notes (read me first)

> This file is loaded automatically at the start of every Claude Code session in
> this folder. It captures the project, the decisions, and where we are, so work
> can resume smoothly. **Keep it updated as the project progresses.**

## What this is

An elegant, fully-responsive, **Spanish-language** website for **Hacienda Olivares**,
a ranch and wedding venue in **Xico, Veracruz, Mexico**. The owner is a **beginner**
(first coding project), so: keep things simple, explain choices in plain language,
move **one page at a time**, and pause for review after each page.

## Stack & tooling (decided)

- **Astro** (v6) — static site.
- **Tailwind CSS v4** via `@tailwindcss/vite` (config is CSS-based in `src/styles/global.css`).
- **Fonts (Google):** Cormorant Garamond (headings, `font-serif`) + Inter (body, `font-sans`).
- **Booking:** Cal.com **embed** widget (owner will provide the snippet) → goes on `/agendar`.
- **Contact form:** **Web3Forms** (owner will provide an access key) → goes on `/contacto`.
- **Hosting:** **Netlify** (free tier), free `*.netlify.app` subdomain for now.
- No database / no backend.

## Brand

Palette (defined as Tailwind colors in `src/styles/global.css`):
- `cream` `#F6F1E7` (background) · `brown` `#5C4433` (headings/logo)
- `olive` `#7E8259` (buttons/links/accents) · `forest` `#2C3526` (full-width bands)
- support: `ink` `#4A4036` (body text), `olive-dark` (button hover), `cream-dark` (borders)

Vibe: "Wedora" style — generous cream space, high-contrast serif headings,
arched/rounded image frames, sage-green buttons, occasional deep-green feature bands.
Tasteful and uncluttered.

Social links (footer + contact page):
- Facebook: https://www.facebook.com/p/Hacienda-Olivares-61576056306973/
- Instagram: https://www.instagram.com/haciendaolivares

## Project structure

```
src/
  config.ts                  # ⭐ central site info: name, description, socials, WhatsApp number
  styles/global.css          # Tailwind import + brand theme (colors + fonts)
  layouts/BaseLayout.astro   # shared <head> (SEO/OG), fonts, Header, Footer, WhatsApp button
  components/                # Logo, Header, Footer, WhatsAppButton, ImagePlaceholder
  pages/                     # index, fotos, servicios, agendar, contacto
public/images/               # drop logo.png, og-image.jpg, and photos here
```

## How to run it

- Start dev server: `npm run dev`  → open http://localhost:4321/
- Build for production: `npm run build`
- Git is initialized; each approved page is committed (rollback points).

## Build order (one page at a time, pause for review after each)

1. ✅ Scaffold + site-wide layout (header, footer, WhatsApp button, SEO/OG) — DONE & committed
2. ✅ **Home / Inicio** (`index.astro`) — DONE & committed. Real photos wired in
   (hero, intro, gallery). Copy refined. Testimonials are still EXAMPLE text (owner
   will provide real ones later).
3. ✅ **Fotos** gallery (`fotos.astro`) — DONE & committed. Auto-reads `public/images/fotos/`
   (37 photos: galeria-01..37), masonry mosaic + full-screen lightbox.
4. ✅ **Servicios** (`servicios.astro`) — DONE & committed. 3 services (Eventos, Hospedaje,
   Eventos corporativos), alternating rows, auto-detects photos in images/servicios/.
   Descriptions are DRAFTS owner may still refine; service photos still pending.
5. 🔶 **Agendar** — Cal.com embed (`agendar.astro`) — NEXT (needs Cal.com snippet from owner)
6. ⬜ **Contacto** — Web3Forms form + WhatsApp + socials + Google Maps (`contacto.astro`)
7. ✅ Deploy live to Netlify via GitHub — DONE. **LIVE: https://hacienda-olivares-mx.netlify.app**
   GitHub repo: https://github.com/jpsolisc/Hacienda-Olivares-Web (auto-deploys on push to main).

## ⏳ CURRENT STATUS (update this line as we go)

**LIVE MVP deployed** at https://hacienda-olivares-mx.netlify.app (auto-deploys from GitHub
main on every push). Home + Fotos + Servicios are complete with real photos + logo + real
WhatsApp number. **Agendar + Contacto are still PLACEHOLDER ("Próximamente") pages** — fine
for the MVP/pitch, but don't click into them during a demo expecting real content.
To deploy changes later: commit + `git push origin main` → Netlify rebuilds in ~1–2 min.
Owner still owes (post-MVP): real testimonials, og-image, Web3Forms key (Contacto page),
Cal.com snippet (Agendar page).

## Account ownership

The owner's **friend will manage the site long-term**, so HE should create and own the
accounts that receive data or run the business: **Cal.com, Web3Forms, Netlify**, and any
**custom domain / business email** later. He then shares the non-sensitive bits the site
needs (Web3Forms access key, Cal.com embed snippet) — these live in the site code anyway.
This avoids handing over passwords later.

## Pending items the owner needs to provide

- ✅ ~~Real WhatsApp number~~ — DONE (`522287760164` in `src/config.ts`). Verify the link
  opens the right chat; if not, try `5212287760164` (extra "1" for MX mobile).
- ✅ ~~Logo image~~ — DONE. `logo.png` (original) + `logo-trim.png` (trimmed, used in header).
  Header shows the image; footer uses the text wordmark (logo is brown → invisible on dark green).
- 🖼️ **Hero photo** — save as `public/images/hero.jpg`; a commented line in `index.astro` is ready.
- 🖼️ **Ranch photos** — for the gallery, intro, and services sections.
- ✍️ **Real copy** — intro paragraph, testimonials, and FAQ answers are currently EXAMPLE text.
- 🔑 **Web3Forms access key** (for contact page) and **Cal.com embed snippet** (for agendar page).
- 🖼️ **og-image.jpg** (1200×630) — share preview image for WhatsApp/Instagram.

## Notes / conventions

- All code comments are in Spanish and beginner-friendly.
- Image slots use `ImagePlaceholder.astro` until real photos arrive (easy to swap to `<img>`).
- FAQ uses native `<details>`/`<summary>` (no JS needed).
- Everything must stay on **free tiers**.
