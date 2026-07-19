// Generates branded 3:4 SVG placeholder "product photos" into public/products.
// Run: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "products");
mkdirSync(outDir, { recursive: true });

const tones = [
  { name: "blush", bg: "#f0e2d8", wash: "#e3cdbf", ink: "#8a7a52" },
  { name: "cream", bg: "#f7f1ea", wash: "#ece3d2", ink: "#8a7a52" },
  { name: "sand", bg: "#ead9c5", wash: "#ddc5a9", ink: "#7a683f" },
  { name: "clay", bg: "#dfc3b4", wash: "#d2af9c", ink: "#6e5138" },
  { name: "rose", bg: "#ecd5d2", wash: "#e0bfbb", ink: "#8a5f58" },
  { name: "olive", bg: "#e2ddcb", wash: "#d3ccb1", ink: "#6f6b46" },
];

const svg = (t, i) => `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <radialGradient id="wash" cx="50%" cy="38%" r="80%">
      <stop offset="0%" stop-color="${t.bg}"/>
      <stop offset="100%" stop-color="${t.wash}"/>
    </radialGradient>
  </defs>
  <rect width="900" height="1200" fill="url(#wash)"/>
  <g stroke="${t.ink}" stroke-width="1" opacity="0.18">
    ${Array.from({ length: 7 }, (_, k) => `<line x1="0" y1="${140 + k * 140}" x2="900" y2="${100 + k * 140}"/>`).join("\n    ")}
  </g>
  <rect x="70" y="70" width="760" height="1060" fill="none" stroke="${t.ink}" stroke-width="1.5" opacity="0.45"/>
  <text x="450" y="565" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="150" letter-spacing="42" fill="${t.ink}" opacity="0.9">ZILA</text>
  <g stroke="${t.ink}" opacity="0.7">
    <line x1="290" y1="625" x2="425" y2="625" stroke-width="1.5"/>
    <line x1="475" y1="625" x2="610" y2="625" stroke-width="1.5"/>
  </g>
  <circle cx="450" cy="625" r="4" fill="${t.ink}" opacity="0.7"/>
  <text x="450" y="705" text-anchor="middle" font-family="Georgia, serif" font-size="34" letter-spacing="10" fill="${t.ink}" opacity="0.65">N° ${String(i + 1).padStart(2, "0")}</text>
</svg>`;

tones.forEach((t, i) => {
  writeFileSync(join(outDir, `${t.name}.svg`), svg(t, i));
});
console.log(`Generated ${tones.length} placeholders in public/products`);
