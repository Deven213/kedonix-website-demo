// Generated from the supplier catalogue PDFs:
//   MATT_DECORE — "60x120cm decor matt.pdf" (spec pages 5–101)
//   INKY_GLOSSY — "60x120cm inky.pdf" (spec pages 5–107)
//   WOODEN_SERIES — "60x120cm wooden.pdf" (60 designs on spec pages 6–124; 10 selected)
//   THREE_D — "60C60CM 3D.pdf" (80 designs, 3D-01…3D-81, pages 4–83; 10 selected)
//   POLISHED — "60X60CM POLISHED.pdf" (spec pages 4–102; the 10 designs chosen by KEDONIX)
//   LARGE_FORMAT — "120x120CM & 1200X100CM High Glossy.pdf" (47 pages; the 10 designs chosen by KEDONIX)
// Images live in /public/catalogue/<slug>/{room,decor?,faces,face}.webp.
// family/hex come from measured tile colours (OKLCH k-means / mean), reviewed by hand.
import type { ColourFamily } from "./site";

export type CatalogueEntry = {
  slug: string;
  name: string;
  faces: number;
  family: ColourFamily;
  hex: string;
  page: number;
  /** what the catalogue's own installation photo shows (observed from the image, not a product claim) */
  shown?: { space: string; surface: "floor" | "wall" };
  /** short description of the design's look, written from the catalogue image (3D Collection designs have codes, not names) */
  look?: string;
  /** design style read from the tile image, e.g. marble, onyx, stone */
  style?: string;
  /** catalogue page of the matching interior photo, when the catalogue has one */
  interior?: number;
  /** per-design finish exactly as printed, when a collection mixes finishes */
  finish?: string;
  /** per-design size when printed on its page; otherwise the collection's size options apply */
  size?: string;
};

export const MATT_DECORE: CatalogueEntry[] = [
  { slug: "aden-decore", name: "Aden Decore", faces: 2, family: "bronze", hex: "#b9864d", page: 5 },
  { slug: "aden-lubic-decor", name: "Aden Lubic Decor", faces: 2, family: "bronze", hex: "#ba864d", page: 7 },
  { slug: "alicante-almond-decore", name: "Alicante Almond Decore", faces: 2, family: "beige", hex: "#ecd6be", page: 9 },
  { slug: "alicante-decore", name: "Alicante Decore", faces: 2, family: "beige", hex: "#ecd6be", page: 11 },
  { slug: "amora-decore", name: "Amora Decore", faces: 2, family: "blue", hex: "#5a6d94", page: 13 },
  { slug: "amora-rajwari-decore", name: "Amora Rajwari Decore", faces: 2, family: "blue", hex: "#5a6d94", page: 15 },
  { slug: "aster-grey", name: "Aster Grey", faces: 2, family: "grey", hex: "#828387", page: 17 },
  { slug: "aster-latin-decore", name: "Aster Latin Decore", faces: 2, family: "grey", hex: "#828387", page: 19 },
  { slug: "authentic-decore", name: "Authentic Decore", faces: 2, family: "sage", hex: "#969573", page: 21 },
  { slug: "authentic-laster-decore", name: "Authentic Laster Decore", faces: 2, family: "sage", hex: "#969573", page: 23 },
  { slug: "ethnic-decore", name: "Ethnic Decore", faces: 2, family: "teal", hex: "#668588", page: 25 },
  { slug: "ethnic-quid-decore", name: "Ethnic Quid Decore", faces: 2, family: "teal", hex: "#668588", page: 27 },
  { slug: "geometric-decore", name: "Geometric Decore", faces: 2, family: "brown", hex: "#786054", page: 29 },
  { slug: "geometric-radial-decore", name: "Geometric Radial Decore", faces: 2, family: "brown", hex: "#786054", page: 31 },
  { slug: "lithos-amber-circle-decore", name: "Lithos Amber Circle Decore", faces: 2, family: "brown", hex: "#a2725e", page: 33 },
  { slug: "lithos-decore", name: "Lithos Decore", faces: 2, family: "brown", hex: "#a2725e", page: 35 },
  { slug: "maxican-decore", name: "Maxican Decore", faces: 2, family: "grey", hex: "#c8c8ca", page: 37 },
  { slug: "maxican-fresca-decore", name: "Maxican Fresca Decore", faces: 2, family: "grey", hex: "#c8c8ca", page: 39 },
  { slug: "prisma-decore", name: "Prisma Decore", faces: 2, family: "charcoal", hex: "#414246", page: 41 },
  { slug: "prisma-heritage-decore", name: "Prisma Heritage Decore", faces: 2, family: "charcoal", hex: "#414246", page: 43 },
  { slug: "starlet-decore", name: "Starlet Decore", faces: 2, family: "mauve", hex: "#977b79", page: 45 },
  { slug: "starlet-hexagon-decore", name: "Starlet Hexagon Decore", faces: 2, family: "mauve", hex: "#977b79", page: 47 },
  { slug: "vintage-decore", name: "Vintage Decore", faces: 2, family: "bronze", hex: "#a27f5f", page: 49 },
  { slug: "vintage-lamina-decore", name: "Vintage Lamina Decore", faces: 2, family: "bronze", hex: "#a27f5f", page: 51 },
  { slug: "altair-brown-decore", name: "Altair Brown Decore", faces: 4, family: "brown", hex: "#c0a077", page: 53 },
  { slug: "altair-grey-decore", name: "Altair Grey Decore", faces: 4, family: "grey", hex: "#888788", page: 55 },
  { slug: "amur-beige-decore", name: "Amur Beige Decore", faces: 2, family: "beige", hex: "#d9c1a5", page: 57 },
  { slug: "amur-grey-decore", name: "Amur Grey Decore", faces: 2, family: "grey", hex: "#bcbcbc", page: 59 },
  { slug: "benetton-beige-decore", name: "Benetton Beige Decore", faces: 4, family: "beige", hex: "#d4c2af", page: 61 },
  { slug: "benetton-grey-decore", name: "Benetton Grey Decore", faces: 4, family: "grey", hex: "#afafaf", page: 63 },
  { slug: "burano-aqua-decore", name: "Burano Aqua Decore", faces: 8, family: "blue", hex: "#6a7c86", page: 65 },
  { slug: "burano-choco-decore", name: "Burano Choco Decore", faces: 8, family: "brown", hex: "#d6b99b", page: 67 },
  { slug: "casico-decore", name: "Casico Decore", faces: 1, family: "white", hex: "#f4f4f2", page: 69 },
  { slug: "derby-grey-decore", name: "Derby Grey Decore", faces: 3, family: "grey", hex: "#5a5a5a", page: 71 },
  { slug: "derby-musterd-decore", name: "Derby Musterd Decore", faces: 3, family: "bronze", hex: "#7c623f", page: 73 },
  { slug: "derby-syrup-decore", name: "Derby Syrup Decore", faces: 3, family: "brown", hex: "#77523f", page: 75 },
  { slug: "evon-bronze-decore", name: "Evon Bronze Decore", faces: 3, family: "bronze", hex: "#ba8859", page: 77 },
  { slug: "evon-grey-decore", name: "Evon Grey Decore", faces: 3, family: "grey", hex: "#898584", page: 79 },
  { slug: "juan-grey-decore", name: "Juan Grey Decore", faces: 8, family: "grey", hex: "#bebebe", page: 81 },
  { slug: "juan-navy-decore", name: "Juan Navy Decore", faces: 8, family: "blue", hex: "#42495c", page: 83 },
  { slug: "karnel-brown-decore", name: "Karnel Brown Decore", faces: 4, family: "brown", hex: "#b59c82", page: 85 },
  { slug: "karnel-grey-decor", name: "Karnel Grey Decor", faces: 4, family: "grey", hex: "#a2a2a2", page: 87 },
  { slug: "lowa-marin-decore", name: "Lowa Marin Decore", faces: 6, family: "blue", hex: "#42526f", page: 89 },
  { slug: "lowa-nero-decore", name: "Lowa Nero Decore", faces: 6, family: "charcoal", hex: "#4f4f4f", page: 91 },
  { slug: "masif-beige-decore", name: "Masif Beige Decore", faces: 3, family: "beige", hex: "#d8c8b5", page: 93 },
  { slug: "masif-grey-decore", name: "Masif Grey Decore", faces: 3, family: "grey", hex: "#dcd9d8", page: 95 },
  { slug: "paloma-mud-decore", name: "Paloma Mud Decore", faces: 4, family: "grey", hex: "#b6b1ac", page: 97 },
  { slug: "perth-beige-decore", name: "Perth Beige Decore", faces: 4, family: "beige", hex: "#e3d0bf", page: 99 },
  { slug: "perth-mix-decore", name: "Perth Mix Decore", faces: 4, family: "white", hex: "#e2dfda", page: 101 },
];

