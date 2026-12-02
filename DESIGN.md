## Overview

The marotodiego.com portfolio is styled as a **technical datasheet / instrument panel**. It sells one thing: a freelance Cloud & DevOps architect available to clients worldwide. The visual language borrows from spec sheets, man pages and monitoring consoles — indexed sections, key/value tables, hairline rules, monospaced metadata — without cosplaying a terminal.

The previous iteration was a literal terminal emulator (every section a `diek@portfolio:~$` prompt, green-on-slate, mono everywhere, a card per item). It read as a gimmick, flattened the hierarchy and hurt long-form readability. This version keeps the technical register but earns it through structure instead of costume. **Exactly one terminal flourish remains**: the `$ diek --describe` spec panel in the hero, with a blinking cursor, where it carries real information.

**Key characteristics:**

- Two families from one superfamily: **IBM Plex Sans** for reading (headlines, body), **IBM Plex Mono** for machine-ish metadata (labels, indices, dates, tags, key/value tables).
- One accent: **signal amber** (`--primary`). A second semantic color, `--signal-ok` green, exists only for the "available" status LED.
- Datasheet layout: each section is a 12-col grid — a sticky left column with `NN / LABEL` index + headline, content on the right.
- Rows over cards: lists are rendered as ruled rows (`border-b`) or as tables drawn with the `gap-px bg-border` trick. No card-per-item soup.
- Flat, square, no shadows, no gradients (the hero grid texture is the only background pattern).

## Colors

HSL triplets in `app/globals.css`, consumed as `hsl(var(--token))`. Dark is the default skin.

| Token                | Dark (instrument) | Light (paper) | Use                                                    |
| -------------------- | ----------------- | ------------- | ------------------------------------------------------ |
| `--background`       | `#0c0d0f`         | `#f4f2ee`     | Canvas                                                 |
| `--card`             | `#131519`         | `#fbfaf8`     | Spec panel, engagement cells, contact band, hover fill |
| `--foreground`       | `#e6e4df`         | `#16181c`     | Headlines and primary text                             |
| `--muted-foreground` | `#949aa3`         | `#5c6068`     | Body copy in rows, labels, metadata                    |
| `--border`           | `#272a30`         | `#d5d1ca`     | Every rule and table line                              |
| `--primary`          | `#f2a33a`         | `#984f06`     | Indices, area labels, CTAs, link hover, cursor, focus  |
| `--signal-ok`        | green             | green         | Availability LED only                                  |

Amber over green on purpose: green-on-dark is the developer-portfolio cliché; amber reads as instrument/console/aviation and is distinct. Light-mode amber is darkened to keep ≥ 4.5:1 on paper.

Rules: amber is ink, not fill — the only solid amber surface is the primary CTA ("Start a project"). No per-section tints.

## Typography

| Role             | Family | Size                      | Weight |
| ---------------- | ------ | ------------------------- | ------ |
| Hero headline    | Sans   | `text-4xl` → `text-6xl`   | 600    |
| Section headline | Sans   | `text-3xl` → `text-4xl`   | 600    |
| Item title       | Sans   | `text-lg` / `text-xl`     | 600    |
| Body             | Sans   | `text-base` / `text-lg`   | 400    |
| Section index    | Mono   | `text-xs` uppercase, wide | 400    |
| Labels, tags     | Mono   | `text-xs`                 | 400    |
| Spec table       | Mono   | `13px`                    | 400    |

- Headlines are sentences that say something ("Platforms that hold up under audit."), not file names.
- Uppercase + `tracking-widest` is reserved for mono labels/indices.

## Layout

- `container`: max 1200px, 16px gutter on mobile, 32px from `md`.
- Section rhythm: `py-20 md:py-28`, separated by a single `border-t`.
- `components/section.tsx` renders the shared shell (index, label, headline, intro) and exports `Tags` (mono inline tag list).
- Tables/grids use `gap-px` over `bg-border` so rules are always 1px and need no per-cell border logic.
- Responsive: single column below `lg` for the section shell; inner grids collapse at `sm`/`md`. Nav switches with CSS only (`hidden md:flex` / `md:hidden`), never a JS media hook.

## Page structure

Hero (status LED, positioning, CTAs, `diek --describe` panel, facts strip) → 01 Services → 02 Selected work (+ industries) → 03 Engagement (freelance-only, worldwide, VIES/reverse charge, formats) → 04 Experience → 05 Stack → 06 Open source → 07 Credentials → 08 Contact → Footer.

All copy lives in `lib/content.ts`; keep it in sync with `cv/diegomaroto-cv.pdf`.

## Do / Don't

**Do**

- Keep one accent. Keep amber as ink.
- Prefer ruled rows and tables over boxed cards.
- Use mono only for metadata; long text is always sans.
- Verify both skins for contrast.

**Don't**

- Don't reintroduce shell prompts as section headers — the terminal is a single accent, not the layout.
- Don't add shadows, rounded corners, gradients or glow.
- Don't add claims to `lib/content.ts` that aren't backed by the CV.
