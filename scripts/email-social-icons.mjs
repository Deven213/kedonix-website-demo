// Builds the social icons for the enquiry emails: PNG (email clients don't render SVG), 72px for 2× screens,
// shown at 34px. A gold disc with a Deep Forest glyph, from the Forest Mineral palette.
// Run: node scripts/email-social-icons.mjs  → public/email/social/*.png
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const GOLD = "#c9a86b";
const FOREST = "#1e2e28";
const stroke = (d, w = 2.2) => `<path d="${d}" fill="none" stroke="${FOREST}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// glyphs on a 24 × 24 grid
const GLYPHS = {
  linkedin: `<circle cx="5.2" cy="5.2" r="2.3" fill="${FOREST}"/>
    <rect x="3.1" y="8.6" width="4.2" height="12.4" fill="${FOREST}"/>
    <path d="M9.6 8.6h4v1.8c.6-1.1 2.1-2.1 4.2-2.1 4.3 0 5 2.7 5 6.3V21h-4.2v-5.7c0-1.4-.1-3.1-2-3.1-2 0-2.4 1.5-2.4 3.1V21H9.6Z" fill="${FOREST}"/>`,
  instagram: `<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" fill="none" stroke="${FOREST}" stroke-width="2.3"/>
    <circle cx="12" cy="12" r="4.4" fill="none" stroke="${FOREST}" stroke-width="2.3"/>
    <circle cx="17.5" cy="6.5" r="1.4" fill="${FOREST}"/>`,
  pinterest: stroke("M9.6 21.4 12.2 10.2", 2.5) + stroke("M11.3 14.4c1 1.4 2.9 1.6 4.4.9 2.4-1.1 3.6-4.2 2.7-6.6-.9-2.5-3.7-3.9-6.6-3.5-3.5.5-5.6 3.3-5.1 6.4.2 1.1.7 1.9 1.4 2.4", 2.5),
  x: `<path transform="translate(2.4 2.4) scale(.8)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" fill="${FOREST}"/>`,
  threads: stroke("M15.2 9.6v4.6c0 1.6 1 2.6 2.3 2.6 2 0 3.2-2 3.2-4.9 0-4.7-3.7-8.2-8.6-8.2-5 0-8.8 3.7-8.8 8.4s3.8 8.4 8.8 8.4c1.9 0 3.6-.5 5-1.4", 2.2) +
    `<circle cx="11.7" cy="12.1" r="3.4" fill="none" stroke="${FOREST}" stroke-width="2.2"/>`,
  facebook: `<path d="M13.6 21.5v-7.6h2.6l.4-3.1h-3V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H8v3.1h2.6v7.6Z" fill="${FOREST}"/>`,
  youtube: `<rect x="1.6" y="5.2" width="20.8" height="13.6" rx="4" fill="${FOREST}"/>
    <path d="M9.9 8.8v6.4l5.5-3.2Z" fill="${GOLD}"/>`,
};

mkdirSync("public/email/social", { recursive: true });
for (const [name, glyph] of Object.entries(GLYPHS)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
  <circle cx="36" cy="36" r="36" fill="${GOLD}"/>
  <g transform="translate(19.2 19.2) scale(1.4)">${glyph}</g>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(`public/email/social/${name}.png`);
  console.log("wrote", name);
}
// a contact sheet for checking the icons by eye (not published)
const names = Object.keys(GLYPHS);
await sharp({ create: { width: 90 * names.length, height: 90, channels: 4, background: FOREST } })
  .composite(names.map((n, i) => ({ input: `public/email/social/${n}.png`, left: 9 + i * 90, top: 9 })))
  .png()
  .toFile(process.env.SHEET ?? "icons-sheet.png");
