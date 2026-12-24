# About this website

The showcase is made from this repository each time it is built. Tokens, components, icons, guides, app screens and the changelog are read from their source files, so a change to the design system appears here without editing the website.

`npm run build` writes it to the `site` folder. To look at it on your own computer, open `site/index.html`.

## What shows up by itself

| You change | The website shows |
|---|---|
| `tokens/tokens.json` | New colours, type, spacing, corners and shadows, and every component that uses them |
| `references/components.md` in the skill | A page for each `##` heading, with a live preview and code for each example |
| `references/patterns.md` in the skill | The mobile layout patterns |
| `icons/` | The icon list |
| `references/screens/` in the skill | The app screens. Name a file `ind-` or `ph-`, then what it shows |
| `CHANGELOG.md` and the version number | Version information |

A new state or a new playground component is the exception: add those in `scripts/showcase.mjs` and `showcase/showcase.js`.

## Host it for the whole company

The site is a folder of plain files, so any host that can ask people to sign in will do. It must not go on ordinary GitHub Pages: a Pages site is open to everyone unless the organisation is on GitHub Enterprise Cloud.

Cloudflare Pages with Cloudflare Access needs no server. One person sets it up once:

1. In Cloudflare, create a Pages project and connect it to this repository.
2. Set the build command to `npm run build`, the output folder to `site`, and the environment variable `NODE_VERSION` to `22`.
3. Before sharing the address, add an Access application that covers both the main address and the preview addresses.
4. Add one Allow rule for your company's email domain.
5. Open the address in a private window and check that it asks you to sign in.

After that, each merge into `main` updates the website.
