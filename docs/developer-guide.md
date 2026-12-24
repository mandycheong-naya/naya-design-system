# Developer Guide

For people who write code. To design with AI only, the [Quick Start Guide](quick-start.md) is enough.

## Install the skill from a terminal

This needs `git`. Don't combine it with the install in the Quick Start Guide: Claude Code would then have two copies and use this one.

### Claude Code

```
claude plugin install naya-design --marketplace mandycheong-naya/naya-design-system
```

This needs Claude Code 2.1.292 or newer. Updates are off until you turn them on: run `/plugin`, open **Marketplaces**, select `naya-design-system` and turn on auto-update. To update right away, then restart Claude Code:

```
claude plugin marketplace update naya-design-system
claude plugin update naya-design@naya-design-system
```

### Codex

```
codex plugin marketplace add mandycheong-naya/naya-design-system
codex plugin add naya-design@naya-design-system
```

Then start a new session. Codex updates the skill when it starts. `codex exec` doesn't, so run this first in scripts:

```
codex plugin marketplace upgrade naya-design-system
```

### Use it in every session of a project

Add this line to `CLAUDE.md` for Claude Code, and to `AGENTS.md` for Codex. Each person still installs the skill once.

```
For any screen, component or style work, use the naya-design:naya-design skill.
```

## Use the components

The components are plain HTML and CSS, so they work with any framework. Examples to copy are in [components.md](../plugins/naya-design/skills/naya-design/references/components.md), and for the Admin Portal also in [admin-components.md](../plugins/naya-design/skills/naya-design/references/admin-components.md).

Load the font in every project:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
```

### In a project with npm

```
npm install github:mandycheong-naya/naya-design-system
```

```js
import '@naya/design-system/naya.css';
```

npm keeps the version you installed, so a change here never changes your app by surprise. Run the same command again when you want the newest one.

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

### Admin Portal

The same files hold the Admin Portal's components. Put `naya` on `<body>` and `naya-admin` on the element around the sidebar and the page. Whole pages to copy are in [admin-patterns.md](../plugins/naya-design/skills/naya-design/references/admin-patterns.md).

The parts answer to the width of their container, so the browser must support CSS container queries and `:has()`: Chrome 105, Safari 16 and Firefox 121, or newer.
