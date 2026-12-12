#!/usr/bin/env node
// Renders public/chordtransposer/icons/icon.svg to the PNG icons next to it.
// - icon-192.png, icon-512.png: the rounded square as is (transparent corners)
// - apple-touch-icon.png: full black square (iOS rounds the corners itself)
// - icon-maskable-512.png: full black square, mark scaled down into the safe zone (inner 80% circle)
// Requires Playwright (once):
//   npm install --no-save playwright && npx playwright install chromium
// Then:
//   node scripts/render-icons.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dir = new URL("../public/chordtransposer/icons/", import.meta.url);
const svg = readFileSync(new URL("icon.svg", dir), "utf8");
const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/^<rect[^>]*\/>/, "");
const full = (scale) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28"/>` +
  `<g transform="translate(14 14) scale(${scale}) translate(-14 -14)">${inner}</g></svg>`;

const ICONS = [
  ["icon-192.png", 192, svg],
  ["icon-512.png", 512, svg],
  ["apple-touch-icon.png", 180, full(1)],
  ["icon-maskable-512.png", 512, full(0.72)],
];

const browser = await chromium.launch();
for (const [name, size, src] of ICONS) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${src}`
  );
  const out = fileURLToPath(new URL(name, dir));
  await page.screenshot({ path: out, omitBackground: true });
  await page.close();
  console.log("Wrote " + out);
}
await browser.close();
