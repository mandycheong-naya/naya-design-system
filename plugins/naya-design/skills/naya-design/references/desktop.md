# Desktop guidelines: Admin Portal

For the portal staff use at a desk, for hours at a time. They compare many records, find the one that needs them, decide, and go to the next. The reference is the PH Admin Portal. Shared colour, type, shape and icon rules are in [foundations.md](foundations.md).

## Layout

- Design at 1280 px wide. Check it at 768 px and 390 px too.
- A 232 px white sidebar on the left, then the page on the light grey surface. The page is at most 1240 px wide and starts at the left, with 24 to 40 px at the sides.
- 24 px between sections, 12 px between a section header and its content, 12 px between number cards.
- Order on a page: page header, tabs, filters, then the table or cards. A dashboard shows its numbers first, then the work that waits.
- Below 900 px the sidebar becomes a row above the page. Below 600 px each table row stacks, with its labels.

## Components

- Medium buttons (44 px) and compact inputs (46 px). Small buttons (36 px) inside a table row and in pagination. No full-width or 54 px buttons.
- One primary button on a page or in a dialog. In a table, only rows that need someone have a blue button.
- Many records are a table, a few of the same subject are list rows, one record is details in a dialog.
- A table column holds one fact. Put a second, quieter one under the name in the first column only, or under a date.
- Show what is late before what is new, and the oldest first.
- Ask before anything that cannot be undone, in the shared dialog. Name the record and what will happen.

## Not from the Worker App

The blue app header, bottom navigation, quick actions, summary card, feature card, form steps, bottom sheet and result circle stay on the phone. A desktop page has no gradient at all.

## Type

The shared sizes, plus one: page titles and dashboard numbers are 26 px, weight 700. Table text is 14 px, and headings and supporting lines are 12 px.

## Where the PH prototype differs

The portal prototype was made before the brand guide and has not been changed. Its layout, order and behaviour are the reference. For the look, use the values here.

| Item | Here | PH Admin Portal prototype |
|---|---|---|
| Font | Inter | Figtree |
| Blue, main text | `#0660dc`, `#0b1c34` | `#0b63e5`, `#0e1a33` |
| Canvas and sidebar | Light grey canvas, white sidebar | White canvas, light grey sidebar |
| Open page in the sidebar | Soft blue, as in the bottom navigation | White with a blue stripe |
| Cards | 22 px corners, soft shadow | 14 px corners, border only |
| Buttons and inputs | Shared medium and compact sizes, round corners | 42 and 44 px, 10 px corners |
| Page title and dashboard numbers | 26 px | 26 and 28 px |
| New rows in a queue | Blue mark at the side | Blue mark and a blue row, so late rows stand out less |
| Pills | No dot | A dot before the text |

The dark bar with demo controls above the portal belongs to the demo, not to the product.

## Start from

`admin-patterns.md` for whole pages, `admin-components.md` and `components.md` for the parts, and the `ph-admin-` screens in `screens/`.
