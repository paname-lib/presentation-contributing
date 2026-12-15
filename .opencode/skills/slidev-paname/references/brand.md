# PANAME brand chart (from `paname_logo/Paname_charte.pdf`)

## The project

La CNIL, l'ANSSI, le PEReN et le projet IPoP du PEPR Cybersécurité piloté par Inria ont
lancé en juin 2025 le projet **PANAME** (*Privacy Auditing of AI Models*). Il vise à
développer un outil pour auditer la confidentialité des modèles d'IA : une librairie
permettant de réaliser des tests d'extraction et/ou de réidentification de données sur
les modèles d'IA.

## Colours

The logo's main colour is **Carbone**, complemented by accents of green, violet and
yellow-orange. **Figue** may be used for titles or text. **Blanc** is used for the logo
in negative on some supports.

| Name | Hex | RGB | CMYK |
|------|-----|-----|------|
| Carbone | `#1e1d1d` | 30, 29, 29 | — |
| Figue (violet) | `#7f47dd` | 127, 71, 221 | 74, 76, 0, 0 |
| Mousse (green) | `#88a80d` | 136, 168, 13 | 55, 15, 100, 2 |
| Curry (yellow-orange) | `#fbae17` | 251, 174, 23 | 0, 37, 91, 0 |
| Blanc | `#ffffff` | 255, 255, 255 | 0, 0, 0, 0 |

Hex values verified against the logo SVG fills in `paname_logo/Paname_svg/`.

## Logos

The logo does not use a typeface for the wordmark. The **baseline**
("Privacy Auditing of AI Models") uses **Inconsolata SemiBold**
(`paname_logo/Police Inconsolata/Inconsolata-SemiBold.ttf`).

Source files (do not edit):

| File | Content |
|------|---------|
| `paname_logo/Paname_svg/Paname_rvb.svg` | icon + PANAME wordmark, full colour |
| `paname_logo/Paname_svg/Paname_noir.svg` / `Paname_blanc.svg` | wordmark in carbone / white (negative) |
| `paname_logo/Paname_svg/Paname_baseline_rvb.svg` (+ noir/blanc) | icon + wordmark + baseline |
| `paname_logo/Paname_png/…` | PNG versions of the above |

Theme copies live in `themes/theme-paname/assets/`:
`paname-wordmark-{rvb,noir,blanc}.svg`, `paname-baseline-{rvb,noir,blanc}.svg`.

## Institution logos (cover and end slides only)

In chart order: **CNIL, ANSSI, PEReN, Inria**.

| Institution | Source file | Notes |
|-------------|-------------|-------|
| CNIL | `paname_logo/institutions_logo/cnil-logo_rvb.jpg` | blue `#004b9c` on white (JPEG, no transparency) |
| ANSSI | `paname_logo/institutions_logo/Anssi.png` | square emblem, transparent background |
| PEReN | `paname_logo/institutions_logo/peren-logo.png` | black/red/blue on white |
| Inria | `paname_logo/institutions_logo/Inria_logo_fr_rouge.png` | red, transparent background |

Theme copies (trimmed, consistent display) in `themes/theme-paname/assets/`:
`logo-cnil.png`, `logo-anssi.png` (downscaled to 500×500), `logo-peren.png`, `logo-inria.png`.

## Usage rules (charte)

- The logo must be **visible** and must not **overlap** any other element.
- Contrast: the logo must meet the standard 3:1 contrast to stay readable.
- **Do not** deform/stretch, apply effects, or change the colours.
- Placement and protection zone: keep clear space around the logo.
- The icon ("Extraction") evokes the techniques used to extract personal data from an
  AI model.
