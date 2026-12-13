/**
 * Print proposal-george.html to PDF via headless Chrome/Edge.
 * Usage: node export-proposal-pdf.mjs
 */
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(dir, "proposal-george.html");
const pdfPath = path.join(dir, "proposal-george.pdf");
const fileUrl = "file:///" + htmlPath.replace(/\\/g, "/");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);

const browser = chromeCandidates.find((p) => fs.existsSync(p));
if (!browser) {
  console.error("Chrome or Edge not found. Open proposal-george.html → Print → Save as PDF.");
  process.exit(1);
}

const args = [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--run-all-compositor-stages-before-draw",
  "--virtual-time-budget=8000",
  `--print-to-pdf=${pdfPath}`,
  fileUrl,
];

const result = spawnSync(browser, args, { encoding: "utf8" });
if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  process.exit(result.status ?? 1);
}

console.log(`Wrote ${pdfPath}`);