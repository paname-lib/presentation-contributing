---
name: slidev-paname
description: Create and present PANAME-branded Slidev decks (Privacy Auditing of AI Models) using the shared theme-paname — PANAME color chart (Carbone/Figue/Mousse/Curry), PANAME logo on content slides, CNIL/ANSSI/PEReN/Inria logos on cover and end slides. Use when building a presentation for the PANAME project or any deck that must follow the PANAME brand chart.
---

# Slidev PANAME — decks à la charte PANAME

Web-based Slidev decks branded for the PANAME project (Privacy Auditing of AI Models),
built on the shared theme `themes/theme-paname` inside this repo.

## Brand Rules (non-negotiable)

- **Content slides (all layouts except `cover` and `end`)**: only the PANAME wordmark logo, small, in the page footer. Never add institution logos on content slides.
- **Cover and end slides**: the PANAME baseline logo (top-left) **and** the row of the four institution logos (CNIL, ANSSI, PEReN, Inria, in chart order) at the bottom. The theme does this automatically via the `cover` and `end` layouts.
- Logos are never deformed, stretched, recolorized, or overlapped by other elements (charte).
- Colours come from the charte only — see [brand](references/brand.md).

## Palette

| Name | Hex | Role |
|------|-----|------|
| Carbone | `#1e1d1d` | main colour, dark cover fill, ink |
| Figue | `#7f47dd` | titles, links, level-1 bullets & numbers (charte: Figue for titles/text) |
| Mousse | `#88a80d` | green accent |
| Curry | `#fbae17` | yellow-orange accent |
| Blanc | `#ffffff` | logo in negative, chips on dark cover |

## Deliverable Preferences (user)

- Prefer a **PDF export** (`slidev export`) for CNIL/internal decks, rebuilt after every content edit — only the dev server HMRs.
- A **static HTML build** (`slidev build` → `dist/`) is the shareable deliverable when the deck must be sent or hosted.
- Verify rendered content with `pdftotext -f N -l N` on the exported PDF after edits.

## Quick Start (new project)

The theme is shared: every deck references `./themes/theme-paname` by relative path.
To create a new deck in the repo root (e.g. `my-deck/`):

1. `cp -r starter my-deck` (the starter ships `package.json` + `slides.md`) — details in [project](references/project.md).
2. `npm install` in the deck folder (provides `@slidev/cli`); run `npm install` once at the repo root too (provides `playwright-chromium` for exports).
3. Set the headmatter (`theme: ./themes/theme-paname`, `title`, `themeConfig.footer`).
4. `npm run dev` (verify at http://localhost:3030), then `npm run export` for the PDF.

**Verify**: after `npm run export`, check the output PDF exists in the deck folder and dump pages with `pdftotext` to confirm no slide lost its content (see the slot pitfall below).

## Headmatter Template

```md
---
theme: ./themes/theme-paname
title: PANAME
info: |
  Une ligne de description du projet.
themeConfig:
  footer: 27 Novembre 2026 – réunion PANAME
  cover: white     # or `carbone` for the dark cover
  slideNumber: true
layout: cover
---
```

`cover`, `footer`, `slideNumber` can also be set per slide in its frontmatter
(per-slide value wins).

## Theme Options

| Option | Values | Default | Where |
|--------|--------|---------|-------|
| `cover` | `white` \| `carbone` | `white` | themeConfig or slide frontmatter |
| `footer` | text | — | themeConfig or slide frontmatter |
| `slideNumber` | `true` \| `false` | `true` | themeConfig or slide frontmatter |
| `number` | int \| `false` | auto | `section` slides |
| `color` | `figue` \| `mousse` \| `curry` \| `carbone` \| CSS colour | `figue` | `section` slides |

## Layouts

| Layout | Purpose | Slots |
|--------|---------|-------|
| `cover` | Title slide — baseline logo + institutions row | default |
| `end` | Closing slide — same dressing as cover | default |
| `default` | Standard slide: title + content | default |
| `two-cols-header` | Header + two columns | `left`, `right` |
| `comparison` | 2×2 card grid (2×1 with only a+b) | `a`, `b`, `c`, `d` |
| `highlight` | Key message in a figue-tinted box | default |
| `section` | Section divider with big number | default |
| `title-only` | Title + free zone (diagrams, images) | default |
| `blank` | Free canvas + footer | default |

⚠️ **Slot pitfall**: blocks whose name does not match a slot of the layout are
**silently dropped** (no error — the slide shows only its title). `two-cols-header`
accepts only `::left::`/`::right::`; `comparison` only `::a::`…`::d::`. When a slide
renders empty, check the block names against the layout first, then re-export and
confirm with `pdftotext`.

Full per-layout documentation: [layouts](references/layouts.md).

## Readability (user preference)

Keep bullets to at most 2 levels. When a slide gets dense (3-level nesting or several
heavy items), split it into several slides; use `comparison` cards for parallel items.

## References

| Topic | Reference |
|-------|-----------|
| Charte details: colours, logo files, usage rules, institutions | [brand](references/brand.md) |
| Per-layout slots and options, with examples | [layouts](references/layouts.md) |
| Project scaffold, headmatter template, export & verification | [project](references/project.md) |

## Prerequisites

- **Node.js >= 22.12.0** (`node -v`), npm.
- `@slidev/cli` in the deck's own `package.json` (see [project](references/project.md)).
- `playwright-chromium` in the repo root devDependencies for PDF/PPTX/PNG export (repo root `package.json`; run `npm install` there once).
- `pdftotext` (poppler-utils) for verification.
