// The 14 ranges of the supplier catalogue "30x30 Ceramic Floor Tiles.pdf" (300×300 mm), in the catalogue's own index order.
// Each range is a collection of its own, grouped under "300×300 Ceramic Floor Tiles" in the Collection Explorer.
// Wording is drawn from the catalogue: its series introductions (pages 4, 10, 70, 83, 98, 115, 119, 147, 152), the page-111 note
// (Cool Roof: 300×300 | 9 mm, solar reflectance above 90%) and the packing table on page 163.
import type { Collection } from "./site";

export const SERIES_300_IDS = [
  "cotto-300",
  "moroccan-300",
  "swimming-pool-300",
  "interstone-300",
  "subway-300",
  "athangudi-300",
  "cool-roof-300",
  "rock-300",
  "jewel-300",
  "regalia-300",
  "digital-rustic-300",
  "prime-terrazzo-300",
  "inlay-300",
  "plain-antiskid-300",
] as const;
export type Series300Id = (typeof SERIES_300_IDS)[number];
export const is300 = (id: string): id is Series300Id => (SERIES_300_IDS as readonly string[]).includes(id);

// Page 163, "Packing Details": 30 x 30 cm Ceramic Floor Tiles — 9 pieces/box, 7.5 mm, 0.81 m²/box, 12.2 kg;
// Cool Roof Tiles — 8 pieces/box, 9.0 mm, 0.72 m²/box, 13.4 kg.
const FLOOR_PACKING = "9 tiles · 0.81 m² per box · 12.2 kg";
const COOL_ROOF_PACKING = "8 tiles · 0.72 m² per box · 13.4 kg";

const base = { size: "300×300 mm", finish: "Ceramic", thickness: "7.5 mm", packing: FLOOR_PACKING } as const;

