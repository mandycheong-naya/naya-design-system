# NAYA Design System

One shared look for every NAYA product: the Worker App on phones and the Admin Portal on desktop. The Indonesia (IND) and Philippines (PH) teams both take it from here, and both can improve it.

## Start here

| You want to | Read |
|---|---|
| Make NAYA prototypes with Claude or Codex | [Quick Start Guide](docs/quick-start.md): one short install, no coding |
| Use the tokens and components in an app's code | [Developer Guide](docs/developer-guide.md) |
| Change the design system, or manage it for a company | [Maintenance Guide](docs/maintenance-guide.md) |

## What is in it

| What | Where |
|---|---|
| Design Skill for Claude and Codex, one for both products | `plugins/naya-design/` |
| Design tokens: colours, type, spacing, corners, shadows | `tokens/tokens.json` |
| UI components: shared, Worker App and Admin Portal (`admin-*.css`) | `components/`, ready to use in `dist/` |
| Icons and logo | `icons/`, `brand/` |
| Guidelines: shared, mobile and desktop | `foundations.md`, `mobile.md` and `desktop.md` in `plugins/naya-design/skills/naya-design/references/` |
| IND and PH reference screens | `plugins/naya-design/skills/naya-design/references/screens/` |
| Showcase website, built from the files above | `showcase/` |

The skill works out whether a screen is for the Worker App or the Admin Portal, and uses the guidelines of that one. It covers the look only. Features, rules, currencies and wording stay in each country's own app.

## Where it came from

The values were read from the running IND Worker App prototype and from the approved PH Worker App restyle in Naya PH Demo v3 (December 2026). The text and neutral colours now follow the NAYA brand guide.

The Admin Portal's layout and components come from the PH Admin Portal in the same prototype. They use the shared colours, type, shapes and components, so the portal and the app look like one brand. The prototype itself was not changed.

The IND prototype is only available as a compiled build, so its original React components could not be copied. The components here were rebuilt from the styles of both prototypes. If the IND source code becomes available, its React components can be added.

Icons are from [Lucide](https://lucide.dev) under the ISC license (`icons/LICENSE`).
