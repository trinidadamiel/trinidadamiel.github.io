# Design System: trinidadamiel.github.io

This document records the design system built for Aim Trinidad's single-page Growth and GTM portfolio.

## Direction & Surface Mode

- **Mode:** Experience (single-page personal portfolio). The work leads; chrome recedes.
- **Layout:** Nim-inspired narrow reading column (`--measure: 38rem`, 608px) centered with equal left and right edges, generous vertical breathing room, and zero multi-page navigation.
- **Atmosphere:** Warm non-black dark mode built around Deep Pine grounds and Persimmon interactive accents.

## Color Palette (Deep Pine + Persimmon)

All surface, ink, and accent tokens live on `:root` (`[data-palette="pine"]`) in `styles.css`. Every text pairing passes WCAG AA contrast (`>= 4.5:1`) on both the ground and card surfaces.

| Token | Value | Role | Contrast on `#111915` / `#17221C` |
| --- | --- | --- | --- |
| `--bg` | `#111915` | Page ground | Base |
| `--surface` | `#17221C` | Resting card and pill fill | Surface |
| `--surface-stage` | `#131D17` | Recessed proof preview frame inside cards and detail sheets | Inset surface |
| `--surface-elevated` | `#1D2B24` | Card hover surface and modal detail sheet panel | Elevated surface |
| `--ink` | `#EFEAE0` | Primary headings and lead text | 14.92:1 / 13.66:1 |
| `--ink-muted` | `#A9A69B` | Body paragraphs, card descriptions, secondary labels | 7.34:1 / 6.72:1 |
| `--ink-dim` | `#94968C` | Dates, counters, location cue, scope metadata | 5.96:1 / 5.46:1 |
| `--accent` | `#DF7B4A` | Italic hero emphasis, primary Email pill, active dots, focus ring | 6.02:1 / 5.51:1 |
| `--accent-hover` | `#EE8C5B` | Hover accent and active badge ink | 7.27:1 / 6.66:1 |
| `--accent-soft` | `rgba(223, 123, 74, 0.14)` | Active status badge wash and copied-state pill fill | Tint |
| `--accent-ink` | `#111915` | Ink on solid Persimmon controls | 6.02:1 on `#DF7B4A` |
| `--border` | `rgba(239, 234, 224, 0.11)` | Resting hairline borders and dividers | Hairline |
| `--border-strong` | `rgba(239, 234, 224, 0.18)` | Dialog border and hovered stage hairline | Strong hairline |
| `--border-hover` | `rgba(223, 123, 74, 0.42)` | Card, pill, and button hover border | Interactive border |

Browser surfaces are themed from the same tokens: `color-scheme: dark`, Persimmon `::selection`, `caret-color: var(--accent)`, `2px solid var(--accent)` focus rings with `3px` offset, and subtle Deep Pine thin scrollbars.

## Typography

Strictly two Google Fonts are loaded. Zero monospace fonts are used anywhere.

- **Display / Editorial Serif (`--font-serif`):** `Newsreader` (optical sizing `6..72`, weights `400..500`, upright and true italic).
  - Wordmark: `1.35rem`, `-0.015em` tracking.
  - Hero lead (`h1`): `clamp(1.5rem, 3.4vw, 1.84rem)`, `1.36` line-height, `-0.018em` tracking, true italic Persimmon emphasis on `<em>the audience</em>`.
  - Section headings (`h2`): `1.25rem`, `1.3` line-height.
  - Card titles (`h3`): `1.15rem`, `1.25` line-height.
  - Sheet title: `clamp(1.5rem, 3.6vw, 1.8rem)`, `1.2` line-height.
- **Body / UI / Metadata Sans (`--font-sans`):** `DM Sans` (optical sizing `9..40`, weights `400..600`).
  - Supporting copy and descriptions: `0.875rem` to `0.965rem`, `1.5` to `1.65` line-height.
  - Dates, counters (`1 / 4`), proof preview rows, and numeric labels apply `.tabular` (`font-variant-numeric: tabular-nums`).

