/**
 * Export salon carousel slides to 1080×1080 PNGs.
 * Usage: node export-slides.mjs
 * Requires: npx playwright install chromium (first run)
 */
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdir } from "node:fs/promises";

const __dirname = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(__dirname, "slides.html");
const exportsDir = join(__dirname, "exports");

const SLIDES = [
  { id: "slide-1", name: "01-hook" },
  { id: "slide-2", name: "02-problem" },
  { id: "slide-3", name: "03-solution" },
  { id: "slide-4", name: "04-proof" },
  { id: "slide-5", name: "05-outcome" },
  { id: "slide-6", name: "06-cta" },
];

await mkdir(exportsDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 900 },
  deviceScaleFactor: 1,
});

await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, {
  waitUntil: "networkidle",
});

await page.waitForTimeout(1500);

for (const slide of SLIDES) {
  const selector = `#${slide.id} .slide`;
  await page.locator(selector).scrollIntoViewIfNeeded();
  await page.locator(selector).screenshot({
    path: join(exportsDir, `${slide.name}.png`),
    type: "png",
  });
  console.log(`Exported ${slide.name}.png`);
}

await browser.close();
console.log(`Done — ${SLIDES.length} slides in ${exportsDir}`);
