# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Corporate executives, hydropower/energy operators, banking/finance leads, and NGO/INGO directors in Nepal who want practical AI training or custom workflow automation for their teams and book primarily via WhatsApp.
- **Secondary:** Individual managers, academic researchers/faculty, professionals, and students exploring cohorts, reading field notes, browsing the training gallery, or verifying a NATDS certificate.

## Product Purpose

Turn visiting Nepali organisation leaders into direct WhatsApp conversations by proving that NATDS trains teams on their own real reports, deadlines, and workflows—and stays on with SAFAL AI to build software and automation when needed.

## Positioning

Practical, sector-specific AI training and workflow automation grounded in Nepal's real organisations (hydropower, banking, NGOs, research, trade), backed by documented sessions in Kathmandu and nationwide rather than generic chatbot demos.

## Operating Context

- Kathmandu-based, operating nationwide across Nepal; primary business conversations happen directly on WhatsApp (`+977 981-8488715`; AI for Managers intake `+977 974-7887484`).
- Visitors work naturally in Nepali (with technical AI terms often understood in Nepali-English context) and expect effortless switching to full English for formal/international NGO or corporate sharing.
- Mobile-first browsing alongside desktop evaluation; videos must remain `preload="none"` with posters so pages stay fast on variable Nepal connections.

## Capabilities and Constraints

- Static React 19 + Vite + Tailwind CSS v4 + Motion (`motion/react`) deployed to GitHub Pages (`natds.safalai.com.np`).
- Build prerenders `/` plus static HTML for `/training/<slug>/`, `/gallery/`, and `/field-notes/` via `scripts/prerender.mjs`; `/verify/`, `/certificate/`, `/locations/*`, `/services/*`, and `/field-notes/*.html` are standalone static HTML.
- Must pass `npm run lint`, `npm run build`, and `npm run check:seo` (22 sitemap URLs, canonical/OG/JSON-LD/H1 checks, static `/training/` pages without homepage bundle mount).
- Bilingual requirement: **Natural Devanagari Nepali with clear English AI/tech terms where clearer (default) + instant switchable English**, across UI and standalone pages, without breaking SEO or prerendered static output.
- Privacy: participant names may appear in gallery/records; participant emails must never be published.
- Real engagements only: never invent client names, metrics, or testimonials.

## Brand Commitments

- **Name & Mark:** NATDS — Nepal AI & Tech Digital Solution, circular emblem (`/brand/emblem.webp`), full logo (`/brand/logo-full.webp`).
- **Proof Assets:** Real photography and participant feedback videos from IME Group, Prakriti Resource Center, and NIST Higher Education.
- **Contact:** WhatsApp-first (`+977 981-8488715` global; `+977 974-7887484` AI for Managers) and `info@safalai.com.np` / Kathmandu.
- **Visual Direction:** Full visual-system replacement allowed and requested (replace incumbent colors, typography, layout structure, and hero composition while keeping product truth and assets).

## Evidence on Hand

- `public/images/events/` (`ime-group`, `prakriti-resource-center`, `nist-higher-education`)
- `public/videos/feedback/` & `public/videos/campaign/`
- 5 training pages (`TRAINING_PAGES`) & 4 programs (`TRAINING_PROGRAMS`)
- 9 field-note articles (`FIELD_NOTES` + `public/field-notes/*.html`)
- Certificate verification system (`public/verify/`, `public/certificate/`)

## Product Principles

1. Proof in the room before promises—real sessions, real participants, and verifiable certificates lead.
2. Nepali-first clarity with instant English switching—natural language without stiff translationese.
3. Sector reality over generic AI hype—every example ties to real operational bottlenecks in Nepal.
4. One direct human action—WhatsApp with pre-filled context, zero forms-into-a-void friction.
5. Fast and tactile on phones and laptops alike—lightweight media, instant feedback, zero layout shift.

## Accessibility & Inclusion

- WCAG AA contrast across all light and dark surfaces and Devanagari/Latin text.
- Full keyboard navigation, visible focus, `prefers-reduced-motion` alternatives, and minimum 44px touch targets.
- Crisp rendering of both Devanagari (Nepali) and Latin (English) scripts without font-fallback jarring.