## Spacing, Elevation & Radii

- **Measure:** `min(100% - 2.5rem, 38rem)` on desktop/tablet; `min(100% - 2rem, 38rem)` below `560px`; `calc(100% - 1.5rem)` below `360px`.
- **Section cadence:** `clamp(3.25rem, 7vw, 4.25rem)` between major sections; headings sit closer to their content (`1.25rem`) than to the preceding section.
- **Elevation:** Page cards use hairline borders only (no wide resting drop shadows). Only the floating `<dialog>` detail sheet uses an offset shadow (`0 24px 64px rgba(5, 9, 7, 0.58)`) over a blurred dark backdrop (`rgba(8, 12, 10, 0.72)`).
- **Radii:** Cards `14px`, inset preview stages `10px`, detail sheet `16px`, interactive pills and status badges `999px`.

## Components & Sections

1. **Quiet Header:** Name (`Aim Trinidad`) + role subtitle (`Growth & GTM`) on the left, subtle Persimmon dot + `Canada | PT / ET` on the right. Stacks cleanly below `560px`.
2. **Short Intro:** One-sentence Newsreader lead plus a two-sentence plain-spoken DM Sans background paragraph.
3. **Live Builds (Two-Column Grid):** Two semantic `<a>` cards (Alltus County Account Briefs and GTM Engine) linking directly to the live pages with `target="_blank"` and `rel="noopener noreferrer"`. They share the Selected Work card style: hairline border, hover lift, recessed `.card-stage` proof rows with wrapped DM Sans tabular text, Newsreader title, active status badge (`Live page` or `Live app`), one-line summary, and an external arrow cue at the bottom. Collapses to 1 column below `560px`.
4. **Selected Work (2x2 Grid):** Four semantic `<button>` cards (Kameleoon, Muck Rack, Vanta, Jobber) collapsing to 1 column below `560px`. Each contains an inset HTML/CSS workflow preview stage, Newsreader title, status badge, 1-line summary, and tabular metadata.
5. **In-Page Detail Sheet (`<dialog>`):** Opens from any work card. Displays full scope, date, status, summary, numbered system steps, signal tags, Prev/Next switching (plus Left/Right arrow keys), and Esc/backdrop dismissal with focus restoration.
6. **Connect:** Availability line plus three `44px` minimum-height pill controls (`Email`, `Copy email` with live-region confirmation, and `GitHub`).
7. **Quiet Footer:** Single hairline-separated line (`Aim Trinidad | Updated Dec 2026`).

## Copy Punctuation

Visible UI copy, metadata, documentation, and the Open Graph card use plain dashes (`-`), pipes (`|`), or commas only. No em dashes, en dashes, or middle dots are used.

## Motion Grammar

All motion respects `@media (prefers-reduced-motion: reduce)` and keeps content visible if JavaScript does not run.

1. **Soft blur-up entrance:** Initial-paint CSS keyframe (`opacity: 0 -> 1`, `translateY: 8px -> 0`, `blur: 4px -> 0`, `520ms cubic-bezier(0.16, 1, 0.3, 1)`) with capped stagger (`0ms` to `240ms`). No scroll-triggered hiding.
2. **Morphing detail sheet:** Native `<dialog>` paired with `document.startViewTransition` (`view-transition-name: active-sheet`, `320ms` ease-out) and a Web Animations API FLIP `getBoundingClientRect()` fallback (`300ms` open, `180ms` close). View transition `ready` and `finished` promises guard both resolve and reject paths so aborted transitions never leave stray view-transition names or console errors.
3. **Magnetic Connect pills:** Active only on `@media (pointer: fine)` and standard motion preference; shifts pills up to `+-6px` toward the pointer on `pointermove` and eases back on `pointerleave` (`180ms`).
4. **Live Build card cue:** Card hover or keyboard focus lifts the card `2px`, tints the title and external arrow in Persimmon hover ink, and nudges the arrow `2px` up and right. Reduced motion keeps the state change without the transforms.
