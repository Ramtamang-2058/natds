# AGENTS.md

## What this is

**NATDS — Nepal AI & Tech Digital Solution.** A static, single-page React + Vite corporate site. NATDS trains teams and builds AI automations for Nepali organisations across sectors — **hydropower & energy, banking & finance, NGOs & development, research & academia, trade & supply**. "Headwater" theme: snow-white ground, river-indigo ink, one rhododendron-crimson accent, a single variable typeface (Archivo) used across its width axis. English only. Deployed to GitHub Pages at `natds.safalai.com.np` (repo: `Ramtamang-2058/natds`).

Signature element: the **Sectors switcher** (`#sectors`) — an accessible tab list on a dark band; each sector shows its own use cases, typical engagement and track record. The hero's sector index opens it pre-selected. Programs (AI for Managers, Researcher Program, Professionals, Students) live in one `#programs` section. Contact is **WhatsApp-first** — global number `+977 981-8488715`; the AI for Managers intake uses `+977 974-7887484`. **Work** (`#work`) shows real engagement photos (IME Group, Prakriti Resource Center).

## Commands (run from repo root)

```bash
npm run dev      # Vite dev server (port 5173)
npm run build    # Vite build → dist/
npm run preview  # Serve the production build locally
npm run lint     # tsc --noEmit (type-check only, no ESLint)
npm run check:seo # Validate generated HTML, metadata, sitemap and links after build
npm run clean    # rm -rf dist
```

**There are no tests, no formatter, and no ESLint.** `lint` is the TypeScript compiler in check mode.

## Repo structure

- `index.html` → **source of truth** (SPA shell + all SEO meta + JSON-LD). Edit here, not in `dist/`.
- `dist/` → build output (never edit, never commit)
- `public/` → static assets served at root (favicon, logo, og-image, robots, sitemap)
- `public/images/events/` → **recent-event photos** (see "Adding media" below)
- `public/videos/` → hero video (`hero.mp4`)
- `CNAME` → custom domain `natds.safalai.com.np` (copied into `dist` by CI)
- `.github/workflows/deploy.yml` → CI/CD (build → Pages → domain)
- `src/` → all source code

### Source layout (`src/`)

| Directory | Purpose |
|-----------|---------|
| `pages/` | `HomePage.tsx`, `TrainingPage.tsx`, `GalleryPage.tsx`, `FieldNotesIndexPage.tsx` |
| `components/sections/` | Hero, Sectors, Services, Programs, Work, Approach, FAQ, FieldNotes, Contact |
| `components/layout/` | Navbar, Footer, WhatsAppDock |
| `components/media/` | `MediaSlot.tsx` (priority/lazy images + progressive click-to-play video facade + placeholder) |
| `hooks/` | `useNavigation.ts` (smooth-scroll + active section) |
| `types/` | TypeScript interfaces |
| `data.ts` | **All content** — brand, `waLink()`, clients, sectors, services, programs, events, campaign videos, field notes, FAQ, approach |
| `App.tsx`, `main.tsx`, `index.css` | Root wiring + design system |

**Routing:** none (single page). Nav links smooth-scroll to `#section-id` anchors via `useNavigation`.

**Static prerendered pages:** `TRAINING_PAGES` and `TRAINING_COPY` in `src/data.ts` feed `src/pages/TrainingPage.tsx`; `EVENTS` feeds `src/pages/GalleryPage.tsx`; `FIELD_NOTES` feeds `src/pages/FieldNotesIndexPage.tsx`. `npm run build` runs `scripts/prerender.mjs` after Vite: it prerenders the homepage (injecting `FAQPage` JSON-LD from `FAQ_ITEMS`), emits `/training/<slug>/index.html`, `/gallery/index.html` (with `VideoObject` JSON-LD) and `/field-notes/index.html` (`CollectionPage`), and adds training URLs to the built sitemap (**22** URLs total). These are static documents, with no client router or runtime server. Use `npm run preview` after building to review static URLs; the development server only serves the homepage. Do not edit generated pages in `dist/`. The homepage hydrates its prerendered HTML. Keep components safe to render without browser globals outside effects/event handlers. Update the expected page count (`22`) in `scripts/check-seo.mjs` when adding pages.

**Section order (mirrors `HomePage.tsx`):** Hero (`#top`, sector index + "worked with" strip) → Sectors (`#sectors`) → Services (`#services`) → Programs (`#programs`) → Work (`#work`, + `#voices`) → Approach → FAQ (`#faq`) → FieldNotes (`#notes`) → Contact (`#contact`). `NAV_LINKS` drives navbar, footer, and `useNavigation` active-section detection — keep ids in sync with rendered sections. Selected sector state lives in `HomePage.tsx`.

## Configuration

- **Tailwind CSS v4** — theme tokens via `@theme` in `src/index.css`, NOT a `tailwind.config.js`.
- **`@` path alias** → `src/` root (configured in `vite.config.ts` + `tsconfig.json`).
- **`DISABLE_HMR` env var** — set to `"true"` to disable Vite file watching (used in AI Studio to prevent flickering during agent edits).
- **`base: '/'`** — correct for GitHub Pages with a custom root domain. Don't change.
- **No runtime env vars needed** — see `.env.example`. Site is fully static.

