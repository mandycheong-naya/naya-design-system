// Takes the picture of each design principle for the skill, from the Do's and Don'ts page of the showcase.
// Run it after "npm run build" when an example or the look of a component changes. It needs Playwright:
//   npm install --no-save playwright && npx playwright install chromium && npm run pictures
import { mkdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const folder = fileURLToPath(new URL('../plugins/naya-design/skills/naya-design/references/principles/', import.meta.url));
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${new URL('../site/index.html', import.meta.url)}#dos-and-donts`);
await page.addStyleTag({ content: '.pairs{width:836px;padding:4px 16px 16px}' });
await page.evaluate(() => document.fonts.ready);
const pairs = await page.locator('[data-picture]').all();
for (const pair of pairs) await pair.screenshot({ path: `${folder}${await pair.getAttribute('data-picture')}.png` });
await browser.close();
console.log(`Took ${pairs.length} pictures.`);
