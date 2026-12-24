# How to change the design system

1. Make a branch.
2. Edit the source files:
   - `tokens/tokens.json` for values
   - `components/*.css` for components, with an example in `references/components.md` in the skill
   - `references/patterns.md` in the skill for mobile layout patterns
   - `icons/` for a new icon, as an SVG from Lucide
   - `SKILL.md` and `references/foundations.md` in `plugins/naya-design/skills/naya-design/` for guidance
3. Raise the version in `package.json`. The build copies it to the Claude and Codex plugin files. Teams only receive the change when this number changes.
4. Run `npm run build`. It needs Node.js 22 or newer and installs nothing. Never edit `dist/`, `site/`, either `plugin.json`, or the skill's `assets/` by hand.
5. Open `site/index.html`, the showcase website, and check how the change looks.
6. Open a pull request, and add a line to `CHANGELOG.md`. Ask one person from each country team to review it.
7. After the merge, tag the release so apps can install it: `git tag v1.3.0 && git push origin v1.3.0`.

## One skill for Claude and Codex

Write guidance once, in the skill folder. Use only the fields of the [Agent Skills standard](https://agentskills.io/specification) in `SKILL.md`, name files by their path inside the skill, and don't mention a tool or command that exists on only one platform.

## Version numbers

- `1.0.1`: a fix that changes nothing people would notice
- `1.1.0`: something new, or a visible change to a value
- `2.0.0`: a class or token was removed or renamed

## What belongs here

Add something when both countries can use it. Keep these in each country's own app: features, business rules, currencies, partner names, legal text and translations.