## Design system ("Headwater")

- **Type:** one family, **Archivo** variable (loaded via `<link>` in `index.html`), used across its width axis: `.display` (wdth 118, heavy — hero/contact headlines), `.display-md` (section headings), `.display-sm` (card/list titles), body at wdth 100, `.label` (semi-condensed, sentence case — never all caps), `.num` (expanded tabular numerals). No mono, no serif.
- **Palette (`@theme` in `index.css`):** `snow` `#F4F5F2` (base), `mist` `#E7EBE8` (alt bands), `surface` `#FFFFFF`; `ink` `#0E1A2B`, `ink-2` `#45505F`, `ink-3` `#7A8391`; `line` `#D3D9D6`, `line-dark` `#26354A`; accent `crimson` `#C0192C` (`crimson-deep` `#9A1122`) — use sparingly (primary CTA, active markers); on dark bands `night` `#0E1A2B`, `night-2` `#15243A`, text `glacier` `#A9C9CF`.
- **Rhythm:** light bands (`bg-snow` / `bg-mist`) with two dark `bg-night` bands (Sectors, Contact) and a light footer that carries the full-colour logo.
- **Shape:** squared — buttons 3px radius (`.btn` + `btn-primary` / `btn-ink` / `btn-outline`), media 4px. `.link` draws an underline. Hairlines via `border-line`.
- **Motion:** one CSS load sequence in the hero (`.rise`, `.fade-in`, `.wipe` with `--d` delay — CSS so content never depends on JS timing). Otherwise motion only answers user action (sector switch, nav underline, mobile menu) via `motion/react`. No scroll-reveal fades. `prefers-reduced-motion` disables all of it.
- **Numbering** only where the content is a real sequence (syllabus sessions, project steps).
- **Section pattern:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`, `py-20 lg:py-28`, 12-column grids.
- **Field-note articles** (`public/field-notes/*.html`) carry their own inline CSS using the same tokens — update them if the palette changes.

## Key gotchas

1. **WhatsApp is the single contact channel.** Global number lives in `src/data.ts` → `BRAND.whatsappNumber` (`9779818488715`, display `+977 981-8488715`) and is used by nav/footer/hero/contact/sectors and most training pages. **AI for Managers only** uses `9779747887484` (`+977 974-7887484`) via `TRAINING_PROGRAMS[].waNumber` / `waDisplay` on the homepage programme card and `/training/ai-for-managers-nepal/`. Static pages (`index.html` JSON-LD, `public/verify/index.html`, non-Managers `public/field-notes/*.html`), `README.md` and `scripts/check-seo.mjs` hardcode the global digits — grep the full digits when changing.
2. **Sector claims must be real.** `SECTORS[].proof` and `CLIENTS` list only real engagements — don't invent client names.
3. **No i18n.** Bilingual (Nepali) deliberately omitted — English only.
4. **MediaSlot fallback:** every photo/video slot renders a paper-toned placeholder with the expected path as a caption when the file is absent. Add files under `public/` and the placeholders disappear automatically. Do NOT hardcode fallback logic per section.
5. **Hero media:** hero shows the photo at `HERO_MEDIA.poster` (`/images/field-notes/ai-prompts-for-managers/junior-mobile-view.jpg`) as an eager LCP image until the user clicks `"Watch 12s overview"` (`HERO_MEDIA.video` at `/videos/campaign/executive-ai-brief.mp4`, `videoPoster` at `/videos/campaign/executive-ai-brief-poster.jpg`, `videoActive: false` by default).
6. **`scroll-padding-top: 4.5rem`** on `html` keeps anchored sections clear of the fixed navbar.
7. **Programs:** `TRAINING_PROGRAMS` entries with `featured: true` render as large syllabus cards; each has its own `waText` for the WhatsApp CTA.

## Adding new content/data

1. Add/update the interface in `src/types/index.ts`
2. Add the data in `src/data.ts` (all copy lives here — edit copy in this one file)
3. Build the section in `src/components/sections/`
4. Wire it into `src/pages/HomePage.tsx` (and `NAV_LINKS` in `data.ts` if it deserves a nav entry)
5. For standalone SEO pages, add the HTML under `public/field-notes/`, `public/locations/` or `public/services/`, add the URL to `public/sitemap.xml`, update the expected page count in `scripts/check-seo.mjs`, and link the page from `FIELD_NOTES` or the footer. Keep location pages honest — list districts as coverage, not as physical offices.

## Adding media — events gallery (drop photos here)

Drop photos into `public/images/events/<event>/` and update `imagePaths` in `EVENTS` (first path is the wide lead photo) (`src/data.ts`). Missing files auto-show placeholders — the site never breaks on missing images.

| Folder | Event / Type | Files |
|--------|--------------|-------|
| `public/images/events/prakriti-resource-center/` | **Prakriti Resource Center** | `training-front-right.jpeg`, `teaching-trainer-and-trainee.jpeg`, `trainees-reading-board.jpeg`, `trainee-asking-question.jpeg` |
| `public/images/events/ime-group/` | **IME Group** | `group-image.jpg`, `session.jpg`, `certification.jpg`, `training-back-view.jpg`, `certification-female-participants.jpg` |
| `public/images/events/nist-higher-education/` | **NIST Higher Education Faculty** | `group-photo.jpeg`, `session.jpeg`, `session-board.jpeg`, `college-leadership.jpeg`, `certificates/*.jpeg` |
| `public/videos/feedback/` | **Participant feedback clips** | `prc-feedback.mp4`, `prc-participant-1..4.mp4`, `dr-nava-raj-heka.mp4`, `dr-deelip-raj-pandey.mp4`, `dr-sudeep-kc.mp4`, `nitesh-kumar-patel.mp4` (+ `*-poster.jpg`) |
| `public/videos/campaign/` & `public/images/campaign/` | **Program & campaign media** | `ai-for-managers-intro.mp4`, `executive-ai-brief.mp4`, `leadership-ai-clip.mp4`, `natds-overview-vertical.mp4` (+ `*-poster.jpg`); `ai-for-managers-card.jpg`, `ai-for-managers-banner.jpg` |

Hero poster (default eager LCP image): `/images/field-notes/ai-prompts-for-managers/junior-mobile-view.jpg` (`HERO_MEDIA.videoActive = false` by default; optional `"Watch 12s overview"` button loads `/videos/campaign/executive-ai-brief.mp4`).

**Add a new event:** copy an `EVENTS` block in `src/data.ts`, create the folder under `public/images/events/`, adjust `src/components/sections/Work.tsx` if you want a different layout.

Other planned assets:

| Asset | Where it appears | Reference |
|-------|------------------|-----------|
| Open Graph share image | Social sharing | `public/images/og-image.png` (exists as placeholder) |
| Logo | Navbar (emblem + NATDS wordmark via `Wordmark.tsx`), footer (full logo), JSON-LD | Source: `brand/logo-source.png` (transparent, 1254px, not deployed). Derived: `public/brand/emblem.webp` (circle only), `public/brand/logo-full.webp` (emblem + text), `public/logo.png` (512px) |
| Favicon | Browser | `public/favicon.png` (180px emblem) |

## Certificate verification system

Three standalone static pages (no React, no server — served from `public/`):

| URL | File | Purpose |
|-----|------|---------|
| `/verify/` | `public/verify/index.html` | Public lookup: enter certificate ID → valid / revoked / no record. Never shows emails. Rate-limited (10 tries / 5 min, localStorage). |
| `/admin/` | `public/admin/index.html` | Password-gated viewer (`noindex`): decrypted records incl. emails, ID generator, edit instructions. Password stored only as SHA-256. Cloudflare Access recommended on top. |
| `/certificate/?id=…` | `public/certificate/index.html` | Copy of `NATDS – Certificate of Completion.html` (repo root) + QR → `/verify/?id=…`, fills name/programme/date/ID from the records. |

**Data flow:** edit `verify/records.json` (**gitignored plaintext — never commit**) → `node scripts/encrypt-records.mjs` → regenerates `public/verify/records.dat` (AES-256-GCM) + `public/verify/key.js`. Commit both generated files. The key ships to the browser: it protects the repo from scraping, **not** site visitors — real protection needs a server-side verifier.

**Email sending runbook:** `outbox/EMAIL-SEND-APPROACH.md` (local/gitignored) records the Gmail SMTP flow, `.eml` format, masked-link decision, recipients and sent log. Not committed — recreate it when bootstrapping a new batch.

- `key.js` also carries `NATDS_VERIFY_VERSION` (hash of the generated blob); pages fetch `/verify/records.dat?v=<version>` so the 10-minute Pages cache never serves stale records. Regenerating records bumps it automatically.
- Shared logic (ID format, lookup, rate limit, encrypt/decrypt) lives in `public/verify/records-lib.js` — loaded by the pages and by `scripts/encrypt-records.mjs`.
- ID scheme: `NATDS-<PROG>-<YYBbatch>-<SEQ4>-<check>`; check char = mod-36 (`checkChar()`), reproduces the printed sample `NATDS-AIM-26B1-0001-W`. Lookup is **exact match only** — check chars are never validated, so legacy printed certs keep working.
- `NAV_LINKS` entries with `href` render as plain page links (navbar, footer) instead of smooth-scroll.
- `robots.txt` disallows `/admin/`; `/verify/` is in the sitemap (page count in `scripts/check-seo.mjs` must match).

## Deployment

Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) builds, type-checks, copies `CNAME` into `dist/`, and deploys to GitHub Pages → `natds.safalai.com.np` (domain via `CNAME` + Pages custom domain setting).

> GitHub Pages settings: **Source = GitHub Actions**. DNS: CNAME record `natds` → `Ramtamang-2058.github.io`.
