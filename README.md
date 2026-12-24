# NAYA Design System

One shared look for the NAYA worker apps. The Indonesia (IND) and Philippines (PH) teams both take it from here, and both can improve it.

## Start here

| You want to | Read |
|---|---|
| Make NAYA prototypes with Claude or Codex | [Quick Start Guide](docs/quick-start.md): one short install, no coding |
| Use the tokens and components in an app's code | [Developer Guide](docs/developer-guide.md) |
| Change the design system, or manage it for a company | [Maintenance Guide](docs/maintenance-guide.md) |

## What is in it

| What | Where |
|---|---|
| Design Skill for Claude and Codex | `plugins/naya-design/` |
| Design tokens: colours, type, spacing, corners, shadows | `tokens/tokens.json` |
| UI components | `components/`, ready to use in `dist/` |
| Icons and logo | `icons/`, `brand/` |
| IND and PH reference screens | `plugins/naya-design/skills/naya-design/references/screens/` |
| Showcase website, built from the files above | `showcase/` |

It covers the look only. Features, rules, currencies and wording stay in each country's own app.

## Where it came from

The values were read from the running IND Worker App prototype and from the approved PH Worker App restyle in Naya PH Demo v3 (December 2026). The text and neutral colours now follow the NAYA brand guide.

The IND prototype is only available as a compiled build, so its original React components could not be copied. The components here were rebuilt from the styles of both prototypes. If the IND source code becomes available, its React components can be added.

Icons are from [Lucide](https://lucide.dev) under the ISC license (`icons/LICENSE`).
