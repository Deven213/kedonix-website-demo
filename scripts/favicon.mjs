// Builds the browser favicon: the white "K" of the official Kedonix wordmark on the brand blue, square and centred.
//   src/app/favicon.ico     16/32/48 px (PNG-encoded)
//   src/app/icon.png        512 px
//   src/app/apple-icon.png  180 px
// The "K" is the wordmark's own letter (from brand/kedonix-logo.jpg, black on white), not redrawn: its shape is
// lifted as a mask and filled white. The blue is the centre of the "Kedonix on Blue Gradient" logo (#0757c5).
// Run: node scripts/favicon.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const SRC = "brand/kedonix-logo.jpg";
const BLUE = "#0757c5";
const INK = 128;

const { data, info } = await sharp(SRC).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const dark = i => data[i] < INK;

// leftmost dark column = the K's stem
let x0 = W, seedY = 0;
for (let x = 0; x < W && x0 === W; x++) for (let y = 0; y < H; y++) if (dark(y * W + x)) { x0 = x; seedY = y; break; }

// the K is the connected shape containing the stem (its leg touches the "e" only through anti-aliasing)
const inK = new Uint8Array(W * H);
const stack = [seedY * W + x0];
inK[stack[0]] = 1;
let x1 = 0, y0 = H, y1 = 0;
while (stack.length) {
  const i = stack.pop(), x = i % W, y = (i - x) / W;
  x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < W * H && !inK[j] && dark(j)) { inK[j] = 1; stack.push(j); }
}

// white K on transparent, keeping the original anti-aliased edge (1 px around the shape)
const kw = x1 - x0 + 1, kh = y1 - y0 + 1;
const k = Buffer.alloc(kw * kh * 4);
for (let y = 0; y < kh; y++)
  for (let x = 0; x < kw; x++) {
    const i = (y + y0) * W + (x + x0);
    const near = inK[i] || inK[i - 1] || inK[i + 1] || inK[i - W] || inK[i + W];
    const o = (y * kw + x) * 4;
    k[o] = k[o + 1] = k[o + 2] = 255;
    k[o + 3] = near ? 255 - data[i] : 0;
  }
const kPng = await sharp(k, { raw: { width: kw, height: kh, channels: 4 } }).png().toBuffer();

/** the white K centred on a blue square; `fill` = the letter's height as a share of the square */
const icon = async (size, fill) => {
  const glyph = await sharp(kPng).resize({ height: Math.round(size * fill), kernel: "lanczos3" }).toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: size, height: size, channels: 4, background: BLUE } })
    .composite([{ input: glyph.data, top: Math.round((size - glyph.info.height) / 2), left: Math.round((size - glyph.info.width) / 2) }])
    .png()
    .toBuffer();
};

writeFileSync("src/app/icon.png", await icon(512, 0.6));
writeFileSync("src/app/apple-icon.png", await icon(180, 0.6));

// favicon.ico: the letter a little larger at tab sizes so it stays legible at 16 px
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(s => icon(s, s === 16 ? 0.8 : 0.72)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, n) => {
  const e = 6 + 16 * n;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[n].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += pngs[n].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...pngs]));

console.log("favicon.ico (16/32/48), icon.png (512), apple-icon.png (180)", { k: [x0, y0, x1, y1] });