export const SERIES_300_META: Record<Series300Id, Collection> = {
  "cotto-300": {
    ...base, name: "Cotto Series", faces: "One design per tile", facesKind: "unstated", accent: "bronze", cover: "cotto-terracotta",
    text: "Terracotta-inspired 300 × 300 mm floor tiles in warm earth tones, soft greys, and deeper blues and greens.",
    detail: "The catalogue calls it a balance between tradition and modernity — an elegant interpretation of terracotta.",
  },
  "moroccan-300": {
    ...base, name: "Moroccan Series", faces: "One design per tile", facesKind: "unstated", accent: "bronze", cover: "moroccan-m-10002",
    text: "Decorated 300 × 300 mm ceramic tiles in patchwork, geometric and floral patterns, for both wall and floor.",
    detail: "Classic yet elegant. The catalogue pairs its pages with room photos; some designs carry a printed luster effect.",
  },
  "swimming-pool-300": {
    ...base, name: "Swimming Pool Series", faces: "One design per tile", facesKind: "unstated", accent: "gloss", cover: "swimming-pool-sp-21",
    text: "Mosaic-look 300 × 300 mm tiles in blues, aquas and greens, with luster, glitter and carving-effect surfaces.",
    detail: "Shown in the catalogue around swimming pools, in plain and mixed mosaics and a dolphin mural.",
  },
  "interstone-300": {
    ...base, name: "InterStone Series", faces: "4 faces (A–D) per design", facesKind: "stated", accent: "stone", cover: "interstone-african-slate",
    text: "A modular outdoor collection of stone-look 300 × 300 mm tiles with a high-performance anti-slip surface.",
    detail: "Each design comes in four faces, A to D. The catalogue recommends it for decks, patios, pathways, gardens and walkways.",
  },
  "subway-300": {
    ...base, name: "Subway Series", faces: "One design per tile", facesKind: "unstated", accent: "matte", cover: "subway-skt-29",
    text: "Subway-style tiles in strip, brick and sculpted-panel looks, across a wide range of colours.",
    detail: "The catalogue suggests kitchens, bathrooms and feature walls, in contemporary and traditional settings.",
  },
  "athangudi-300": {
    ...base, name: "Athangudi Series", faces: "One design per tile", facesKind: "unstated", accent: "bronze", cover: "athangudi-petal-red",
    text: "Colourful 300 × 300 mm tiles inspired by hand-made Athangudi floors: rich colours and traditional motifs.",
    detail: "Plain colours and patterned designs, plus border pieces shown with a cut line.",
  },
  "cool-roof-300": {
    ...base, name: "Cool Roof Series", thickness: "9 mm", packing: COOL_ROOF_PACKING, faces: "One design per tile", facesKind: "unstated", accent: "gloss", cover: "cool-roof-cr-13-cubic-white",
    text: "Light-coloured 300 × 300 mm, 9 mm tiles for roofs and terraces, in plain white, cubic and multi-colour designs.",
    detail: "The catalogue states a solar reflectance above 90% and includes a certificate of solar reflectance.",
  },
  "rock-300": {
    ...base, name: "Rock Series", faces: "One design per tile", facesKind: "unstated", accent: "stone", cover: "rock-r-5-beige",
    text: "Stone-textured 300 × 300 mm tiles in plain colours, with an anti-slip surface and a deep punch effect.",
    detail: "“Tough beauty”: the catalogue positions it for high-traffic areas.",
  },
  "jewel-300": {
    ...base, name: "Jewel Series", faces: "One design per tile", facesKind: "unstated", accent: "polish", cover: "jewel-j-7-azul",
    text: "Textured 300 × 300 mm bathroom tiles in a palette of vibrant colours, with a sparkling Jewel texture.",
    detail: "The catalogue also lists anti-slip properties and an easy-to-clean surface.",
  },
  "regalia-300": {
    ...base, name: "Regalia Series", faces: "One design per tile", facesKind: "unstated", accent: "bronze", cover: "regalia-azul-dg-344",
    text: "Aged terracotta, cream, grey and blue 300 × 300 mm tiles with decorated, rounded corners.",
    detail: "Five designs, DG-341 to DG-345, shown with room photos in the catalogue.",
  },
  "digital-rustic-300": {
    ...base, name: "Digital Rustic Series", faces: "One design per tile", facesKind: "unstated", accent: "stone", cover: "digital-rustic-dg-3",
    text: "Rustic 300 × 300 mm tiles — pebble, mosaic, wood-weave and natural-stone looks — printed with HD digital technology.",
    detail: "The catalogue marks the range HD Digital Technology and Six Colour Technology.",
  },
  "prime-terrazzo-300": {
    ...base, name: "Prime Terrazzo Series", finish: "Structured Luster Effect", faces: "One design per tile", facesKind: "unstated", accent: "stone", cover: "prime-terrazzo-pt-104",
    text: "Terrazzo-look 300 × 300 mm tiles with a refined structured luster effect and curated colours.",
    detail: "Designed, in the catalogue's words, to bring class and sophistication to modern residential and commercial interiors.",
  },
  "inlay-300": {
    ...base, name: "Inlay Series", finish: "Embossed Art Effect", faces: "One design per tile", facesKind: "unstated", accent: "slab", cover: "inlay-in-101",
    text: "Marble-inlay-inspired 300 × 300 mm tiles with an exclusive embossed art effect.",
    detail: "Geometric and floral inlays in green, black, brown and white, each with a room photo in the catalogue.",
  },
  "plain-antiskid-300": {
    ...base, name: "Plain & Antiskid Series", faces: "One design per tile", facesKind: "unstated", accent: "matte", cover: "running-plain-white-100",
    text: "Plain and anti-skid 300 × 300 mm tiles in solid colours, with a copper cloudy design.",
    detail: "Running and special colours, each with the catalogue's colour code.",
  },
};

/** Where the catalogue says each range is used (only what it states); other ranges list none. */
export const APPLICATIONS_300: Partial<Record<Series300Id, string[]>> = {
  "moroccan-300": ["Walls & floors"],
  "interstone-300": ["Decks", "Patios", "Pathways", "Gardens", "Walkways"],
  "subway-300": ["Kitchens", "Bathrooms", "Feature walls"],
  "jewel-300": ["Bathrooms"],
  "rock-300": ["High-traffic areas"],
};