export const INKY_GLOSSY: CatalogueEntry[] = [
  { slug: "aster-green-glossy", name: "Aster Green", faces: 4, family: "sage", hex: "#d1ccbc", page: 5 },
  { slug: "aster-natural-glossy", name: "Aster Natural", faces: 4, family: "bronze", hex: "#f4d1b4", page: 7 },
  { slug: "beast-natural-glossy", name: "Beast Natural", faces: 4, family: "beige", hex: "#dbcebf", page: 9 },
  { slug: "cardic-olive-glossy", name: "Cardic Olive", faces: 4, family: "sage", hex: "#c0baa7", page: 11 },
  { slug: "denver-lux-glossy", name: "Denver Lux", faces: 4, family: "white", hex: "#f1ede4", page: 13 },
  { slug: "denver-ocean-glossy", name: "Denver Ocean", faces: 4, family: "white", hex: "#f0ece6", page: 15 },
  { slug: "elite-natural-glossy", name: "Elite Natural", faces: 4, family: "white", hex: "#e6e8e1", page: 17 },
  { slug: "funky-mud-glossy", name: "Funky Mud", faces: 4, family: "grey", hex: "#dedad2", page: 19 },
  { slug: "funky-natural-glossy", name: "Funky Natural", faces: 4, family: "grey", hex: "#d6d7cd", page: 21 },
  { slug: "grizo-mix-glossy", name: "Grizo Mix", faces: 4, family: "grey", hex: "#d9dbd5", page: 23 },
  { slug: "hurican-leaf-glossy", name: "Hurican Leaf", faces: 4, family: "sage", hex: "#c1c9b7", page: 25 },
  { slug: "hurican-mud-glossy", name: "Hurican Mud", faces: 4, family: "beige", hex: "#dfd7cb", page: 27 },
  { slug: "hurican-musterd-glossy", name: "Hurican Musterd", faces: 4, family: "bronze", hex: "#e0d5b9", page: 29 },
  { slug: "hurican-sand-glossy", name: "Hurican Sand", faces: 4, family: "grey", hex: "#cbc9c6", page: 31 },
  { slug: "hustle-lust-glossy", name: "Hustle Lust", faces: 4, family: "teal", hex: "#a9bdb5", page: 33 },
  { slug: "hustle-mint-glossy", name: "Hustle Mint", faces: 4, family: "teal", hex: "#b9c0bc", page: 35 },
  { slug: "hustle-yellow-glossy", name: "Hustle Yellow", faces: 4, family: "bronze", hex: "#ebdaa3", page: 37 },
  { slug: "jemster-musterd-glossy", name: "Jemster Musterd", faces: 4, family: "white", hex: "#efe8e2", page: 39 },
  { slug: "jurk-leaf-glossy", name: "Jurk Leaf", faces: 4, family: "white", hex: "#f8f8f5", page: 41 },
  { slug: "jurk-natural-glossy", name: "Jurk Natural", faces: 4, family: "white", hex: "#f9f7f5", page: 43 },
  { slug: "kinder-leaf-glossy", name: "Kinder Leaf", faces: 4, family: "sage", hex: "#e5e3d5", page: 45 },
  { slug: "klay-olive-glossy", name: "Klay Olive", faces: 4, family: "white", hex: "#f2f1ea", page: 47 },
  { slug: "limstone-green-glossy", name: "Limstone Green", faces: 4, family: "sage", hex: "#ddddcf", page: 49 },
  { slug: "limstone-natural-glossy", name: "Limstone Natural", faces: 4, family: "white", hex: "#e6e2d8", page: 51 },
  { slug: "moris-leaf-glossy", name: "Moris Leaf", faces: 4, family: "sage", hex: "#acb7a5", page: 53 },
  { slug: "moris-lust-glossy", name: "Moris Lust", faces: 4, family: "bronze", hex: "#ddcdac", page: 55 },
  { slug: "moris-mix-glossy", name: "Moris Mix", faces: 4, family: "blue", hex: "#b7bfbf", page: 57 },
  { slug: "nord-aqua-glossy", name: "Nord Aqua", faces: 4, family: "teal", hex: "#e0e7e2", page: 59 },
  { slug: "nord-red-glossy", name: "Nord Red", faces: 4, family: "white", hex: "#efe8dd", page: 61 },
  { slug: "optical-mix-glossy", name: "Optical Mix", faces: 4, family: "grey", hex: "#ced3d2", page: 63 },
  { slug: "optical-natural-glossy", name: "Optical Natural", faces: 4, family: "grey", hex: "#d8d3cc", page: 65 },
  { slug: "optical-olive-glossy", name: "Optical Olive", faces: 4, family: "sage", hex: "#d4d3c7", page: 67 },
  { slug: "qural-mint-glossy", name: "Qural Mint", faces: 4, family: "teal", hex: "#d8ded8", page: 69 },
  { slug: "qural-musterd-glossy", name: "Qural Musterd", faces: 4, family: "beige", hex: "#e6e2ce", page: 71 },
  { slug: "releav-mix-glossy", name: "Releav Mix", faces: 4, family: "beige", hex: "#e6d8c3", page: 73 },
  { slug: "adari-glossy", name: "Adari", faces: 4, family: "teal", hex: "#a5c0c4", page: 75 },
  { slug: "brilo-aqut-glossy", name: "Brilo Aqut", faces: 4, family: "white", hex: "#f8faf9", page: 77 },
  { slug: "brilo-midas-glossy", name: "Brilo Midas", faces: 4, family: "white", hex: "#f5f3f1", page: 79 },
  { slug: "caly-city-glossy", name: "Caly City", faces: 4, family: "teal", hex: "#98b0aa", page: 81 },
  { slug: "carol-glossy", name: "Carol", faces: 4, family: "teal", hex: "#779fa2", page: 83 },
  { slug: "eistolli-mieal-glossy", name: "Eistolli Mieal", faces: 4, family: "white", hex: "#ece5df", page: 85 },
  { slug: "eistolli-neum-glossy", name: "Eistolli Neum", faces: 4, family: "white", hex: "#ece7e2", page: 87 },
  { slug: "equnic-glossy", name: "Equnic", faces: 4, family: "teal", hex: "#80acb4", page: 89 },
  { slug: "exotic-aqua-glossy", name: "Exotic Aqua", faces: 4, family: "teal", hex: "#758d8b", page: 91 },
  { slug: "henado-glossy", name: "Henado", faces: 4, family: "teal", hex: "#698486", page: 93 },
  { slug: "kairos-glossy", name: "Kairos", faces: 4, family: "teal", hex: "#a4bcbe", page: 95 },
  { slug: "negro-bronz-glossy", name: "Negro Bronz", faces: 4, family: "brown", hex: "#8f8279", page: 97 },
  { slug: "negro-sez-glossy", name: "Negro Sez", faces: 4, family: "blue", hex: "#818ca0", page: 99 },
  { slug: "negro-teal-glossy", name: "Negro Teal", faces: 4, family: "teal", hex: "#7d888b", page: 101 },
  { slug: "otis-eliza-glossy", name: "Otis Eliza", faces: 4, family: "grey", hex: "#d5d5d5", page: 103 },
  { slug: "rossil-marfila-glossy", name: "Rossil Marfila", faces: 4, family: "beige", hex: "#f0e7d6", page: 105 },
  { slug: "victorian-sea-glossy", name: "Victorian Sea", faces: 4, family: "teal", hex: "#aec5c8", page: 107 },
];

