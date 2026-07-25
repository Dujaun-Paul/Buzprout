/**
 * Export Buzprout logo PNGs from export.html
 * Usage: node export-logo.mjs
 */
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdir } from "node:fs/promises";

const __dirname = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(__dirname, "export.html");
const exportsDir = join(__dirname, "exports");

const EXPORTS = [
  { id: "wordmark", name: "buzprout-wordmark", omitBackground: true },
  { id: "wordmark-white", name: "buzprout-wordmark-white", omitBackground: true },
  { id: "icon-512", name: "buzprout-icon-512", omitBackground: true },
  { id: "icon-128", name: "buzprout-icon-128", omitBackground: true },
  { id: "lockup", name: "buzprout-lockup", omitBackground: true },
];

await mkdir(exportsDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, {
  waitUntil: "networkidle",
});
await page.waitForTimeout(1200);

for (const item of EXPORTS) {
  const el = page.locator(`#${item.id}`);
  await el.scrollIntoViewIfNeeded();
  await el.screenshot({
    path: join(exportsDir, `${item.name}.png`),
    type: "png",
    omitBackground: item.omitBackground,
  });
  console.log(`Exported ${item.name}.png`);
}

await browser.close();
console.log(`Done — ${EXPORTS.length} files in ${exportsDir}`);
