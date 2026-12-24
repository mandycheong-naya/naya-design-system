# Maintenance Guide

For the people who change the design system or manage it for a company.

## Change the design system

1. Make a branch.
2. Edit the source files:
   - `tokens/tokens.json` for values
   - `components/*.css` for components, with an example in `references/components.md` in the skill. Mark one that only the Worker App uses with `For: Worker App`. Admin Portal components are in `components/admin-*.css`, with examples in `references/admin-components.md`
   - `references/patterns.md` in the skill for phone layouts, and `references/admin-patterns.md` for desktop pages
   - `references/principles.md` in the skill for design principles, and `references/admin-principles.md` for their desktop examples. After changing an example, run `npm run build` and then `npm run pictures`, which retakes the pictures for the skill and needs Playwright
   - `icons/` for a new icon, as an SVG from Lucide
   - `SKILL.md` and `references/` in `plugins/naya-design/skills/naya-design/` for guidance: `foundations.md` for what both products share, `mobile.md` for the Worker App and `desktop.md` for the Admin Portal
   - `docs/` for these guides
3. Raise the version in `package.json` and add it to `CHANGELOG.md`. People only receive a change when this number changes.
4. Run `npm run build`. It needs Node.js 22 or newer and installs nothing. Never edit `dist/`, `site/`, either `plugin.json`, or the skill's `assets/` by hand.
5. Open `site/index.html`, the showcase website, and check how the change looks.
6. Open a pull request. Ask one person from each country team to review it.

After the merge, the new version reaches everyone as described in [Get updates](quick-start.md#get-updates). There is nothing to send out.

### Version numbers

- `1.0.1`: a fix that changes nothing people would notice
- `1.1.0`: something new, or a visible change to a value
- `2.0.0`: a class or token was removed or renamed

### What belongs here

Add something when both countries can use it. Keep these in each country's own app: features, business rules, currencies, partner names, legal text and translations.

### Worker App, Admin Portal or shared

Use a shared component if one fits, in both products. Add an admin component only for something a phone screen never needs. Colours, type, shapes and principles are shared, so change them in one place and check both products.

## One skill for every tool

| File | Read by | Holds |
|---|---|---|
| `plugins/naya-design/skills/naya-design/` | Claude and Codex | The whole skill, in the open [Agent Skills](https://agentskills.io/specification) format |
| `.claude-plugin/marketplace.json`, `plugins/naya-design/.claude-plugin/plugin.json` | Claude | Name, version and location |
| `.agents/plugins/marketplace.json`, `plugins/naya-design/plugin.json` | Codex | Name, version and location |

The four small files hold no design guidance. `npm run build` writes both `plugin.json` files from the version in `package.json`, and `npm run check` fails if either platform points somewhere else or the skill leaves the standard.

Write guidance once, in the skill folder. Use only the fields of the standard in `SKILL.md`, name files by their path inside the skill, and don't mention a tool or command that exists on only one platform.

## Install it for a whole company

This is optional. It saves each person the Quick Start steps.

| You have | One admin does this once | Updates |
|---|---|---|
| Claude Team or Enterprise | [Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills?tab=inventory) > **Add** > **Sync from GitHub**. Choose this repository, keep **Sync automatically** on, and set **Default access** to **Installed by default**. This needs a private repository, so it isn't possible while this one is public | After each change on `main` |
| A ChatGPT workspace | **Admin** > **Plugins** > **Add** > **Import marketplace**, and enter this repository's address | Daily, or at once with **Sync now** |

## What has been tested

| Install | Result on 24 December 2026 |
|---|---|
| Plugins page in Claude, personal account | Installs. The automatic update has not been seen yet |
| Terminal commands in Claude Code, install and update | Work |
| Terminal commands in Codex, install and update | Work |
| Plugins page in the ChatGPT desktop app | The service behind it works. The buttons have not been tried yet |
| Claude Code receiving the install from the Claude account | Works, seen in Claude Code on the web |
| Claude Team, by a member or an admin | Described by Anthropic, not tried yet |
| ChatGPT workspace import | Described by OpenAI, not tried yet |

## Public or private repository

This repository is public, so that people can install the skill without a GitHub account.

| | Public | Private |
|---|---|---|
| Quick Start steps | Work for everyone, with no GitHub account | Each person needs a GitHub account with access |
| Claude Team install for everyone | Not possible: Claude only syncs private or internal repositories here | Works, and members need no GitHub account |
| Who can see the design system | Anyone | People you add |

## Showcase website

The showcase is made from this repository each time it is built, so a change to the design system appears there without editing the website. `npm run build` writes it to the `site` folder.

| You change | The website shows |
|---|---|
| `tokens/tokens.json` | New colours, type, spacing, corners and shadows, and every component that uses them |
| `references/components.md` in the skill | A page for each `##` heading, with a live preview and code for each example |
| `references/patterns.md` in the skill | The phone layouts |
| `references/admin-components.md` and `references/admin-patterns.md` in the skill | The Admin Portal's components and page layouts |
| `references/mobile.md` and `references/desktop.md` in the skill | The guidelines of each product |
| `references/principles.md` and `references/admin-principles.md` in the skill | The design principles, and the Do's and Don'ts with live examples |
| `icons/` | The icon list |
| `references/screens/` in the skill | The app screens. Name a file `ind-` or `ph-`, then `admin-` for the Admin Portal, then what it shows |
| `docs/` | The three guides |
| `CHANGELOG.md` and the version number | Version information |

A new state or a new playground component is the exception: add those in `scripts/showcase.mjs` and `showcase/showcase.js`.

### Host it behind a company sign-in

The site is a folder of plain files, so any host that can ask people to sign in will do. Ordinary GitHub Pages can't: a Pages site is open to everyone unless the organisation is on GitHub Enterprise Cloud. Cloudflare Pages with Cloudflare Access needs no server:

1. In Cloudflare, create a Pages project and connect it to this repository.
2. Set the build command to `npm run build`, the output folder to `site`, and the environment variable `NODE_VERSION` to `22`.
3. Before sharing the address, add an Access application that covers both the main address and the preview addresses.
4. Add one Allow rule for your company's email domain.
5. Open the address in a private window and check that it asks you to sign in.

After that, each merge into `main` updates the website.

## Sources

Checked on 24 December 2026:
[Plugins in Claude](https://claude.com/docs/plugins/overview),
[Sync your organization's plugins](https://claude.com/docs/plugins/org-sync),
[Manage plugins for your organization](https://claude.com/docs/plugins/admin),
[Install plugins in Claude Code](https://code.claude.com/docs/en/plugins/install),
[Plugins in Codex](https://learn.chatgpt.com/codex/plugins),
[Import plugins into a ChatGPT workspace](https://learn.chatgpt.com/docs/enterprise/plugin-management),
[Agent Skills specification](https://agentskills.io/specification).
