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
- **Booking:** Cal.com **embed** widget on `/agendar` — DONE, link is in `config.ts` (`calLink`).
- **Contact form:** **Web3Forms** on `/contacto` — DONE, key is in `config.ts` (`web3formsKey`).
- **Hosting:** **Netlify** (free tier), free `*.netlify.app` subdomain for now.
  Currently in JP's Netlify account → **moves to the client's own account at handover**
  (see "Handover roadmap" below).
- **No database / no backend.** Nothing here needs Supabase, Firebase, or any server —
  it's a static site. Don't add one.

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
**`mapsQuery`**, **`calLink`**, and `navLinks`. Each has a Spanish comment explaining it.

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
7. ✅ **Agendar** (`agendar.astro`) — BUILT (2026-08-18). Cal.com inline embed
   (`haciendaolivares/reunion-de-hacienda`), brand-coloured, with a "ábrelo en una
   pestaña nueva" fallback link + green band offering WhatsApp / Contacto.
   **Gated on `calLink` — same pattern as the form, see below.**
8. ✅ Deploy live to Netlify via GitHub — DONE. **LIVE: https://hacienda-olivares-mx.netlify.app**
   GitHub repo: https://github.com/jpsolisc/Hacienda-Olivares-Web (auto-deploys on push to main).

## ⏳ CURRENT STATUS (update this line as we go)

**Live at https://hacienda-olivares-mx.netlify.app** (auto-deploys from GitHub main on
every push). **All 6 pages are now built** — Inicio, Fotos, Servicios, Ubicación,
Agendar, Contacto. No placeholder pages remain.

**Nothing is blocking launch any more.** Both keys are in: Cal.com (2026-08-18) and
Web3Forms (2026-08-25). Remaining items are all OPTIONAL polish — see the pending list.
✅ Cal.com link RECEIVED 2026-08-18 and wired in (`haciendaolivares/reunion-de-hacienda`).
📍 **Map location is CONFIRMED CORRECT** (owner verified 2026-08-13) — the name-based
`mapsQuery` lands on the right spot, so no coordinates are needed. Don't change it.

**Optional polish left (none of it blocks anything):** real testimonials, real FAQ
answers, `og-image.jpg`, and the display `email` in `config.ts`.

Then → move to the **Handover roadmap** below.

### ⚠️ Web3Forms + custom domain (easy to forget)

The friend registered **https://hacienda-olivares-mx.netlify.app** as the site URL when
creating the form. If that field is an enforced domain allowlist, moving to a custom
domain later will **silently break the form** until the URL is updated in his Web3Forms
dashboard. Add it to the domain-migration checklist. Free tier is 250 submissions/month.

### How the "empty key" gating works (important)

Two pages use the same defensive pattern: if the key/link in `config.ts` is an empty
string, the page degrades to a polite notice + WhatsApp button instead of breaking.

- **`contacto.astro`** reads `site.web3formsKey`. While empty → "Formulario en
  preparación" notice, and every field + the submit button render `disabled`.
- **`agendar.astro`** reads `site.calLink`. While empty → "Agenda en preparación"
  notice, and the Cal.com `<script>` is not emitted at all.

Filling in the value makes the notice disappear and turns the real thing on. Both
conditionals are already written, so **no code changes are needed** — just paste.

## Account ownership

The owner's **friend will manage the site long-term**, so HE should create and own the
accounts that receive data or run the business: **Cal.com, Web3Forms, Netlify**, and any
**custom domain / business email** later. He then shares the non-sensitive bits the site
needs (Web3Forms access key, Cal.com embed snippet) — these live in the site code anyway.
This avoids handing over passwords later.

## 🚚 Handover roadmap — moving the site to the client's own Netlify

**Decided 2026-08-13.** Going forward, every client site lives in **that client's own
Netlify account**, not in JP's. (Note: this is about **Netlify** — the site has no
database and no backend, so Supabase is not and will not be part of this stack.)

### Why (in priority order)

1. **Ownership / risk** — Web3Forms submissions are real couples' wedding inquiries and
   Cal.com holds their bookings. That data shouldn't sit behind JP's logins, and the
   client shouldn't be stranded if JP is unavailable.
2. **It's a selling point** — "you own your site, your domain and your inbox; I build and
   maintain it" removes the lock-in fear small clients have.
