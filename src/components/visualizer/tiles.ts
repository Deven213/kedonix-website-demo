import * as THREE from "three";
import type { Product } from "@/data/site";

/**
 * Builds a tiled surface from a real catalogue tile image: every tile is drawn at its true size in
 * millimetres, with grout joints and a bump map so the joints read as recessed. Nothing is stretched —
 * the canvas is sized to the surface, so one canvas pixel is a fixed number of millimetres.
 */

export type SurfaceKind = "wall" | "floor";

const imageCache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string): Promise<HTMLImageElement> {
  let p = imageCache.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Could not load ${src}`));
      img.src = src;
    });
    imageCache.set(src, p);
    p.catch(() => imageCache.delete(src));
  }
  return p;
}

/** Tile size in mm as [short, long], read from the product's own size ("600×1200 mm", "1200×1200 mm") */
export function tileSizeMm(p: Product): [number, number] {
  const m = p.size.match(/(\d{3,4})\s*[×x]\s*(\d{3,4})/);
  if (!m) return [600, 1200];
  const a = Number(m[1]), b = Number(m[2]);
  return [Math.min(a, b), Math.max(a, b)];
}

/** How the finish interacts with light — glossy reflects, matt does not */
export function finishOf(p: Product): { roughness: number; clearcoat: number; reflect: number } {
  const f = p.finish.toLowerCase();
  if (/rustic|wood|matt/.test(f) && !/gloss/.test(f)) return { roughness: 0.82, clearcoat: 0, reflect: 0 };
  if (/polish/.test(f)) return { roughness: 0.05, clearcoat: 1, reflect: 0.26 };
  if (/high gloss|glossy/.test(f)) return { roughness: 0.08, clearcoat: 1, reflect: 0.2 };
  if (/sp colour/.test(f)) return { roughness: 0.3, clearcoat: 0.4, reflect: 0.08 };
  return { roughness: 0.5, clearcoat: 0, reflect: 0 };
}

function averageLuminance(img: HTMLImageElement): number {
  const c = document.createElement("canvas");
  c.width = c.height = 8;
  const g = c.getContext("2d")!;
  g.drawImage(img, 0, 0, 8, 8);
  const d = g.getImageData(0, 0, 8, 8).data;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
  return sum / (d.length / 4) / 255;
}

/** Grout that suits the tile, as installers choose it: light joints for light tiles, dark for dark */
function groutFor(lum: number) {
  if (lum > 0.62) return "#d3d0c9";
  if (lum > 0.4) return "#9d988f";
  if (lum > 0.25) return "#5f5c57";
  return "#2f302e";
}

// small deterministic random so a surface looks the same every time it is drawn
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export type SurfaceTextures = { map: THREE.Texture; bump: THREE.Texture | null };

/**
 * @param surfaceMm  [width, height] of the surface in mm (floor: width × depth)
 */
export async function buildSurface(product: Product, kind: SurfaceKind, surfaceMm: [number, number], maxAnisotropy: number): Promise<SurfaceTextures> {
  const [sw, sh] = surfaceMm;
  const ppm = Math.min(0.42, 4096 / Math.max(sw, sh)); // canvas pixels per millimetre
  const W = Math.round(sw * ppm), H = Math.round(sh * ppm);
  const color = document.createElement("canvas");
  color.width = W;
  color.height = H;
  const g = color.getContext("2d")!;
  g.imageSmoothingQuality = "high";

  const decor = kind === "wall" && product.images.decor;
  let bump: HTMLCanvasElement | null = null;

  if (decor) {
    // Matt Decore: the catalogue's decor panel is two tile-heights tall and already includes its joints
    const img = await loadImage(product.images.decor!);
    const [, long] = tileSizeMm(product);
    const panelH = 2 * long * ppm;
    const panelW = (panelH * img.naturalWidth) / img.naturalHeight;
    // the tiled wall is exactly two tile rows high, so the panel fills it at true scale
    for (let x = 0; x < W; x += panelW) g.drawImage(img, x, H - panelH, panelW, panelH);
  } else {
    const img = await loadImage(product.images.face);
    const [short, long] = tileSizeMm(product);
    // walls: portrait tiles; floors: the long side runs into the room
    const tw = short * ppm, th = long * ppm;
    const joint = Math.max(1.2, 2 * ppm); // 2 mm joint
    const wood = product.collectionId === "wooden-series";
    g.fillStyle = groutFor(averageLuminance(img));
    g.fillRect(0, 0, W, H);
    bump = document.createElement("canvas");
    bump.width = W;
    bump.height = H;
    const b = bump.getContext("2d")!;
    b.fillStyle = "#000";
    b.fillRect(0, 0, W, H);
    b.fillStyle = "#fff";

    const rand = seeded([...product.slug].reduce((h, c) => h * 31 + c.charCodeAt(0), 7));
    const rows = Math.ceil(H / th) + 1;
    for (let r = 0; r < rows; r++) {
      const y = H - (r + 1) * th; // lay from the floor line / front edge
      const offset = wood ? ((r % 3) * tw) / 3 : 0; // planks are laid staggered by a third
      for (let x = -offset; x < W; x += tw) {
        const flip = rand() < 0.5; // tiles turned 180°, as on site — the veining never repeats in step
        g.save();
        g.translate(x + tw / 2, y + th / 2);
        if (flip) g.rotate(Math.PI);
        g.drawImage(img, -tw / 2 + joint / 2, -th / 2 + joint / 2, tw - joint, th - joint);
        g.restore();
        b.fillRect(x + joint / 2, y + joint / 2, tw - joint, th - joint);
      }
    }
  }

  const map = new THREE.CanvasTexture(color);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  let bumpTex: THREE.Texture | null = null;
  if (bump) {
    bumpTex = new THREE.CanvasTexture(bump);
    bumpTex.anisotropy = maxAnisotropy;
  }
  return { map, bump: bumpTex };
}