// 10 of the 60 Wooden Series designs, chosen for range (light → dark, natural → grey) and one of each
// pattern (herringbone, chevron, geometric, multi-plank, spalted); near-identical colourways skipped.
// Every design in the catalogue: 600×1200 mm · Wood Matt · 8.5 mm; faces = the catalogue's "Random" count.
export const WOODEN_SERIES: CatalogueEntry[] = [
  { slug: "fame-beige-wood", name: "Fame Beige", faces: 1, family: "bronze", hex: "#d7b07f", page: 20, shown: { space: "Living room", surface: "floor" } },
  { slug: "gleam-coal-wood", name: "Gleam Coal", faces: 1, family: "charcoal", hex: "#6e5d51", page: 34, shown: { space: "Living room", surface: "floor" } },
  { slug: "boxey-mix-wood", name: "Boxey Mix", faces: 1, family: "beige", hex: "#c8ab89", page: 16, shown: { space: "Dining room", surface: "floor" } },
  { slug: "insignia-brown-wood", name: "Insignia Brown", faces: 3, family: "brown", hex: "#a37452", page: 50, shown: { space: "Kitchen", surface: "wall" } },
  { slug: "nova-wenge-wood", name: "Nova Wenge", faces: 4, family: "brown", hex: "#83664b", page: 78, shown: { space: "Living room", surface: "floor" } },
  { slug: "fantasia-beige-wood", name: "Fantasia Beige", faces: 4, family: "beige", hex: "#f3d6ae", page: 26, shown: { space: "Dining & living area", surface: "floor" } },
  { slug: "myriad-coal-wood", name: "Myriad Coal", faces: 4, family: "grey", hex: "#8c7f78", page: 70, shown: { space: "Kitchen bar", surface: "floor" } },
  { slug: "optima-silver-wood", name: "Optima Silver", faces: 4, family: "white", hex: "#d5d5d3", page: 92, shown: { space: "Restaurant & bar", surface: "floor" } },
  { slug: "luxuria-natural-wood", name: "Luxuria Natural", faces: 4, family: "brown", hex: "#9b8464", page: 58, shown: { space: "Living room", surface: "wall" } },
  { slug: "zitto-natural-wood", name: "Zitto Natural", faces: 4, family: "beige", hex: "#c0a78f", page: 120, shown: { space: "Dining room", surface: "floor" } },
];
// 10 of the 80 3D Collection designs: one of each distinct idea (spheres, ornamental, metallic, geometric,
// sculpted white, floral relief, pebbles, wood-look, floral colour); near-duplicates skipped.
// Catalogue per design: code, 600×600 mm, finish Glossy. Names are the catalogue codes.
export const THREE_D: CatalogueEntry[] = [
  { slug: "3d-43", name: "3D-43", faces: 1, family: "beige", hex: "#e0ceba", page: 45, look: "Sculpted glossy spheres in terracotta, cream and smoke" },
  { slug: "3d-47", name: "3D-47", faces: 1, family: "blue", hex: "#7f8da5", page: 49, look: "An ornamental medallion in blue and sand on a blue stone ground" },
  { slug: "3d-51", name: "3D-51", faces: 1, family: "grey", hex: "#b4b3b1", page: 53, look: "A faceted, crumpled-silver relief" },
  { slug: "3d-27", name: "3D-27", faces: 1, family: "brown", hex: "#8b725f", page: 30, look: "A copper metallic mosaic of raised squares" },
  { slug: "3d-58", name: "3D-58", faces: 1, family: "grey", hex: "#c6c7c9", page: 60, look: "Isometric cubes in black, grey and white marble" },
  { slug: "3d-75", name: "3D-75", faces: 1, family: "white", hex: "#cbcbcb", page: 77, look: "Flowing white waves in sculpted relief" },
  { slug: "3d-81", name: "3D-81", faces: 1, family: "beige", hex: "#bcb6ab", page: 83, look: "Cream roses and leaves in raised relief" },
  { slug: "3d-80", name: "3D-80", faces: 1, family: "brown", hex: "#b1a195", page: 82, look: "River pebbles in white, rust and stone" },
  { slug: "3d-72", name: "3D-72", faces: 1, family: "bronze", hex: "#ba9065", page: 74, look: "Raised wood-look blocks in warm honey tones" },
  { slug: "3d-78", name: "3D-78", faces: 1, family: "blue", hex: "#cad1de", page: 80, look: "Blue flowers and grey leaves on white" },
];
// The 10 designs KEDONIX selected from the 60×60 CM Polished catalogue. Names exactly as printed in the
// catalogue (incl. its spellings "Onyxi Azul", "China Mozek", "Marrazi Grande Blue"); every spec block reads
// "GLOSSY | 600x600mm | N Random". Only 3 have a matching interior page (by the name printed on it).
export const POLISHED: CatalogueEntry[] = [
  { slug: "carrara-white-marble-polished", name: "Carrara White Marble", faces: 9, family: "white", hex: "#fdfdfd", page: 8, style: "Marble", look: "Bright white marble with fine grey and taupe veining" },
  { slug: "champion-brown-polished", name: "Champion Brown", faces: 8, family: "brown", hex: "#a79b85", page: 8, interior: 9, style: "Stone", look: "Taupe-grey stone with rust and copper veining" },
  { slug: "onyx-river-gold-polished", name: "Onyx River Gold", faces: 8, family: "beige", hex: "#faecd7", page: 22, style: "Onyx", look: "Warm cream onyx with soft gold-orange veins" },
  { slug: "onyx-brilliant-silver-polished", name: "Onyx Brilliant Silver", faces: 10, family: "white", hex: "#f1f5f9", page: 24, style: "Onyx", look: "Luminous white onyx with fine silver-grey veins" },
  { slug: "onyxi-azul-polished", name: "Onyxi Azul", faces: 8, family: "blue", hex: "#cfd0d6", page: 24, interior: 25, style: "Onyx", look: "Icy blue onyx with brown and gold veining" },
  { slug: "breccia-gold-polished", name: "Breccia Gold", faces: 4, family: "bronze", hex: "#ddc5ab", page: 48, interior: 49, style: "Breccia marble", look: "Breccia marble of golden-orange and grey fragments" },
  { slug: "china-mozek-polished", name: "China Mozek", faces: 3, family: "white", hex: "#e4e2e2", page: 52, style: "Marble", look: "Swirling white marble with flowing blue and bronze veins" },
  { slug: "french-copper-polished", name: "French Copper", faces: 5, family: "beige", hex: "#f2e8d8", page: 64, style: "Marble", look: "Cream marble with fine copper-red crackle veining" },
  { slug: "marrazi-grande-blue-polished", name: "Marrazi Grande Blue", faces: 5, family: "grey", hex: "#dfdcd6", page: 74, style: "Onyx", look: "Silver-grey onyx with blue-grey depths and gold veins" },
  { slug: "vecchiano-grey-polished", name: "Vecchiano Grey", faces: 5, family: "grey", hex: "#b3a7a1", page: 96, style: "Marble", look: "Taupe-grey marble with dramatic white and rust veining" },
];
// The 10 designs KEDONIX selected from the large-format catalogue. Names and finishes exactly as printed
// (SP.COLOUR / HIGH GLOSS / RUSTIC). Only Apex Natural and Berkane Beige pages print a size ("1200 x 1200");
// face count is not printed (pages show 3 faces under "RANDOM"); the others print no size — the packing page lists 1200×1200 and 1000×1000 mm, so their size
// is left to be confirmed rather than guessed. Interiors: the photo on the same page, or the
// "CONCEPT OF <NAME>" page for the two split-layout designs.
export const LARGE_FORMAT: CatalogueEntry[] = [
  { slug: "almond-green-lf", name: "Almond Green", faces: 3, family: "teal", hex: "#545e5c", page: 1, interior: 1, finish: "SP Colour", style: "Stone", look: "Deep teal-green stone with gold and blue crystal veining" },
  { slug: "aquamarina-lf", name: "Aquamarina", faces: 3, family: "teal", hex: "#a1b0b1", page: 2, interior: 2, finish: "SP Colour", style: "Onyx", look: "Aqua onyx with soft white veins and rust highlights" },
  { slug: "breccia-aurora-lf", name: "Breccia Aurora", faces: 3, family: "bronze", hex: "#e4c7a4", page: 3, interior: 3, finish: "High Gloss", style: "Breccia marble", look: "Honey-peach breccia with cream and rust fragments" },
  { slug: "osiris-grey-lf", name: "Osiris Grey", faces: 3, family: "charcoal", hex: "#605a58", page: 4, interior: 4, finish: "High Gloss", style: "Marble", look: "Dark grey marble with fine white and gold veins" },
  { slug: "aiken-grey-lf", name: "Aiken Grey", faces: 3, family: "grey", hex: "#959595", page: 6, interior: 6, finish: "Rustic", style: "Concrete", look: "Mid-grey concrete look with a soft, cloudy texture" },
  { slug: "apex-natural-lf", name: "Apex Natural", faces: 3, family: "beige", hex: "#cec6bc", page: 13, interior: 12, finish: "Rustic", size: "1200×1200 mm", style: "Marble", look: "Warm grey stone marble with fine gold and white veining" },
  { slug: "berkane-beige-lf", name: "Berkane Beige", faces: 3, family: "beige", hex: "#e6d7c7", page: 17, interior: 16, finish: "Rustic", size: "1200×1200 mm", style: "Marble", look: "Soft beige marble with delicate veining" },
  { slug: "devil-ash-lf", name: "Devil Ash", faces: 3, family: "charcoal", hex: "#756e6c", page: 19, interior: 19, finish: "Rustic", style: "Concrete", look: "Dark ash-grey concrete look with a subtle mottled texture" },
  { slug: "eden-light-lf", name: "Eden Light", faces: 3, family: "white", hex: "#dfd9d2", page: 27, interior: 27, finish: "Rustic", style: "Stone", look: "Light ivory stone with soft clouding" },
  { slug: "troyal-gris-lf", name: "Troyal Gris", faces: 3, family: "grey", hex: "#8f867e", page: 46, interior: 46, finish: "Rustic", style: "Stone", look: "Taupe-grey stone with fine white veining" },
];

