---
name: NATDS — Alpine Precision Studio
description: Mineral-white surfaces, deep alpine-slate ink, emerald-teal workflow signals, and sindoor crimson CTAs for Nepali-first bilingual AI training and automation.
colors:
  primary: "#C83228"
  primary-deep: "#A0221A"
  teal: "#0D736A"
  teal-soft: "#E3F2EF"
  snow: "#F7F9F8"
  mist: "#EBF1EF"
  surface: "#FFFFFF"
  ink: "#0A191E"
  ink-2: "#3A5056"
  ink-3: "#52676D"
  line: "#D4E0DC"
  line-dark: "#1E363E"
  night: "#0A191E"
  night-2: "#12272F"
  glacier: "#C2DDD8"
  glacier-muted: "#95B8B3"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 750
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.32
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.68
rounded:
  xs: "3px"
  chip: "7px"
  sm: "8px"
  md: "10px"
  card: "12px"
  lg: "14px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "13.6px 22.4px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
---

# Design System: NATDS — Alpine Precision Studio

## Overview
**Creative North Star: "Alpine Precision Studio"**
A calm, authoritative, bilingual-first design system built for Nepali corporate, hydropower, banking, NGO, and research leaders. Surfaces alternate between crisp mineral-white paper and deep alpine-slate bands, anchored by real classroom proof and an interactive Before → After workflow instrument in the opening viewport.

**Key Characteristics:**
- **Nepali-first with instant English switching:** Natural Devanagari Nepali leads by default across React and static pages, paired with a zero-flash `नेपाली | EN` pill toggle.
- **Calm, uncluttered pacing:** Generous vertical breathing room, hairline `1px` borders instead of nested cards, and zero decorative background grids or scroll-reveal fades.
- **Tactile & mobile-native motion:** Sub-300ms `ease-out` transitions (`cubic-bezier(0.23, 1, 0.32, 1)`), `:active` scale press feedback (`0.97`), hover gating for pointer devices, and safe-area respect.

## Colors
Restrained mineral-and-slate neutral grounds paired with one emerald-teal workflow signal and sindoor crimson reserved strictly for primary WhatsApp conversion actions.

### Primary & Signal
- **Sindoor Crimson** (`#C83228`, deep `#A0221A`): Reserved for primary WhatsApp CTAs, active markers, and selection highlights.
- **Alpine Teal** (`#0D736A`, soft `#E3F2EF`): Workflow delta markers, live preview badges, list indicators, and valid certificate states.

### Neutral & Dark Bands
- **Mineral Snow** (`#F7F9F8`): Primary light ground.
- **Glacier Mist** (`#EBF1EF`): Secondary alternating light band.
- **Surface White** (`#FFFFFF`): Elevated cards and workflow instruments.
- **Alpine Slate Ink** (`#0A191E` / secondary `#3A5056` / muted `#52676D`): All light-ground typography clears WCAG AA (`>= 5.2:1` even on Mist).
- **Alpine Night** (`#0A191E` / `#12272F` with Glacier `#C2DDD8` and `#95B8B3`): High-contrast dark studio bands for Sectors and Contact.

## Typography
**Display & Body:** `Schibsted Grotesk` (Latin & tabular numerals) seamlessly paired with `Noto Sans Devanagari` (Devanagari script, weights 400–800) so mixed Nepali-English AI terminology reads at a uniform optical weight.

### Hierarchy
- **Display** (`800`, `2.45rem–4rem`, `line-height: 1.1`, `-0.03em`): Hero and contact headlines.
- **Display Medium** (`750`, `1.75rem–3.4rem`, `line-height: 1.16`, `-0.025em`): Section titles.
- **Display Small** (`700`, `1rem–1.45rem`, `line-height: 1.32`, `-0.015em`): Card titles and directory items (Devanagari-safe `1.32` leading).
- **Body** (`400`, `0.95rem–1.16rem`, `line-height: 1.68–1.75`, max-width `36rem` measure).
- **Numerals** (`.num`, `800`, `font-feature-settings: "tnum" 1`): Sequence markers and phone numbers.

## Layout
`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` container with 12-column grids and `py-20 lg:py-28` section cadence. Inner reading pages (`/training/*`, `/field-notes/*`, `/verify/`) narrow cleanly to `max-w-4xl` / `max-w-5xl` / `660px`.

## Elevation & Depth
Flat tonal layering (`snow` → `mist` → `surface`) separated by `1px` hairlines (`#D4E0DC` on light, `#1E363E` on dark). Only the hero's interactive workflow instrument and floating WhatsApp dock carry soft ambient shadows (`0 24px 60px -34px rgba(10, 25, 30, 0.18)`).

## Shapes
- Controls & inputs: `8px` (`rounded-[8px]`)
- Cards, media & spreads: `10px–14px` (`rounded-[10px]` / `rounded-[14px]`)
- Language switcher, status tags & filter chips: `999px` (`rounded-full`)

## Components
- **Buttons (`.btn`)**: `min-h-[46px]`, `150ms` press feedback (`scale(0.97)` on `:active`), hover gated behind `@media (hover: hover) and (pointer: fine)`.
- **Language Switch (`LangSwitch` / `[data-natds-lang-toggle]`)**: `नेपाली | EN` segmented pill persisted in `localStorage` (`natds-lang`), mirrored via `html[data-lang]` CSS on static pages.
- **Hero Workflow Instrument**: 5-tab interactive preview showing each sector's concrete `Before → After` AI delta and direct WhatsApp action.

## Do's and Don'ts
- **Do** keep Devanagari `line-height >= 1.1` on display and `>= 1.32` on subheadings so vowel signs never clip.
- **Do** keep `preload="none"` + poster facades on all videos.
- **Don't** add eyebrows above headings, nested bordered cards, or `scale(0)` entrances.
- **Don't** attach un-gated `:hover` transforms or `transition: all`.
