# Thème PANAME

Thème Slidev du projet **PANAME** (*Privacy Auditing of AI Models*) — CNIL, ANSSI,
PEReN et projet IPoP du PEPR Cybersécurité piloté par Inria.

Charte d'après `paname_logo/Paname_charte.pdf` : Carbone `#1e1d1d` (couleur principale),
Figue `#7f47dd` (titres et texte), accents Mousse `#88a80d` et Curry `#fbae17`,
Blanc pour le logo en négatif. Baseline du logo en Inconsolata SemiBold.

Le thème est autonome (polices Open Sans + Inconsolata incluses dans `styles/fonts/`,
aucune dépendance npm) : une présentation le référence par chemin relatif.

## Utilisation

Dans l'en-tête de `slides.md` :

```md
---
theme: ../themes/theme-paname
title: Ma présentation PANAME
themeConfig:
  footer: Date – rédacteur
  cover: white   # ou `carbone`
---
```

## Options

| Option (themeConfig / frontmatter de slide) | Valeurs | Défaut | Effet |
| --- | --- | --- | --- |
| `cover` | `white` \| `carbone` | `white` | Fond de la couverture et de la page de fin |
| `footer` | texte | — | Ligne de pied de page (et sous-titre en bas de couverture) |
| `slideNumber` | `true` \| `false` | `true` | Numéro de page en pied de page |
| `number` (layout `section`) | entier \| `false` | auto | Numéro de l'intertitre |
| `color` (layout `section`) | `figue` \| `mousse` \| `curry` \| `carbone` \| couleur CSS | `figue` | Couleur du numéro de l'intertitre |

## Logos

- **Pages de contenu** : logo PANAME (wordmark) seul, en pied de page à gauche.
- **Couverture et page de fin** : logo PANAME baseline en haut à gauche **et** rangée
  des quatre institutions (CNIL, ANSSI, PEReN, Inria) en bas. Sur fond carbone, les
  logos des institutions sont posés sur des chips blancs.

Les logos ne sont ni déformés, ni recolorés (charte) ; le fichier ANSSI est fourni
plein cadre (emblème carré).

## Layouts

| Layout | Description |
| --- | --- |
| `cover` | logo baseline, liseré pleine largeur, grand titre, rangée des institutions |
| `end` | même habillage que la couverture |
| `default` | titre, puis liste |
| `two-cols-header` | deux colonnes (`::left::`, `::right::`) |
| `highlight` | encadré figue très clair sous le titre |
| `comparison` | cartes 2 × 2 (`::a::` à `::d::`), en-tête précédé d'un carré (figue/mousse/curry/carbone) |
| `title-only` | titre, puis zone libre |
| `section` | grand numéro « 01 », « 02 »… en figue |
| `blank` | canevas libre et pied de page |

> ⚠️ Les blocs dont le nom ne correspond pas à un slot du layout (`::left::` vs
> `::a::`…) sont **silencieusement ignorés** : la slide ne montre que son titre, sans erreur.
