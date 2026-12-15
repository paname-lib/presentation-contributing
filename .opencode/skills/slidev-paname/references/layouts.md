# theme-paname layouts — slots and options

> ⚠️ **Silent slot drops**: a block whose name does not match one of the layout's slots
> is **dropped without any error** — the slide renders with only its title. Always match
> block names to the layout below.

## `cover` — title slide

Baseline logo top-left, full-width band, title/subtitle, institutions row at the bottom.

```md
---
layout: cover
---
# Titre de la présentation
Sous-titre
```

Options: `cover: white` (default) or `cover: carbone` (dark background, white logo,
institution logos on white chips).

## `end` — closing slide

Same dressing as `cover`; default content "Merci de votre attention".

```md
---
layout: end
---
# Merci de votre attention
Contact – lien informations
```

## `default` — standard slide

Title in flow, content below. Level-1 bullets get a figue square, level 2 a grey dash,
level 3 a grey dot. `**bold**` renders figue.

```md
---
layout: default
---
# Titre

- Niveau 1 : carré figue
  - Niveau 2 : tiret gris
    - Niveau 3 : point gris
- `code inline` (Inconsolata)
```

## `two-cols-header` — header + two columns

Slots: `::left::`, `::right::` **only** (not `::a::`/`::b::`).

```md
---
layout: two-cols-header
---
# Titre

::left::
## Sous-titre gauche
- contenu

::right::
## Sous-titre droit
- contenu
```

## `comparison` — 2×2 card grid

Slots: `::a::`, `::b::`, `::c::`, `::d::` **only**. 2×2 grid, or 2×1 with only a+b.
Card header squares: a=figue, b=mousse, c=curry, d=carbone. Use for parallel items.

```md
---
layout: comparison
---
# Titre

::a::
## En-tête
- contenu

::b::
## En-tête
- contenu

::c::
## En-tête

::d::
## En-tête
```

## `highlight` — key message box

Everything below the title sits in a single figue-tinted box.

```md
---
layout: highlight
---
# Titre
- Message clé
  - Détail
```

## `section` — section divider

Big number (auto-incremented across `section` slides) + title.

```md
---
layout: section
number: 2          # optional (default: automatic), false to hide
color: mousse      # optional: figue | mousse | curry | carbone | any CSS colour (default figue)
---
# Titre de la partie
Sous-titre facultatif
```

## `title-only` — title + free zone

Title, then a free area for diagrams, images, tables. Add `class="paname-text"` to a
block to get theme text styling.

```md
---
layout: title-only
---
# Titre

<div class="paname-text">
  - contenu
</div>
```

## `blank` — free canvas

No title; full canvas plus the footer.

```md
---
layout: blank
---
<custom HTML / Vue>
```

## Footer (all content slides)

PANAME wordmark bottom-left; page number bottom-right (figue).
`themeConfig.footer` adds a footer line (e.g. date – author); `slideNumber: false`
hides the page number. Both also work per slide.
