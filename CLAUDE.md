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
  pages/                     # index, fotos, servicios, ubicacion, agendar, contacto
public/images/               # drop logo.png, og-image.jpg, and photos here
```

## How to run it

- Start dev server: `npm run dev`  → open http://localhost:4321/
- Build for production: `npm run build`
- Git is initialized; each approved page is committed (rollback points).

## ⭐ What `src/config.ts` controls

Everything the owner is likely to change lives in this one file:
`name`, `description`, `url`, `location`, `address`, `ogImage`, `social`,
`whatsapp.number` + `whatsapp.display`, `email`, **`web3formsKey`**,
**`mapsQuery`**, and `navLinks`. Each has a Spanish comment explaining it.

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
5. ✅ **Contacto** (`contacto.astro`) — BUILT. Lead-capture form (nombre, teléfono,
   correo, tipo de evento, fecha tentativa, n.º de invitados, mensaje) + anti-spam
   honeypot, green contact card (WhatsApp / correo / ubicación / redes), success
   banner via `?enviado=1`. **Form is gated on `web3formsKey` — see below.**
6. ✅ **Ubicación** (`ubicacion.astro`) — BUILT. Google Maps embed (no API key needed),
   address card with "Abrir en Google Maps" + "Abrir en Waze" buttons, green band.
   Split out of Contacto at the owner's request so the map has its own page.
7. 🔶 **Agendar** — Cal.com embed (`agendar.astro`) — **NEXT.** Still the
   "Próximamente" placeholder; needs the Cal.com link from the friend.
8. ✅ Deploy live to Netlify via GitHub — DONE. **LIVE: https://hacienda-olivares-mx.netlify.app**
   GitHub repo: https://github.com/jpsolisc/Hacienda-Olivares-Web (auto-deploys on push to main).

## ⏳ CURRENT STATUS (update this line as we go)

**Live at https://hacienda-olivares-mx.netlify.app** (auto-deploys from GitHub main on
every push). Inicio + Fotos + Servicios + Contacto + Ubicación are all built.
**Only Agendar is still a "Próximamente" placeholder.**

**Waiting on the friend (tomorrow):** Web3Forms access key + Cal.com event link.
Optional extras requested at the same time: contact email to display, and the ranch's
exact Google Maps location/coordinates to fix the map pin.

**The moment the keys arrive — this is the whole remaining job:**
1. Paste the key into `web3formsKey` in `src/config.ts` → the Contacto form
   un-greys itself automatically. No other edits needed anywhere.
2. Build `agendar.astro` with the Cal.com embed (only page still to write).
3. If they send coordinates, update `mapsQuery` in `src/config.ts`.
4. Mobile check on all 6 pages, then commit + `git push origin main`
   → Netlify rebuilds in ~1–2 min.

### How the Web3Forms gating works (important)

`contacto.astro` reads `site.web3formsKey`. While it's an empty string the page shows a
polite "Formulario en preparación" notice with a WhatsApp button, and every field +
the submit button render `disabled`. Pasting a real key makes the notice disappear and
enables the form — the conditional is already written, so **no code changes are needed.**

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
- ✅ ~~Hero photo~~ — DONE (`public/images/inicio/hero.jpg`).
- ✅ ~~Ranch photos~~ — DONE. 37 gallery photos + inicio + servicios photos are all wired in.
- 🔑 **Web3Forms access key** → paste into `web3formsKey` in `src/config.ts`.
- 🔑 **Cal.com event link** (e.g. `cal.com/hacienda-olivares/visita`) → for `agendar.astro`.
  The plain link is enough; the full "Inline Embed" snippet also works.
- ✍️ **Real testimonials** — `index.astro` still shows 3 EXAMPLE quotes.
- ✍️ **Real FAQ answers** — `index.astro` FAQ answers are still EXAMPLE text.
- 📧 **Contact email** (optional) → `email` in `src/config.ts`. The "Correo" row on the
  Contacto card is hidden while it's empty, so nothing looks broken.
- 📍 **Exact ranch coordinates** (optional) → `mapsQuery` in `src/config.ts`. Right now the
  map searches by name ("Hacienda Olivares, Xico, Veracruz") and may not land precisely.
- 🖼️ **og-image.jpg** (1200×630) — share preview image for WhatsApp/Instagram. `config.ts`
  already points at `/images/og-image.jpg`, but **the file doesn't exist yet**, so shared
  links currently have no preview image.

## Notes / conventions

- All code comments are in Spanish and beginner-friendly.
- Image slots use `ImagePlaceholder.astro` until real photos arrive (easy to swap to `<img>`).
- FAQ uses native `<details>`/`<summary>` (no JS needed).
- Everything must stay on **free tiers**.
- **Header breakpoint:** with 6 nav links + the "Agenda una visita" button, the desktop nav
  no longer fits on tablets, so `Header.astro` switches to the ☰ menu below `lg` (1024px)
  instead of `md`. Adding a 7th link will need another look.
- The Google Maps embed uses `https://www.google.com/maps?q=...&output=embed`, which needs
  **no API key and no Google account** — deliberate, to stay free and simple.
- Never invent factual copy (driving times, amenities, parking). A "Cómo llegar /
  Indicaciones" section was written with plausible-sounding but unverified directions and
  was removed for that reason. Leave such content to the owner.
