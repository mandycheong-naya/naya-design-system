# Changelog

## 1.7.0

- The design system now covers the Admin Portal as well as the Worker App. It is still one repository and one Design Skill, with one brand, one set of tokens and one set of design principles.
- The skill first decides which product a screen is for, then uses that product's guidelines, layouts, components and review widths.
- Separate guidelines: mobile for the Worker App and desktop for the Admin Portal.
- New Admin Portal components, based on the PH Admin Portal: sidebar, page header, tabs with counts, dashboard numbers, work queue, data table, filters, pagination, record details, form and review dialogs. Buttons, fields, cards, pills and the rest are the shared ones.
- Five desktop page layouts, a good and a bad desktop example for every design principle, and six PH Admin Portal screens.
- The showcase has separate Worker App and Admin Portal sections.
- Three new tokens: `text-page`, `size-sidebar` and `size-content`. No existing token, class or Worker App design changed.

## 1.6.0

- Design principles: eight rules for how a screen should look, from one clear focus to few cards and one shadow. Each has the faults to avoid, a review question, and a good and a bad example.
- Design review: Claude and Codex must now look at the rendered design, check it against every principle and correct what they find before they show it.
- The showcase has two new pages, Design principles, and Do's and Don'ts.
- Nothing about the brand, tokens or components changed.

## 1.5.0

- Simpler install: one short set of steps covers Claude Pro, Claude Team and Claude Code, and one covers Codex. No commands, ZIP file or GitHub account.
- Three separate guides: Quick Start, Developer and Maintenance. They replace the long README, `docs/updates.md`, `docs/showcase.md` and `CONTRIBUTING.md`, and are all in the showcase.
- The npm command no longer needs a release on GitHub. The old one pointed to a release that didn't exist.

## 1.4.1

- The PH Worker App prototype now uses the same font and colours as 1.4.0, so the list of differences names only IND.

## 1.4.0

- Inter is now the only font. DM Sans is gone from large amounts and numbers, so pages no longer need to load it. The token `font-display` still works and now gives Inter.
- Text, divider, canvas and progress colours follow the NAYA brand guide: `ink` #0b1c34, `muted` #47586e, `border` #e3eaf3, `surface` #f4f7fb, `brand-green` #2cc06e. Shadows use the new navy.
- App screens retaken with this font and these colours. The prototypes themselves are unchanged.

## 1.3.0

- The Design Skill now also installs in OpenAI Codex. Claude and Codex read the same skill folder, so there is one skill to maintain.
- The build checks the skill against the open Agent Skills standard, and that both platforms point to the same folder and version.
- The component and pattern examples now live only in the skill, in `references/components.md` and `references/patterns.md`. The copies in `docs/` are gone.

## 1.2.0

- White logo for blue backgrounds, `naya-logo-white.png`. It replaces the white box behind the colour logo.

## 1.1.1

- PH app screens retaken: the phone's status bar and the header are now one continuous blue. They are also sharper, and shown without the demo's phone frame, like the IND screens.
- New layout rule: the status bar always continues the colour of the header or top bar below it.

## 1.1.0

- Showcase website, built from this repository: foundations, live components, playground, states, mobile patterns, app screens, install steps and this changelog. It replaces the component gallery file.
- Loading state for buttons and cards, taken from the IND Worker App: `aria-busy="true"` with `naya-spinner` and the `loader-circle` icon.
- Mobile layout patterns in `docs/patterns.md`, also included in the Design Skill.
- More examples for each component. No existing class or token changed.

## 1.0.0

First release: Design Skill, design tokens, UI components, icons, logo and visual references, taken from the IND Worker App and the restyled PH Worker App.
