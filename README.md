# NAYA Design System

One shared look for the NAYA worker apps. The Indonesia (IND) and Philippines (PH) teams both take it from here, and both can improve it.

| What | Where | For |
|---|---|---|
| Design Skill | `plugins/naya-design/` | Anyone who designs or builds NAYA screens with Claude |
| Design tokens | `tokens/tokens.json` | Colours, type, spacing, corners, shadows |
| UI components | `components/`, ready to use in `dist/` | Developers and prototype builders |
| Icons and logo | `icons/`, `brand/` | Everyone |
| Showcase website | Built from `showcase/` and the files above ([about it](docs/showcase.md)) | Everyone: see and try everything in a browser |
| Visual references | `plugins/naya-design/skills/naya-design/references/screens/` | Real IND and PH screens |

It covers the look only. Features, rules, currencies and wording stay in each country's own app.

You need read access to this private repository. Ask the repository owner to add you.

## Use the Design Skill

Install it once. After that, updates arrive on their own ([how updates work](docs/updates.md)).

### In Claude (web, desktop, Cowork)

On a Claude Team or Enterprise plan, an Owner connects this repository once, and everyone gets the skill:

1. Open [Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills?tab=inventory).
2. Select **Add**, then **Sync from GitHub**, and choose `mandycheong-naya/naya-design-system`.
3. Leave **Sync automatically** on, choose the default access, and select **Create**.

Members don't need GitHub access for this.

### In Claude Code

```
/plugin marketplace add mandycheong-naya/naya-design-system
/plugin install naya-design@naya-design-system
```

Then open `/plugin`, go to **Marketplaces**, select `naya-design-system`, and turn on auto-update.

Your computer must already be signed in to GitHub. If it isn't, run `gh auth login`, then `gh auth setup-git`.

### Then ask Claude

> Use the NAYA design skill to build the "Add bank account" screen for the PH worker app.

> Review this IND screen against the NAYA design skill.

## Use the components

The components are plain HTML and CSS, so they work with any framework. Examples to copy are in [docs/components.md](docs/components.md).

Load the fonts in every project:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=DM+Sans:wght@400;500;700&display=swap">
```

### In a project with npm

```
npm install "git+ssh://git@github.com/mandycheong-naya/naya-design-system.git#v1.1.0"
```

```js
import '@naya/design-system/naya.css';
```

The number after `#v` is the release. Change it when you want a newer one, so an update never changes your app by surprise.

### IND: React with Tailwind and shadcn/ui

The IND prototype already uses these variable names, so load the tokens and the theme after your own styles and keep your React components:

```js
import '@naya/design-system/tokens.css';
import '@naya/design-system/shadcn-theme.css';
```

For new pieces, use `components.css` or follow the same measurements. Icons are the same as `lucide-react`.

### PH: plain HTML and JavaScript

Copy `dist/naya.css` and `dist/icons.svg` into the project, then:

```html
<link rel="stylesheet" href="naya.css">
<body class="naya">
  <button class="naya-btn naya-btn--lg naya-btn--block">
    <svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg> Continue
  </button>
</body>
```

Every class starts with `naya-`, so nothing clashes with the styles already in the PH prototype.

## Improve it

Both teams can propose changes. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Where it came from

The values were read from the running IND Worker App prototype and from the approved PH Worker App restyle in Naya PH Demo v3 (December 2026). Neither prototype was changed.

The IND prototype is only available as a compiled build, so its original React components could not be copied. The components here were rebuilt from the styles of both prototypes. If the IND source code becomes available, its React components can be added.

Icons are from [Lucide](https://lucide.dev) under the ISC license (`icons/LICENSE`).
