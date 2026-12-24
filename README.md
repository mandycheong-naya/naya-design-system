# NAYA Design System

One shared look for the NAYA worker apps. The Indonesia (IND) and Philippines (PH) teams both take it from here, and both can improve it.

| What | Where | For |
|---|---|---|
| Design Skill | `plugins/naya-design/` | Anyone who designs or builds NAYA screens with Claude or Codex |
| Design tokens | `tokens/tokens.json` | Colours, type, spacing, corners, shadows |
| UI components | `components/`, ready to use in `dist/` | Developers and prototype builders |
| Icons and logo | `icons/`, `brand/` | Everyone |
| Showcase website | Built from `showcase/` and the files above ([about it](docs/showcase.md)) | Everyone: see and try everything in a browser |
| Visual references | `plugins/naya-design/skills/naya-design/references/screens/` | Real IND and PH screens |

It covers the look only. Features, rules, currencies and wording stay in each country's own app.

You need read access to this private repository. Ask the repository owner to add you.

## Use the Design Skill

There is one skill, and it works in Claude Code and in OpenAI Codex. Both install the same folder from this repository, including the tokens, components, icons and screens, so neither needs the other. Follow the steps for the tool you use. Updates then come from this repository ([how updates work](docs/updates.md)).

Your computer must be able to open this repository on GitHub. If it can't, run `gh auth login`, then `gh auth setup-git`.

### Claude Code

Install, inside Claude Code:

```
/plugin marketplace add mandycheong-naya/naya-design-system
/plugin install naya-design@naya-design-system
```

Then open `/plugin`, go to **Marketplaces**, select `naya-design-system`, and turn on auto-update.

Use it by asking for a NAYA screen, or by name:

> /naya-design:naya-design Build the "Add bank account" screen for the PH worker app.

To update right away, run this in a terminal, then restart Claude Code:

```
claude plugin marketplace update naya-design-system
claude plugin update naya-design@naya-design-system
```

### Codex

Install, in a terminal:

```
codex plugin marketplace add mandycheong-naya/naya-design-system
codex plugin add naya-design@naya-design-system
```

Then start a new Codex session. Always name the skill in Codex, because Codex sees only its name until it is opened:

> $naya-design:naya-design Build the "Add bank account" screen for the PH worker app.

To update right away, then start a new session:

```
codex plugin marketplace upgrade naya-design-system
```

### Make it automatic in an app's own repository

Add this line to `CLAUDE.md` for Claude Code, and to `AGENTS.md` for Codex. Each person still installs the skill once.

```
For any screen, component or style work, use the naya-design:naya-design skill.
```

### For a whole organisation

| You have | An admin does this once | Then |
|---|---|---|
| Claude Team or Enterprise | [Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills?tab=inventory) > **Add** > **Sync from GitHub**, choose `mandycheong-naya/naya-design-system`, and leave **Sync automatically** on | Everyone gets the skill in Claude on web and desktop, without a GitHub account |
| A ChatGPT workspace | **Admin** > **Plugins** > **Add** > **Import marketplace**, and enter this repository's address | The workspace gets the plugin, and it syncs daily |

## Use the components

The components are plain HTML and CSS, so they work with any framework. Examples to copy are in [components.md](plugins/naya-design/skills/naya-design/references/components.md).

Load the fonts in every project:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=DM+Sans:wght@400;500;700&display=swap">
```

### In a project with npm

```
npm install "git+ssh://git@github.com/mandycheong-naya/naya-design-system.git#v1.3.0"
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
