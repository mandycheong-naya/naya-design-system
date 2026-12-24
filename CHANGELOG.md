# Changelog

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
