// Takes the picture of each design principle for the skill, from the Do's and Don'ts pages of the showcase.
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
let count = 0;
for (const [address, width] of [['dos-and-donts', 836], ['admin-dos-and-donts', 832]]) {
  await page.goto('about:blank');
  await page.goto(`${new URL('../site/index.html', import.meta.url)}#${address}`);
  await page.addStyleTag({ content: `.pairs{width:${width}px;padding:4px 16px 16px}` });
  await page.evaluate(() => document.fonts.ready);
  for (const pair of await page.locator(`[data-view="${address}"] [data-picture]`).all()) {
    await pair.screenshot({ path: `${folder}${await pair.getAttribute('data-picture')}.png` });
    count++;
  }
}
await browser.close();
console.log(`Took ${count} pictures.`);
