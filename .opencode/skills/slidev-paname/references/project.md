# Creating a new PANAME deck project

Every deck is a self-contained folder in the **repo root** (e.g. `my-deck/`)
that references the shared theme `./themes/theme-paname`.

## Node.js >= 22.12.0

Slidev 53's dependency chains need **Node.js >= 22.12.0** (`node -v`): on
Node 18, `string-width` 8.x fails (the `/v` regex flag) and fresh installs can
pull an incompatible `rolldown`. If your system Node is older, install a
current Node (nvm, mise, …) and make sure it is on the `PATH` for both
`npm install` (the root `playwright-chromium` postinstall needs Node >= 20)
and running Slidev.

## Scaffold

1. Copy the starter at the repo root: `cp -r starter my-deck`.
2. Keep the **`overrides`** in `my-deck/package.json` so the install resolves
   the proven `vite 8.3.8` / `rolldown 1.2.19` pair (a fresh install without them
   pulls `vite 8.4.x` + `rolldown 1.3.x`, which crash with
   `chunk.trackExternalMemory is not a function`):

```json
{
  "name": "paname-deck",
  "version": "1.0.0",
  "description": "Deck PANAME",
  "scripts": {
    "dev": "slidev slides.md",
    "build": "slidev build slides.md",
    "export": "slidev export slides.md"
  },
  "license": "ISC",
  "devDependencies": {
    "@slidev/cli": "^53.1.0"
  },
  "overrides": {
    "vite": "8.3.8",
    "rolldown": "1.2.19"
  }
}
```

3. Edit `my-deck/slides.md` (the starter already contains a deck exercising
   the main layouts) — keep `theme: ./themes/theme-paname`:

```md
---
theme: ./themes/theme-paname
title: PANAME
info: |
  Privacy Auditing of AI Models.
themeConfig:
  footer: 27 Novembre 2026 – réunion PANAME
  cover: white
layout: cover
---

# PANAME

Privacy Auditing of AI Models

---
layout: section
---

# 1. Première partie
Sous-titre

---
layout: default
---

# Slide de contenu

- Un point
  - Détail

---
layout: two-cols-header
---

# Deux colonnes

::left::
## Gauche

- contenu

::right::
## Droite

- contenu

---
layout: comparison
---

# Comparaison

::a::
## A

- contenu

::b::
## B

- contenu

---
layout: end
---

# Merci de votre attention
```

4. `npm install` in the deck folder, and once at the repo root
   (provides `playwright-chromium` for exports).

## Commands

```bash
npm run dev      # dev server on http://localhost:3030
npm run build    # static SPA in dist/ (shareable)
npm run export   # PDF (playwright-chromium resolved from the repo root node_modules)
```

## Verification

- After export, the PDF must exist in the deck folder.
- Dump pages to check content (especially after slot changes):

```bash
pdftotext -f 3 -l 3 Nom_du_deck.pdf -
```

- A slide that shows **only its title** in the PDF has a block-name/slot mismatch —
  fix the block names, re-export, and re-check.
- A **completely blank** slide usually means a component error in the layout
  (e.g. a missing `import { computed } from 'vue'` in a theme layout — theme layout
  scripts do not get Slidev's auto-imports).
- Re-export after every content edit: only the dev server HMRs; the PDF stays stale.

## Changing the cover style

- Whole deck: `themeConfig.cover: white | carbone` in the headmatter.
- One slide only: `cover: carbone` in that slide's frontmatter (wins over themeConfig).