// Glossy Series — "60x120cm glossy 3.pdf": all 58 designs (pages 4–118; each spec page reads
// "Size: 600x1200mm · Finish: Glossy · RANDOM: n", followed by that design's room photo).
// family = measured tile colour (OKLCH rule), with Marvel Blue / Rich Grey / Rich Yellow / Rich Rose / Roman Mud set by eye.
export const GLOSSY_SERIES: CatalogueEntry[] = [
  { slug: "martin-brown-glossy-series", name: "Martin Brown", faces: 3, family: "beige", hex: "#e0d5c6", page: 4, interior: 5 },
  { slug: "martin-grey-glossy-series", name: "Martin Grey", faces: 3, family: "grey", hex: "#d2cfcc", page: 6, interior: 7 },
  { slug: "martin-natural-glossy-series", name: "Martin Natural", faces: 3, family: "beige", hex: "#e3dac7", page: 8, interior: 9 },
  { slug: "marvel-blue-glossy-series", name: "Marvel Blue", faces: 4, family: "blue", hex: "#b7bac1", page: 10, interior: 11 },
  { slug: "marvel-charcoal-glossy-series", name: "Marvel Charcoal", faces: 4, family: "charcoal", hex: "#878786", page: 12, interior: 13 },
  { slug: "marvel-choco-glossy-series", name: "Marvel Choco", faces: 4, family: "brown", hex: "#907c6d", page: 14, interior: 15 },
  { slug: "miami-beige-dark-glossy-series", name: "Miami Beige Dark", faces: 4, family: "beige", hex: "#d4c6af", page: 16, interior: 17 },
  { slug: "miami-beige-light-glossy-series", name: "Miami Beige Light", faces: 4, family: "beige", hex: "#eae3d4", page: 18, interior: 19 },
  { slug: "miami-ocean-dark-glossy-series", name: "Miami Ocean Dark", faces: 4, family: "grey", hex: "#a8acaf", page: 20, interior: 21 },
  { slug: "miami-ocean-light-glossy-series", name: "Miami Ocean Light", faces: 4, family: "white", hex: "#dedede", page: 22, interior: 23 },
  { slug: "morix-natural-glossy-series", name: "Morix Natural", faces: 4, family: "white", hex: "#e5e3e0", page: 24, interior: 25 },
  { slug: "morix-ocean-glossy-series", name: "Morix Ocean", faces: 4, family: "white", hex: "#e5e5e7", page: 26, interior: 27 },
  { slug: "nexa-brown-glossy-series", name: "Nexa Brown", faces: 4, family: "bronze", hex: "#caa27e", page: 28, interior: 29 },
  { slug: "nexa-choco-glossy-series", name: "Nexa Choco", faces: 4, family: "brown", hex: "#bfa991", page: 30, interior: 31 },
  { slug: "nexa-ivory-glossy-series", name: "Nexa Ivory", faces: 4, family: "beige", hex: "#f6dcbb", page: 32, interior: 33 },
  { slug: "octiva-beige-glossy-series", name: "Octiva Beige", faces: 4, family: "beige", hex: "#f4dec4", page: 34, interior: 35 },
  { slug: "octiva-mud-glossy-series", name: "Octiva Mud", faces: 4, family: "beige", hex: "#e9e2d9", page: 36, interior: 37 },
  { slug: "octiva-rose-glossy-series", name: "Octiva Rose", faces: 4, family: "beige", hex: "#e9cdaf", page: 38, interior: 39 },
  { slug: "opera-mix-glossy-series", name: "Opera Mix", faces: 4, family: "beige", hex: "#e2dbd2", page: 40, interior: 41 },
  { slug: "opera-natural-glossy-series", name: "Opera Natural", faces: 4, family: "beige", hex: "#e8d9c5", page: 42, interior: 43 },
  { slug: "opera-pearl-glossy-series", name: "Opera Pearl", faces: 4, family: "white", hex: "#e1dcd6", page: 44, interior: 45 },
  { slug: "oscar-grey-glossy-series", name: "Oscar Grey", faces: 4, family: "white", hex: "#e5e5e5", page: 46, interior: 47 },
  { slug: "oscar-natural-glossy-series", name: "Oscar Natural", faces: 4, family: "beige", hex: "#f1e6d5", page: 48, interior: 49 },
  { slug: "oscar-venice-glossy-series", name: "Oscar Venice", faces: 4, family: "beige", hex: "#efe0c5", page: 50, interior: 51 },
  { slug: "oxted-brown-glossy-series", name: "Oxted Brown", faces: 3, family: "beige", hex: "#e9e3db", page: 52, interior: 53 },
  { slug: "oxted-pearl-glossy-series", name: "Oxted Pearl", faces: 3, family: "white", hex: "#dedbd8", page: 54, interior: 55 },
  { slug: "persia-grey-dark-glossy-series", name: "Persia Grey Dark", faces: 4, family: "grey", hex: "#babab5", page: 56, interior: 57 },
  { slug: "persia-grey-light-glossy-series", name: "Persia Grey Light", faces: 4, family: "white", hex: "#dfdfde", page: 58, interior: 59 },
  { slug: "persia-musterd-dark-glossy-series", name: "Persia Musterd Dark", faces: 4, family: "brown", hex: "#c1b3a2", page: 60, interior: 61 },
  { slug: "persia-musterd-light-glossy-series", name: "Persia Musterd Light", faces: 4, family: "beige", hex: "#e6ddd0", page: 62, interior: 63 },
  { slug: "renato-beige-glossy-series", name: "Renato Beige", faces: 4, family: "beige", hex: "#f5e5ce", page: 64, interior: 65 },
  { slug: "renato-gris-glossy-series", name: "Renato Gris", faces: 4, family: "grey", hex: "#dad5ce", page: 66, interior: 67 },
  { slug: "renato-natural-glossy-series", name: "Renato Natural", faces: 4, family: "white", hex: "#ebe6e1", page: 68, interior: 69 },
  { slug: "renato-rose-glossy-series", name: "Renato Rose", faces: 4, family: "beige", hex: "#f9e2c9", page: 70, interior: 71 },
  { slug: "reven-beige-glossy-series", name: "Reven Beige", faces: 4, family: "beige", hex: "#f5dfc4", page: 72, interior: 73 },
  { slug: "reven-ivory-glossy-series", name: "Reven Ivory", faces: 4, family: "beige", hex: "#fdebd2", page: 74, interior: 75 },
  { slug: "reven-mud-glossy-series", name: "Reven Mud", faces: 4, family: "beige", hex: "#ebe4dc", page: 76, interior: 77 },
  { slug: "rich-grey-glossy-series", name: "Rich Grey", faces: 4, family: "sage", hex: "#a5a7a2", page: 78, interior: 79 },
  { slug: "rich-rose-glossy-series", name: "Rich Rose", faces: 4, family: "mauve", hex: "#a0988d", page: 80, interior: 81 },
  { slug: "rich-yellow-glossy-series", name: "Rich Yellow", faces: 4, family: "sage", hex: "#b5a58a", page: 82, interior: 83 },
  { slug: "rio-brown-glossy-series", name: "Rio Brown", faces: 4, family: "beige", hex: "#eedec7", page: 84, interior: 85 },
  { slug: "rio-gris-glossy-series", name: "Rio Gris", faces: 4, family: "grey", hex: "#ccc9c5", page: 86, interior: 87 },
  { slug: "rio-natural-glossy-series", name: "Rio Natural", faces: 4, family: "beige", hex: "#d9d5c9", page: 88, interior: 89 },
  { slug: "rio-pearl-glossy-series", name: "Rio Pearl", faces: 4, family: "white", hex: "#f3efec", page: 90, interior: 91 },
  { slug: "risby-brown-dark-glossy-series", name: "Risby Brown Dark", faces: 4, family: "brown", hex: "#c4b6a7", page: 92, interior: 93 },
  { slug: "risby-brown-light-glossy-series", name: "Risby Brown Light", faces: 4, family: "beige", hex: "#dfd8d0", page: 94, interior: 95 },
  { slug: "risby-natural-dark-glossy-series", name: "Risby Natural Dark", faces: 4, family: "grey", hex: "#b4b2ae", page: 96, interior: 97 },
  { slug: "risby-natural-light-glossy-series", name: "Risby Natural Light", faces: 4, family: "beige", hex: "#e2d6c8", page: 98, interior: 99 },
  { slug: "river-blue-glossy-series", name: "River Blue", faces: 4, family: "grey", hex: "#b5b5b7", page: 100, interior: 101 },
  { slug: "river-natural-glossy-series", name: "River Natural", faces: 4, family: "grey", hex: "#c0bab5", page: 102, interior: 103 },
  { slug: "roman-mud-glossy-series", name: "Roman Mud", faces: 4, family: "grey", hex: "#b2ada3", page: 104, interior: 105 },
  { slug: "roman-pearl-glossy-series", name: "Roman Pearl", faces: 4, family: "grey", hex: "#b7b4b3", page: 106, interior: 107 },
  { slug: "sabbia-brown-glossy-series", name: "Sabbia Brown", faces: 4, family: "beige", hex: "#e0cfbb", page: 108, interior: 109 },
  { slug: "sabbia-natural-glossy-series", name: "Sabbia Natural", faces: 4, family: "beige", hex: "#d8d0c5", page: 110, interior: 111 },
  { slug: "sabbia-pearl-glossy-series", name: "Sabbia Pearl", faces: 4, family: "grey", hex: "#d2d1cd", page: 112, interior: 113 },
  { slug: "sedar-natural-glossy-series", name: "Sedar Natural", faces: 4, family: "white", hex: "#f2ede8", page: 114, interior: 115 },
  { slug: "sedar-pearl-glossy-series", name: "Sedar Pearl", faces: 4, family: "white", hex: "#f0efed", page: 116, interior: 117 },
  { slug: "sedar-venice-glossy-series", name: "Sedar Venice", faces: 4, family: "white", hex: "#f9f9f5", page: 118, interior: 119 },
];

