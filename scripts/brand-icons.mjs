// Builds the site icons and the structured-data logo from the official KEDONIX logo (brand/kedonix-logo.jpg,
// black "Kedonix" wordmark on white):
//   src/app/favicon.ico   16/32/48 px — the "K" of the wordmark (a whole word is unreadable at tab size)
//   src/app/icon.png      512 px     — same mark, for browsers and Android
//   src/app/apple-icon.png 180 px    — same mark, for iOS home screens
//   public/logo.png       512 px     — the full wordmark, used as the Organization logo
// Run: node scripts/brand-icons.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const SRC = "brand/kedonix-logo.jpg";
const INK = 128; // pixels darker than this are logo

const { data, info } = await sharp(SRC).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const dark = i => data[i] < INK;

// bounding box of the whole wordmark
let x0 = W, y0 = H, x1 = 0, y1 = 0;
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++)
    if (dark(y * W + x)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }

// the "K": the connected shape that contains the leftmost dark column (its leg touches the "e", so a plain crop
// would include part of it — the "e" is a separate shape once the anti-aliased edge is ignored)
const seedY = (() => { for (let y = y0; y <= y1; y++) if (dark(y * W + x0)) return y; })();
const inK = new Uint8Array(W * H);
const stack = [seedY * W + x0];
inK[stack[0]] = 1;
let kx1 = 0, ky0 = H, ky1 = 0;
while (stack.length) {
  const i = stack.pop(), x = i % W, y = (i - x) / W;
  kx1 = Math.max(kx1, x); ky0 = Math.min(ky0, y); ky1 = Math.max(ky1, y);
  for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < W * H && !inK[j] && dark(j)) { inK[j] = 1; stack.push(j); }
}
// K as black-on-transparent, keeping the original anti-aliasing inside the shape (and 1 px around it)
const kw = kx1 - x0 + 1, kh = ky1 - ky0 + 1;
const k = Buffer.alloc(kw * kh * 4);
for (let y = 0; y < kh; y++)
  for (let x = 0; x < kw; x++) {
    const sx = x + x0, sy = y + ky0, i = sy * W + sx;
    const near = inK[i] || inK[i - 1] || inK[i + 1] || inK[i - W] || inK[i + W];
    const o = (y * kw + x) * 4;
    k[o + 3] = near ? 255 - data[i] : 0; // alpha from darkness; colour stays black
  }
const kPng = await sharp(k, { raw: { width: kw, height: kh, channels: 4 } }).png().toBuffer();

/** the K centred on a white square, the mark filling `fill` of the height */
const mark = async (size, fill = 0.62) => {
  const h = Math.round(size * fill);
  const glyph = await sharp(kPng).resize({ height: h }).toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: glyph.data, top: Math.round((size - glyph.info.height) / 2), left: Math.round((size - glyph.info.width) / 2) }])
    .png()
    .toBuffer();
};

await sharp(await mark(512)).toFile("src/app/icon.png");
await sharp(await mark(180)).toFile("src/app/apple-icon.png");

// favicon.ico with PNG-encoded 16, 32 and 48 px images (the mark a little larger, so it reads at 16 px)
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(s => mark(s, 0.78)));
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

// Organization logo: the full wordmark, trimmed and centred on white, 512 × 512
const pad = 24;
const word = await sharp(SRC).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }).resize({ width: 512 - 2 * pad * 2 }).toBuffer({ resolveWithObject: true });
await sharp({ create: { width: 512, height: 512, channels: 3, background: "#ffffff" } })
  .composite([{ input: word.data, top: Math.round((512 - word.info.height) / 2), left: Math.round((512 - word.info.width) / 2) }])
  .png()
  .toFile("public/logo.png");

console.log({ wordmark: [x0, y0, x1, y1], k: [x0, ky0, kx1, ky1] });