3. **Free-tier quotas** — Netlify's limits (~100 GB bandwidth, ~300 build minutes/month
   as of 2026-08; re-verify) are pooled **per team**, not per site. Real, but distant: a
   brochure site like this uses very little. This is the *weakest* of the three reasons.

### Division of accounts (the rule for every future client)

| Thing | Owner | Why |
|---|---|---|
| Netlify | **Client** | hosting + domain settings |
| Web3Forms | **Client** | receives their leads |
| Cal.com | **Client** | receives their bookings |
| Domain + business email | **Client** | paid, in their name |
| GitHub repo + source code | **JP** (client added as collaborator, or vice-versa) | the working surface |

### ⭐ JP keeps full ability to make changes

Netlify **rebuilds on every push to `main` regardless of who owns the Netlify team.**
So the day-to-day workflow does not change at all: edit locally → `git push origin main`
→ live in 1–2 min. No Netlify login needed.

The client's login is only needed for: DNS/custom-domain setup, changing the form
notification email, reading deploy logs, or a UI rollback. That's a few times a year —
free-tier Netlify is typically single-seat, so plan a short screen-share for those
moments instead of assuming JP can be added as a team member.

### Sequence for THIS site (don't do this before launch)

1. Finish the site first (Web3Forms key + Cal.com embed). **Do not block launch on
   account logistics.**
2. In one ~20-min screen-share with the friend, create in HIS name: Netlify account,
   Web3Forms account (→ gives the access key), Cal.com account (→ gives the event link).
   JP drives, HE types the passwords.
3. Transfer the existing site: Netlify supports **moving a site between teams**, so the
   live site + its `hacienda-olivares-mx.netlify.app` URL move over intact. Alternative
   if that stalls: he connects a fresh Netlify site to the same GitHub repo and JP
   deletes the old one.
4. Confirm his Netlify is authorized against the GitHub repo, then test the loop with a
   trivial push before calling it done.

### Pricing implication (JP's business model)

Moving hosting to the client **does not lower what JP can charge** — there was never a
real hosting cost to mark up (Netlify's free tier is $0). Charge for the two things that
are actually JP's:

- **Build fee (one-time)** — design, code, content, deploy, handover. Unaffected.
- **Care fee (optional, monthly or per-change)** — edits, new photos, seasonal updates.
  This is JP's *time*, so it survives the account move completely.

The one real loss is **leverage** (can't switch off a site in an account JP doesn't own).
Mitigate with deposit up-front / balance on launch — not by holding hosting hostage.
Domain (~$10–15/yr) and business email are client-paid pass-throughs.

## Pending items the owner needs to provide

- ✅ ~~Real WhatsApp number~~ — DONE (`522287760164` in `src/config.ts`). Verify the link
  opens the right chat; if not, try `5212287760164` (extra "1" for MX mobile).
- ✅ ~~Logo image~~ — DONE. `logo.png` (original) + `logo-trim.png` (trimmed, used in header).
  Header shows the image; footer uses the text wordmark (logo is brown → invisible on dark green).
- ✅ ~~Hero photo~~ — DONE (`public/images/inicio/hero.jpg`).
- ✅ ~~Ranch photos~~ — DONE. 37 gallery photos + inicio + servicios photos are all wired in.
- ✅ ~~Web3Forms access key~~ — DONE (2026-08-25). Key is in `web3formsKey`; the form on
  `/contacto` is live. Notifications go to the friend's inbox (his own Web3Forms account).
- ✅ ~~Cal.com event link~~ — DONE (2026-08-18). `calLink` in `src/config.ts` is
  `"haciendaolivares/reunion-de-hacienda"` (everything after `cal.com/`, no full URL).
- ✍️ **Real testimonials** — `index.astro` still shows 3 EXAMPLE quotes.
- ✍️ **Real FAQ answers** — `index.astro` FAQ answers are still EXAMPLE text.
- 📧 **Contact email** (optional) → `email` in `src/config.ts`. The "Correo" row on the
  Contacto card is hidden while it's empty, so nothing looks broken.
- ✅ ~~Exact ranch coordinates~~ — NOT NEEDED. Owner confirmed (2026-08-13) that the
  name-based search `mapsQuery` ("Hacienda Olivares, Xico, Veracruz, México") already
  lands on the correct spot. Leave `mapsQuery` as-is.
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