// Matt — "60x120cm matt 1.pdf": all 62 designs (pages 6–128; each spec page reads
// "SIZE : 600X1200MM | SURFACES : MATT | FACES : 0n", followed by that design's room photo).
// family = measured tile colour (OKLCH rule), with mid taupes / camels / Champina Sky set by eye.
export const MATT_SERIES: CatalogueEntry[] = [
  { slug: "advik-beige-matt", name: "Advik Beige", faces: 4, family: "beige", hex: "#f0decc", page: 6, interior: 7 },
  { slug: "advik-camel-matt", name: "Advik Camel", faces: 4, family: "beige", hex: "#c4b29d", page: 8, interior: 9 },
  { slug: "advik-grey-matt", name: "Advik Grey", faces: 4, family: "grey", hex: "#a2a19e", page: 10, interior: 11 },
  { slug: "advik-mud-matt", name: "Advik Mud", faces: 4, family: "beige", hex: "#bcb2a2", page: 12, interior: 13 },
  { slug: "alexa-brown-dark-matt", name: "Alexa Brown Dark", faces: 4, family: "bronze", hex: "#cdb596", page: 14, interior: 15 },
  { slug: "alexa-brown-light-matt", name: "Alexa Brown Light", faces: 4, family: "beige", hex: "#eceacf", page: 16, interior: 17 },
  { slug: "alexa-choco-dark-matt", name: "Alexa Choco Dark", faces: 4, family: "brown", hex: "#ae9a8a", page: 18, interior: 19 },
  { slug: "alexa-choco-light-matt", name: "Alexa Choco Light", faces: 4, family: "beige", hex: "#ddcec2", page: 20, interior: 21 },
  { slug: "alexa-grey-dark-matt", name: "Alexa Grey Dark", faces: 4, family: "grey", hex: "#b4b4b7", page: 22, interior: 23 },
  { slug: "alexa-grey-light-matt", name: "Alexa Grey Light", faces: 4, family: "grey", hex: "#d6d6d5", page: 24, interior: 25 },
  { slug: "almira-brown-matt", name: "Almira Brown", faces: 4, family: "brown", hex: "#ad9481", page: 26, interior: 27 },
  { slug: "almira-grey-matt", name: "Almira Grey", faces: 4, family: "grey", hex: "#d9d5d2", page: 28, interior: 29 },
  { slug: "almira-gris-matt", name: "Almira Gris", faces: 4, family: "grey", hex: "#a1a2a7", page: 30, interior: 31 },
  { slug: "almira-mud-matt", name: "Almira Mud", faces: 4, family: "bronze", hex: "#c7b297", page: 32, interior: 33 },
  { slug: "altis-camel-matt", name: "Altis Camel", faces: 3, family: "beige", hex: "#cfc4b7", page: 34, interior: 35 },
  { slug: "altis-grey-matt", name: "Altis Grey", faces: 3, family: "grey", hex: "#bfbdbe", page: 36, interior: 37 },
  { slug: "apolo-beige-matt", name: "Apolo Beige", faces: 4, family: "beige", hex: "#f1e2d0", page: 38, interior: 39 },
  { slug: "apolo-camel-matt", name: "Apolo Camel", faces: 4, family: "beige", hex: "#cbbdb2", page: 40, interior: 41 },
  { slug: "apolo-grey-matt", name: "Apolo Grey", faces: 4, family: "grey", hex: "#b8b7b5", page: 42, interior: 43 },
  { slug: "apolo-mud-matt", name: "Apolo Mud", faces: 4, family: "beige", hex: "#c9beae", page: 44, interior: 45 },
  { slug: "arcelli-brown-matt", name: "Arcelli Brown", faces: 4, family: "bronze", hex: "#d5bfa6", page: 46, interior: 47 },
  { slug: "arcelli-mix-matt", name: "Arcelli Mix", faces: 4, family: "beige", hex: "#e4dad2", page: 48, interior: 49 },
  { slug: "arcelli-mud-matt", name: "Arcelli Mud", faces: 4, family: "grey", hex: "#bbada2", page: 50, interior: 51 },
  { slug: "arich-brown-matt", name: "Arich Brown", faces: 4, family: "brown", hex: "#c5a78f", page: 52, interior: 53 },
  { slug: "arich-crema-matt", name: "Arich Crema", faces: 4, family: "bronze", hex: "#e2c7a7", page: 54, interior: 55 },
  { slug: "arich-gris-matt", name: "Arich Gris", faces: 4, family: "charcoal", hex: "#898989", page: 56, interior: 57 },
  { slug: "arich-mud-matt", name: "Arich Mud", faces: 4, family: "mauve", hex: "#b8a499", page: 58, interior: 59 },
  { slug: "arina-brown-matt", name: "Arina Brown", faces: 4, family: "mauve", hex: "#c2ac9c", page: 60, interior: 61 },
  { slug: "arina-grey-matt", name: "Arina Grey", faces: 4, family: "grey", hex: "#b4b5ba", page: 62, interior: 63 },
  { slug: "arina-mud-matt", name: "Arina Mud", faces: 4, family: "grey", hex: "#b4aba6", page: 64, interior: 65 },
  { slug: "artiz-grey-matt", name: "Artiz Grey", faces: 4, family: "grey", hex: "#b7b2af", page: 66, interior: 67 },
  { slug: "artiz-mix-matt", name: "Artiz Mix", faces: 4, family: "grey", hex: "#bcaea4", page: 68, interior: 69 },
  { slug: "artiz-mud-matt", name: "Artiz Mud", faces: 4, family: "grey", hex: "#bab3a9", page: 70, interior: 71 },
  { slug: "astrum-grey-matt", name: "Astrum Grey", faces: 4, family: "grey", hex: "#c1c1c1", page: 72, interior: 73 },
  { slug: "astrum-mud-matt", name: "Astrum Mud", faces: 4, family: "grey", hex: "#c5bfb8", page: 74, interior: 75 },
  { slug: "astrum-pearl-matt", name: "Astrum Pearl", faces: 4, family: "beige", hex: "#cfc8bd", page: 76, interior: 77 },
  { slug: "astrum-smoke-matt", name: "Astrum Smoke", faces: 4, family: "grey", hex: "#d1cac3", page: 78, interior: 79 },
  { slug: "barcelona-camel-matt", name: "Barcelona Camel", faces: 4, family: "beige", hex: "#c5b7a8", page: 80, interior: 81 },
  { slug: "barcelona-grey-matt", name: "Barcelona Grey", faces: 4, family: "grey", hex: "#bfbfbf", page: 82, interior: 83 },
  { slug: "barcelona-mud-matt", name: "Barcelona Mud", faces: 4, family: "grey", hex: "#c0b9b3", page: 84, interior: 85 },
  { slug: "butter-bronze-matt", name: "Butter Bronze", faces: 4, family: "bronze", hex: "#906b50", page: 86, interior: 87 },
  { slug: "butter-crema-matt", name: "Butter Crema", faces: 4, family: "beige", hex: "#ebd6bc", page: 88, interior: 89 },
  { slug: "butter-grey-matt", name: "Butter Grey", faces: 4, family: "grey", hex: "#9a9792", page: 90, interior: 91 },
  { slug: "butter-smoke-matt", name: "Butter Smoke", faces: 4, family: "white", hex: "#e5e6e1", page: 92, interior: 93 },
  { slug: "calypso-mine-matt", name: "Calypso Mine", faces: 4, family: "brown", hex: "#918273", page: 94, interior: 95 },
  { slug: "calypso-rio-matt", name: "Calypso Rio", faces: 4, family: "brown", hex: "#9c8670", page: 96, interior: 97 },
  { slug: "candy-grey-matt", name: "Candy Grey", faces: 4, family: "grey", hex: "#a6a9af", page: 98, interior: 99 },
  { slug: "candy-gris-matt", name: "Candy Gris", faces: 4, family: "charcoal", hex: "#86827f", page: 100, interior: 101 },
  { slug: "candy-mix-matt", name: "Candy Mix", faces: 4, family: "brown", hex: "#948c83", page: 102, interior: 103 },
  { slug: "candy-ocean-matt", name: "Candy Ocean", faces: 4, family: "charcoal", hex: "#7f8484", page: 104, interior: 105 },
  { slug: "cardio-brown-matt", name: "Cardio Brown", faces: 4, family: "bronze", hex: "#b89f86", page: 106, interior: 107 },
  { slug: "cardio-grey-matt", name: "Cardio Grey", faces: 4, family: "grey", hex: "#cecece", page: 108, interior: 109 },
  { slug: "cardio-mud-matt", name: "Cardio Mud", faces: 4, family: "beige", hex: "#b7aa9c", page: 110, interior: 111 },
  { slug: "cemento-almond-matt", name: "Cemento Almond", faces: 4, family: "white", hex: "#eee7e0", page: 112, interior: 113 },
  { slug: "cemento-beige-matt", name: "Cemento Beige", faces: 4, family: "beige", hex: "#ebdecf", page: 114, interior: 115 },
  { slug: "cemento-grey-matt", name: "Cemento Grey", faces: 4, family: "grey", hex: "#d2d2d0", page: 116, interior: 117 },
  { slug: "cemento-mud-matt", name: "Cemento Mud", faces: 4, family: "grey", hex: "#cec6c0", page: 118, interior: 119 },
  { slug: "cemento-white-matt", name: "Cemento White", faces: 4, family: "white", hex: "#f1f1f1", page: 120, interior: 121 },
  { slug: "champina-grey-matt", name: "Champina Grey", faces: 4, family: "white", hex: "#dcdcdc", page: 122, interior: 123 },
  { slug: "champina-gris-matt", name: "Champina Gris", faces: 4, family: "grey", hex: "#bbbbbd", page: 124, interior: 125 },
  { slug: "champina-mud-matt", name: "Champina Mud", faces: 4, family: "beige", hex: "#c7c1b5", page: 126, interior: 127 },
  { slug: "champina-sky-matt", name: "Champina Sky", faces: 4, family: "blue", hex: "#dce2ef", page: 128, interior: 129 },
];
