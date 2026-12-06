# AGENT-INFO — NATDS training gallery work

Quick context for an AI agent picking up this repo. The canonical project
guide is `AGENTS.md`; this file adds what the recent NIST training/gallery work
needs. Read `AGENTS.md` first, then this.

## What this project is

NATDS — static React + Vite corporate site (`natds.safalai.com.np`). Single-page
homepage plus prerendered static pages (`/training/<slug>/`, `/gallery/`,
`/field-notes/`). No router, no runtime server. Deploy = push `main` → GitHub Actions → Pages.

## Current feature: training gallery

- One static page at `/gallery/` with an album section per organisation/training.
  Each album is anchored (`/gallery/#nist-higher-education` etc.).
- Built from `EVENTS` in `src/data.ts`, rendered by `src/pages/GalleryPage.tsx`.
- Prerendered by `scripts/prerender.mjs` (static HTML — **no React hydration on
  this page**, so interactivity must be native HTML: `<details>/<summary>`, CSS
  hover). Do not rely on `useState`/`onClick` there.
- Album data model (`EventItem` in `src/types/index.ts`):
  - `id`, `title`, `sector`, `location`, `note`, optional `date`, `logo`
  - `imagePaths` (lead = first), optional `videoPaths`
  - `feedback[]` → `{name, src, poster}` (stored proof clips)
  - `certificatePaths[]` (shown 4 at a time + "Show all" `<details>`)
  - `participants[]` (names only)
- Homepage `#work` shows the same `EVENTS` and links to `/gallery/`.
- Sitemap page count is asserted in `scripts/check-seo.mjs` (currently **22**,
  including `/field-notes/`); bump it whenever a sitemap page is added.

## Privacy rules (non-negotiable)

- Participant **names may be public; emails never** appear on the site.
- Emails live only in gitignored storage: `outbox/<batch>/RECIPIENTS.csv`,
  `verify/records.json`.
- Certificate IDs: `NATDS-<PROG>-<YYBbatch>-<SEQ4>-<check>` (`public/verify/records-lib.js`).
  Lookup is exact-match only. Generate after batch code + dates are confirmed.

## Media pipeline

Raw media is gitignored — never commit source photos/videos:

- `nist_higher_education_faculty_ai_for_researcher_training_december/` — staging
- `prc/` — PRC feedback source
- `new_social_media_post/` — social campaign sources

Web-ready output is committed under `public/images/events/<id>/`,
`public/images/campaign/`, `public/videos/feedback/`, and `public/videos/campaign/`:

- `public/images/events/ime-group/`: compressed `.jpg` photos (`group-image.jpg`,
  `session.jpg`, `certification.jpg`, `training-back-view.jpg`,
  `certification-female-participants.jpg`).
- `public/videos/feedback/`: PRC clips (`prc-feedback.mp4`,
  `prc-participant-1.mp4`..`4.mp4` + `*-poster.jpg`) and NIST clips
  (`dr-nava-raj-heka.mp4`, `dr-deelip-raj-pandey.mp4`, `dr-sudeep-kc.mp4`,
  `nitesh-kumar-patel.mp4` + `*-poster.jpg`).
- `public/videos/campaign/`: `ai-for-managers-intro.mp4`,
  `executive-ai-brief.mp4`, `leadership-ai-clip.mp4`,
  `natds-overview-vertical.mp4` (+ `*-poster.jpg`).
- `public/images/campaign/`: `ai-for-managers-card.jpg`,
  `ai-for-managers-banner.jpg`.

Photos (auto-orient is essential — phone shots carry EXIF `Orientation: 6`):

```bash
python3 - <<'PY'
from PIL import Image, ImageOps
im = ImageOps.exif_transpose(Image.open('SRC'))
im = im.convert('RGB'); im.thumbnail((1600,1600), Image.LANCZOS)
im.save('DST.jpeg', 'JPEG', quality=82, optimize=True, progressive=True)
PY
```

Feedback video → streamable MP4 (small, `faststart`, plays on demand):

```bash
ffmpeg -y -i SRC.mov -vf "scale='min(960,iw)':-2" \
  -c:v libx264 -crf 30 -preset medium -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 80k -movflags +faststart public/videos/feedback/NAME.mp4
ffmpeg -y -ss 1 -i SRC.mov -frames:v 1 -vf "scale=720:-2" -q:v 4 \
  public/videos/feedback/NAME-poster.jpg
```

Videos use `preload="none"` + poster = progressive streaming, nothing downloads
until the user presses play. Keep it this way (performance).

## Conventions / gotchas

- Tailwind v4 tokens live in `src/index.css` `@theme`; no `tailwind.config.js`.
- Motion is CSS-only, answers user action, and is disabled under
  `prefers-reduced-motion`. No scroll-reveal fades.
- `.photo-filter` = subtle consistent gallery treatment (saturate/contrast).
- `MediaSlot` renders a placeholder automatically when a file is missing —
  but `check-seo` fails on missing assets referenced by a sitemap page, so only
  list real files in `EVENTS`.
- Org logos: supported via `EventItem.logo`, but none exist yet. Drop files at
  `public/images/events/<id>/logo.png` and set `logo` in `EVENTS`.

## Verify before pushing

```bash
npm run lint        # tsc --noEmit
npm run build       # vite build + prerender
npm run check:seo   # validates 22 pages, links, assets, metadata
```

## Open tasks

1. Emails for 15 of 17 participants (only Deelip + Sarala known).
2. Batch code, exact training dates, and certificate programme label → then
   generate certificate IDs and `verify/records.json`.
3. Confirm/publish social campaign creatives (not yet reviewed).
4. Supply IME / PRC / NIST logos to set `EventItem.logo`.
5. Separate deliverable: 50-page Typst draft paper (source lit-review /
   methodology / data-analysis files not in this repo yet).
