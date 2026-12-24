# Foundations

Values are in `../assets/tokens.json`. This page says how to use them.

## Colour

About 60% neutral, 30% white cards and dark text, 10% blue. This balance comes from the IND app's own style rules and is a guide, not a measurement.

| Role | Token | Use |
|---|---|---|
| Action | `color-primary` | Main buttons, links, active navigation |
| Soft action | `color-primary-soft` | Second-level buttons, icon tiles |
| Status | `color-success`, `color-warning`, `color-danger`, each with a `-soft` background | Pills, tiles, notices |
| Brand green | `color-brand-green` | Progress fill, small dots. Not for text or buttons |
| Text | `color-ink`, `color-muted` | Main and secondary text |
| Canvas | `color-surface` | Behind cards. Sign-in and welcome pages use white |

## Type

Inter for everything, including large amounts and numbers.

| Style | Size and weight | Use |
|---|---|---|
| Amount | 30 / 700 | The main number on a summary card |
| Title | 22 / 700 | Page title inside the content |
| Bar title | 17 / 600 | Top bar |
| Section | 15 / 700 | Section header with the blue bar |
| Card title | 15 / 600 | Cards |
| Body | 14 / 400, titles in rows 600 | Text and rows |
| Small | 12 / 400 | Supporting text |
| Micro | 11 / 600 | Pills, navigation labels, capital labels |

Titles use slightly tight letter spacing (-0.025em). Capital labels use wide spacing (0.05em).

## Layout

- Design at 390 px wide. Content sits 16 px from each side.
- 20 px between sections, 8 px between stacked buttons, 12 px between an icon and its text.
- Main tabs: blue app header, content, bottom navigation. Other screens: white top bar with a back button.
- The phone's status bar (time and battery) continues the header: one gradient behind both on a main tab, white above a white top bar. Never a separate shade.
- Order on a main tab: the one thing the person needs now, then shortcuts, then lists.

## Shape and depth

- Cards 22 px, large buttons and inputs 24 px, medium buttons 20 px, small tiles and notices 14 px. Pills, avatars and row icons are round.
- Cards have one soft shadow. Only primary buttons and the centre navigation button are raised further. Do not stack cards with shadows inside other cards.

## Icons

Lucide, 2 px stroke. 16 px in buttons, 18 px in tiles, 20 px in bars, 24 px in the centre navigation button.

## Where the two apps differ

The components use the first value. The other value is still in that app's prototype.

| Item | Here | Other value |
|---|---|---|
| Large button and input height | 54 px (IND) | 52 px (PH) |
| Medium button corner | 20 px (IND) | 22 px (PH) |
| Bottom navigation label | 11 px (PH, easier to read) | 10 px (IND) |
| Summary amount | 30 px (IND) | 32 px (PH) |
| Row icon tile | 40 px (PH) | 36 px (IND) |
| Large amounts and numbers | Inter | DM Sans (both prototypes) |
| Main text, secondary text | `#0b1c34`, `#47586e` (brand guide) | `#0d1b2a`, `#5d6b7b` (both prototypes) |
| Canvas, dividers | `#f4f7fb`, `#e3eaf3` (brand guide) | `#f6f7f9`, `#e2e7ed` (both prototypes) |
| Progress green | `#2cc06e` (brand guide) | `#45c042` (both prototypes) |
| Error text | `#c9303c` (PH, readable contrast) | `#ef4f5a` (IND, kept for borders) |
| Field label | Sentence case (IND) | Small capitals (PH), as `naya-field--caps` |

## Left out on purpose

- Job Score, match score, skill tags and loan demo styles in IND: they belong to IND features, and some still use the older teal and yellow brand.
- Partner branding, such as Singpass, and Google sign-in.
- The other PH portals (agency, employer, insurer, admin). They have not been moved to this look.
