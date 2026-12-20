/**
 * Sanitaryware division — data from the supplied Sanitaryware Catalogue (70 pages).
 *
 * Every product below was read from the catalogue: model names, codes, dimensions, flushing type, trap and
 * labelled features are exactly as printed, and images are cropped from the catalogue pages. Nothing is invented:
 * fields the catalogue doesn't give are simply absent.
 *
 * Curation: up to 10 products per category, chosen by hand and shown in `order`. To change the selection, edit
 * this list (keep `order` sequential within a category). `featured` marks the products shown in the landing
 * page's "Featured products" row. `page` is the catalogue page the product appears on.
 */

export type SanitaryCategoryId =
  | "one-piece"
  | "wall-hung"
  | "table-top"
  | "integrated-basin"
  | "pedestal-basin"
  | "half-pedestal-basin"
  | "wall-mounted-basin"
  | "counter-basin"
  | "urinal"
  | "orissa-pan-ewc";

export const SANITARY_CATEGORY_ORDER: SanitaryCategoryId[] = [
  "one-piece",
  "wall-hung",
  "table-top",
  "integrated-basin",
  "pedestal-basin",
  "half-pedestal-basin",
  "wall-mounted-basin",
  "counter-basin",
  "urinal",
  "orissa-pan-ewc",
];

type SanitaryCategory = {
  name: string;
  /** two-to-four-word descriptor for menus */
  short: string;
  /** singular, used in product descriptions */
  item: string;
  /** product whose photo represents the category */
  cover: string;
  text: string;
};

// `text` describes the product type in general terms (what it is and where it goes), not product claims
export const SANITARY_CATEGORIES: Record<SanitaryCategoryId, SanitaryCategory> = {
  "one-piece": {
    name: "One Piece",
    short: "Floor-standing WCs",
    item: "one-piece WC",
    cover: "athos-one-piece-21014",
    text: "Floor-standing WCs with the cistern and bowl formed as a single piece — washdown and siphonic models.",
  },
  "wall-hung": {
    name: "Wall Hung",
    short: "Wall-mounted WCs",
    item: "wall-hung WC",
    cover: "corona-rimless-wall-hung-11011",
    text: "WCs mounted on the wall, clear of the floor, with a P-trap — including rimless models.",
  },
  "table-top": {
    name: "Table Top",
    short: "Above-counter basins",
    item: "table-top basin",
    cover: "orniva-table-top-31057",
    text: "Basins that sit on a vanity or counter top — round, square and sculpted forms.",
  },
  "integrated-basin": {
    name: "Integrated Basin",
    short: "Bowl and base as one form",
    item: "integrated basin",
    cover: "livon-integrated-basin-25002",
    text: "Basins whose bowl and base are designed as one sculpted form.",
  },
  "pedestal-basin": {
    name: "Pedestal Basin",
    short: "Full-height pedestal",
    item: "pedestal basin",
    cover: "lava-pedestal-basin-51001",
    text: "Wash basins on a full-height floor-standing pedestal.",
  },
  "half-pedestal-basin": {
    name: "Half Pedestal Basin",
    short: "Wall-fixed, half pedestal",
    item: "half pedestal basin",
    cover: "alive-half-pedestal-basin-51023",
    text: "Wall-fixed basins with a half pedestal that covers the waste pipework.",
  },
  "wall-mounted-basin": {
    name: "Wall Mounted Basin",
    short: "Compact wall basins",
    item: "wall-mounted basin",
    cover: "bolt-plus-wall-mounted-basin-41023",
    text: "Compact basins fixed directly to the wall — ideal for cloakrooms and smaller washrooms.",
  },
  "counter-basin": {
    name: "Counter Basin",
    short: "Set into a counter",
    item: "counter basin",
    cover: "rambo-counter-basin-35001",
    text: "Basins set into a counter or vanity top, including a lab sink.",
  },
  urinal: {
    name: "Urinal",
    short: "Wall-hung urinals",
    item: "urinal",
    cover: "lecto-urinal-65004",
    text: "Wall-hung urinals in three sizes for washrooms and commercial spaces.",
  },
  "orissa-pan-ewc": {
    name: "Orissa Pan & EWC",
    short: "Squatting pans & EWCs",
    item: "Orissa pan / EWC",
    cover: "orissa-pan-21in-orissa-pan-ewc-61002",
    text: "Squatting pans and European water closets (EWC).",
  },
};

export type SanitaryColour = { name: string; finish: "Glossy" | "Matt"; hex: string };

// The catalogue's colour range (colour-range pages and the colour dots on each product): Snow White glossy is the
// standard finish; selected models are also offered in these glossy and matt colours.
const SNOW_WHITE: SanitaryColour = { name: "Snow White", finish: "Glossy", hex: "#f3f3f1" };
export const COLOUR_RANGE: SanitaryColour[] = [
  SNOW_WHITE,
  { name: "Emerald Black", finish: "Glossy", hex: "#2e2f32" },
  { name: "Cosmic Blue", finish: "Glossy", hex: "#0e6b80" },
  { name: "Emerald Black", finish: "Matt", hex: "#38393c" },
  { name: "Stone Grey", finish: "Matt", hex: "#828282" },
  { name: "Dune Brown", finish: "Matt", hex: "#8c705b" },
  { name: "Cosmic Blue", finish: "Matt", hex: "#14758a" },
  { name: "Sierra Pink", finish: "Matt", hex: "#d4b8ab" },
];
export const WHITE_ONLY: SanitaryColour[] = [SNOW_WHITE];

/** Technical specification table printed in the catalogue for the range (values as stated there) */
export const SANITARY_TECH_SPEC: { particular: string; requirement: string; value: string }[] = [
  { particular: "Water absorption", requirement: "0.5% max.", value: "<0.2%" },
  { particular: "Warpage", requirement: "The appliance should not show warpage more than the specified limits", value: "Warpage well within the permissible limits" },
  { particular: "Surface quality", requirement: "No wavy finish on the visible surface", value: "No wavy finish" },
  { particular: "Thickness of glaze", requirement: "Not specified", value: "Min. 400 microns (0.4 mm)" },
  { particular: "Crazing resistance", requirement: "No crazing up to two cycles", value: "No crazing up to four cycles" },
  { particular: "Breaking strength", requirement: "600 kg/sq cm min.", value: "650 to 700 kg/sq cm min." },
  { particular: "Minimum thickness", requirement: "Should be min. 6.0 mm at any place", value: "Min. 7.0 mm at any place" },
  { particular: "Resistance to stains and burns", requirement: "No stain should remain on testing", value: "Passes" },
  { particular: "Resistance to chemicals", requirement: "Should be resistant to all household chemicals", value: "Passes" },
];

export type SanitaryProduct = {
  /** unique id, also the URL slug and image folder */
  id: string;
  /** model name as printed */
  name: string;
  /** model code as printed */
  code: string;
  category: SanitaryCategoryId;
  /** product photograph (white background) */
  image: string;
  /** technical drawing from the catalogue, when it has one */
  drawing?: string;
  /** coloured version photographed on the catalogue's colour-range pages */
  colourImage?: string;
  /** mm, as printed (L × W × H) */
  dimensions?: { l: number; w: number; h: number };
  flushing?: string;
  trap?: string;
  /** features the catalogue labels for this model */
  features: string[];
  /** colour options documented for this model */
  colours?: SanitaryColour[];
  /** shown in the landing page's featured row */
  featured: boolean;
  /** display order within its category */
  order: number;
  /** catalogue page */
  page: number;
};

// generated from the catalogue extraction — see the header comment for how to curate
const LIST: SanitaryProduct[] = [
  /* PRODUCTS:START */
  { id: "athos-one-piece-21014", name: "Athos One PC", code: "21014", category: "one-piece", image: "/sanitaryware/athos-one-piece-21014/product.webp", drawing: "/sanitaryware/athos-one-piece-21014/drawing.webp", colourImage: "/sanitaryware/athos-one-piece-21014/colour.webp", dimensions: { l: 665, w: 345, h: 760 }, flushing: "Siphonic flushing", trap: "S-trap 225 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: true, order: 1, page: 17 },
  { id: "exotic-one-pc-siphonic-one-piece-21017", name: "Exotic One PC Siphonic", code: "21017", category: "one-piece", image: "/sanitaryware/exotic-one-pc-siphonic-one-piece-21017/product.webp", drawing: "/sanitaryware/exotic-one-pc-siphonic-one-piece-21017/drawing.webp", colourImage: "/sanitaryware/exotic-one-pc-siphonic-one-piece-21017/colour.webp", dimensions: { l: 660, w: 369, h: 740 }, flushing: "Siphonic flushing", trap: "S-trap 225 / 300 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: false, order: 2, page: 15 },
  { id: "cobio-one-piece-21004", name: "Cobio One PC", code: "21004", category: "one-piece", image: "/sanitaryware/cobio-one-piece-21004/product.webp", drawing: "/sanitaryware/cobio-one-piece-21004/drawing.webp", colourImage: "/sanitaryware/cobio-one-piece-21004/colour.webp", dimensions: { l: 650, w: 350, h: 730 }, flushing: "Washdown flushing", trap: "S-trap 225 / 300 / 100 mm · P-trap 180 mm", features: ["Integrated jet spray"], colours: COLOUR_RANGE, featured: false, order: 3, page: 9 },
  { id: "rome-one-piece-21022", name: "Rome One PC", code: "21022", category: "one-piece", image: "/sanitaryware/rome-one-piece-21022/product.webp", drawing: "/sanitaryware/rome-one-piece-21022/drawing.webp", colourImage: "/sanitaryware/rome-one-piece-21022/colour.webp", dimensions: { l: 650, w: 350, h: 730 }, flushing: "Rimless washdown flushing", trap: "S-trap 225 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: false, order: 4, page: 9 },
  { id: "lunar-one-piece-21031", name: "Lunar One PC", code: "21031", category: "one-piece", image: "/sanitaryware/lunar-one-piece-21031/product.webp", drawing: "/sanitaryware/lunar-one-piece-21031/drawing.webp", colourImage: "/sanitaryware/lunar-one-piece-21031/colour.webp", dimensions: { l: 670, w: 355, h: 730 }, flushing: "Washdown flushing", trap: "S-trap 225 / 300 mm", features: ["Integrated jet spray"], colours: COLOUR_RANGE, featured: false, order: 5, page: 8 },
  { id: "berlin-one-piece-21023", name: "Berlin One PC", code: "21023", category: "one-piece", image: "/sanitaryware/berlin-one-piece-21023/product.webp", drawing: "/sanitaryware/berlin-one-piece-21023/drawing.webp", colourImage: "/sanitaryware/berlin-one-piece-21023/colour.webp", dimensions: { l: 638, w: 362, h: 740 }, flushing: "Siphonic flushing", trap: "S-trap 225 / 300 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: false, order: 6, page: 16 },
  { id: "sigma-one-piece-21025", name: "Sigma One PC", code: "21025", category: "one-piece", image: "/sanitaryware/sigma-one-piece-21025/product.webp", drawing: "/sanitaryware/sigma-one-piece-21025/drawing.webp", dimensions: { l: 690, w: 365, h: 745 }, flushing: "Washdown flushing", trap: "S-trap 225 mm", features: [], colours: WHITE_ONLY, featured: false, order: 7, page: 12 },
  { id: "dimond-one-piece-21030", name: "Dimond One PC", code: "21030", category: "one-piece", image: "/sanitaryware/dimond-one-piece-21030/product.webp", drawing: "/sanitaryware/dimond-one-piece-21030/drawing.webp", dimensions: { l: 660, w: 350, h: 770 }, flushing: "Washdown flushing", trap: "S-trap 225 mm", features: [], colours: WHITE_ONLY, featured: false, order: 8, page: 11 },
  { id: "aqua-one-piece-21020", name: "Aqua One PC", code: "21020", category: "one-piece", image: "/sanitaryware/aqua-one-piece-21020/product.webp", drawing: "/sanitaryware/aqua-one-piece-21020/drawing.webp", dimensions: { l: 640, w: 365, h: 750 }, flushing: "Siphonic flushing", trap: "S-trap 225 mm", features: ["Rimless","Integrated jet spray"], colours: WHITE_ONLY, featured: false, order: 9, page: 16 },
  { id: "stylo-one-piece-21032", name: "Stylo One PC", code: "21032", category: "one-piece", image: "/sanitaryware/stylo-one-piece-21032/product.webp", drawing: "/sanitaryware/stylo-one-piece-21032/drawing.webp", dimensions: { l: 715, w: 365, h: 725 }, flushing: "Washdown flushing", trap: "S-trap 225 mm", features: [], colours: WHITE_ONLY, featured: false, order: 10, page: 10 },
  { id: "corona-rimless-wall-hung-11011", name: "Corona Rimless Wall Hung", code: "11011", category: "wall-hung", image: "/sanitaryware/corona-rimless-wall-hung-11011/product.webp", drawing: "/sanitaryware/corona-rimless-wall-hung-11011/drawing.webp", colourImage: "/sanitaryware/corona-rimless-wall-hung-11011/colour.webp", dimensions: { l: 495, w: 360, h: 360 }, trap: "P-trap, rough-in 230 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: true, order: 1, page: 22 },
  { id: "rome-rimless-wall-hung-11020", name: "Rome Rimless Wall Hung", code: "11020", category: "wall-hung", image: "/sanitaryware/rome-rimless-wall-hung-11020/product.webp", drawing: "/sanitaryware/rome-rimless-wall-hung-11020/drawing.webp", colourImage: "/sanitaryware/rome-rimless-wall-hung-11020/colour.webp", dimensions: { l: 495, w: 350, h: 310 }, trap: "P-trap, rough-in 230 mm", features: ["Rimless"], colours: COLOUR_RANGE, featured: false, order: 2, page: 23 },
  { id: "retro-rimless-wall-hung-11016", name: "Retro Rimless Wall Hung", code: "11016", category: "wall-hung", image: "/sanitaryware/retro-rimless-wall-hung-11016/product.webp", drawing: "/sanitaryware/retro-rimless-wall-hung-11016/drawing.webp", dimensions: { l: 535, w: 360, h: 340 }, trap: "P-trap, rough-in 230 mm", features: ["Rimless","Integrated jet spray"], colours: WHITE_ONLY, featured: false, order: 3, page: 22 },
  { id: "senio-wall-hung-11005", name: "Senio Wall Hung", code: "11005", category: "wall-hung", image: "/sanitaryware/senio-wall-hung-11005/product.webp", drawing: "/sanitaryware/senio-wall-hung-11005/drawing.webp", dimensions: { l: 535, w: 360, h: 345 }, trap: "P-trap, rough-in 230 mm", features: ["Integrated jet spray"], colours: WHITE_ONLY, featured: false, order: 4, page: 23 },
  { id: "nexa-wall-hung-11003", name: "Nexa Wall Hung", code: "11003", category: "wall-hung", image: "/sanitaryware/nexa-wall-hung-11003/product.webp", drawing: "/sanitaryware/nexa-wall-hung-11003/drawing.webp", dimensions: { l: 550, w: 355, h: 360 }, trap: "P-trap, rough-in 230 mm", features: [], colours: WHITE_ONLY, featured: false, order: 5, page: 23 },
  { id: "delos-wall-hung-11004", name: "Delos Wall Hung", code: "11004", category: "wall-hung", image: "/sanitaryware/delos-wall-hung-11004/product.webp", drawing: "/sanitaryware/delos-wall-hung-11004/drawing.webp", dimensions: { l: 520, w: 365, h: 340 }, trap: "P-trap, rough-in 230 mm", features: [], colours: WHITE_ONLY, featured: false, order: 6, page: 24 },
  { id: "fusion-wall-hung-11006", name: "Fusion Wall Hung", code: "11006", category: "wall-hung", image: "/sanitaryware/fusion-wall-hung-11006/product.webp", drawing: "/sanitaryware/fusion-wall-hung-11006/drawing.webp", dimensions: { l: 520, w: 345, h: 420 }, trap: "P-trap, rough-in 230 mm", features: [], colours: WHITE_ONLY, featured: false, order: 7, page: 24 },
  { id: "mars-wall-hung-11010", name: "Mars Wall Hung", code: "11010", category: "wall-hung", image: "/sanitaryware/mars-wall-hung-11010/product.webp", drawing: "/sanitaryware/mars-wall-hung-11010/drawing.webp", dimensions: { l: 530, w: 340, h: 355 }, trap: "P-trap, rough-in 230 mm", features: [], colours: WHITE_ONLY, featured: false, order: 8, page: 25 },
  { id: "eva-wall-hung-11012", name: "Eva Wall Hung", code: "11012", category: "wall-hung", image: "/sanitaryware/eva-wall-hung-11012/product.webp", drawing: "/sanitaryware/eva-wall-hung-11012/drawing.webp", dimensions: { l: 500, w: 345, h: 370 }, trap: "P-trap, rough-in 230 mm", features: [], colours: WHITE_ONLY, featured: false, order: 9, page: 25 },
  { id: "cosimo-wall-hung-11002", name: "Cosimo Wall Hung", code: "11002", category: "wall-hung", image: "/sanitaryware/cosimo-wall-hung-11002/product.webp", drawing: "/sanitaryware/cosimo-wall-hung-11002/drawing.webp", dimensions: { l: 500, w: 360, h: 350 }, trap: "P-trap, rough-in 230 mm", features: ["Integrated jet spray"], colours: WHITE_ONLY, featured: false, order: 10, page: 25 },
  { id: "breo-table-top-31058", name: "Breo Table Top", code: "31058", category: "table-top", image: "/sanitaryware/breo-table-top-31058/product.webp", drawing: "/sanitaryware/breo-table-top-31058/drawing.webp", colourImage: "/sanitaryware/breo-table-top-31058/colour.webp", dimensions: { l: 580, w: 360, h: 130 }, features: [], colours: COLOUR_RANGE, featured: false, order: 1, page: 39 },
  { id: "bliss-table-top-31060", name: "Bliss Table Top", code: "31060", category: "table-top", image: "/sanitaryware/bliss-table-top-31060/product.webp", drawing: "/sanitaryware/bliss-table-top-31060/drawing.webp", colourImage: "/sanitaryware/bliss-table-top-31060/colour.webp", dimensions: { l: 610, w: 335, h: 120 }, features: [], colours: COLOUR_RANGE, featured: false, order: 2, page: 39 },
  { id: "imperial-table-top-31049", name: "Imperial Table Top", code: "31049", category: "table-top", image: "/sanitaryware/imperial-table-top-31049/product.webp", drawing: "/sanitaryware/imperial-table-top-31049/drawing.webp", colourImage: "/sanitaryware/imperial-table-top-31049/colour.webp", dimensions: { l: 450, w: 310, h: 130 }, features: [], colours: COLOUR_RANGE, featured: false, order: 3, page: 38 },
  { id: "allower-table-top-31025", name: "Allower Table Top", code: "31025", category: "table-top", image: "/sanitaryware/allower-table-top-31025/product.webp", drawing: "/sanitaryware/allower-table-top-31025/drawing.webp", colourImage: "/sanitaryware/allower-table-top-31025/colour.webp", dimensions: { l: 405, w: 405, h: 125 }, features: [], colours: COLOUR_RANGE, featured: false, order: 4, page: 40 },
  { id: "orniva-table-top-31057", name: "Orniva Table Top", code: "31057", category: "table-top", image: "/sanitaryware/orniva-table-top-31057/product.webp", drawing: "/sanitaryware/orniva-table-top-31057/drawing.webp", colourImage: "/sanitaryware/orniva-table-top-31057/colour.webp", dimensions: { l: 400, w: 400, h: 125 }, features: [], colours: COLOUR_RANGE, featured: true, order: 5, page: 40 },
  { id: "glam-table-top-31059", name: "Glam Table Top", code: "31059", category: "table-top", image: "/sanitaryware/glam-table-top-31059/product.webp", drawing: "/sanitaryware/glam-table-top-31059/drawing.webp", dimensions: { l: 480, w: 375, h: 130 }, features: [], featured: false, order: 6, page: 38 },
  { id: "wave-table-top-31061", name: "Wave Table Top", code: "31061", category: "table-top", image: "/sanitaryware/wave-table-top-31061/product.webp", drawing: "/sanitaryware/wave-table-top-31061/drawing.webp", dimensions: { l: 505, w: 360, h: 120 }, features: [], featured: false, order: 7, page: 38 },
  { id: "boru-table-top-31037", name: "Boru Table Top", code: "31037", category: "table-top", image: "/sanitaryware/boru-table-top-31037/product.webp", drawing: "/sanitaryware/boru-table-top-31037/drawing.webp", dimensions: { l: 400, w: 400, h: 125 }, features: [], featured: false, order: 8, page: 38 },
  { id: "ziba-table-top-31013", name: "Ziba Table Top", code: "31013", category: "table-top", image: "/sanitaryware/ziba-table-top-31013/product.webp", drawing: "/sanitaryware/ziba-table-top-31013/drawing.webp", dimensions: { l: 420, w: 345, h: 160 }, features: [], featured: false, order: 9, page: 42 },
  { id: "vintage-table-top-31012", name: "Vintage Table Top", code: "31012", category: "table-top", image: "/sanitaryware/vintage-table-top-31012/product.webp", drawing: "/sanitaryware/vintage-table-top-31012/drawing.webp", dimensions: { l: 465, w: 465, h: 120 }, features: [], featured: false, order: 10, page: 43 },
  { id: "livon-integrated-basin-25002", name: "Livon Basin", code: "25002", category: "integrated-basin", image: "/sanitaryware/livon-integrated-basin-25002/product.webp", drawing: "/sanitaryware/livon-integrated-basin-25002/drawing.webp", dimensions: { l: 500, w: 440, h: 390 }, features: [], featured: true, order: 1, page: 46 },
  { id: "lakme-integrated-basin-25004", name: "Lakme Basin", code: "25004", category: "integrated-basin", image: "/sanitaryware/lakme-integrated-basin-25004/product.webp", drawing: "/sanitaryware/lakme-integrated-basin-25004/drawing.webp", dimensions: { l: 480, w: 430, h: 345 }, features: [], featured: false, order: 2, page: 46 },
  { id: "mini-integrated-basin-25005", name: "Mini Basin", code: "25005", category: "integrated-basin", image: "/sanitaryware/mini-integrated-basin-25005/product.webp", drawing: "/sanitaryware/mini-integrated-basin-25005/drawing.webp", dimensions: { l: 335, w: 362, h: 255 }, features: [], featured: false, order: 3, page: 46 },
  { id: "alish-integrated-basin-25006", name: "Alish Basin", code: "25006", category: "integrated-basin", image: "/sanitaryware/alish-integrated-basin-25006/product.webp", drawing: "/sanitaryware/alish-integrated-basin-25006/drawing.webp", dimensions: { l: 385, w: 385, h: 800 }, features: [], featured: false, order: 4, page: 46 },
  { id: "lava-pedestal-basin-51001", name: "Lava Basin", code: "51001", category: "pedestal-basin", image: "/sanitaryware/lava-pedestal-basin-51001/product.webp", drawing: "/sanitaryware/lava-pedestal-basin-51001/drawing.webp", dimensions: { l: 580, w: 460, h: 840 }, features: [], featured: true, order: 1, page: 50 },
  { id: "raga-pedestal-basin-51029", name: "Raga Basin", code: "51029", category: "pedestal-basin", image: "/sanitaryware/raga-pedestal-basin-51029/product.webp", drawing: "/sanitaryware/raga-pedestal-basin-51029/drawing.webp", dimensions: { l: 570, w: 460, h: 825 }, features: [], featured: false, order: 2, page: 50 },
  { id: "libro-pedestal-basin-51027", name: "Libro Basin", code: "51027", category: "pedestal-basin", image: "/sanitaryware/libro-pedestal-basin-51027/product.webp", drawing: "/sanitaryware/libro-pedestal-basin-51027/drawing.webp", dimensions: { l: 535, w: 435, h: 865 }, features: [], featured: false, order: 3, page: 51 },
  { id: "cosimo-pedestal-basin-51002", name: "Cosimo Basin", code: "51002", category: "pedestal-basin", image: "/sanitaryware/cosimo-pedestal-basin-51002/product.webp", drawing: "/sanitaryware/cosimo-pedestal-basin-51002/drawing.webp", dimensions: { l: 580, w: 420, h: 850 }, features: [], featured: false, order: 4, page: 52 },
  { id: "fabia-pedestal-basin-51015", name: "Fabia Basin", code: "51015", category: "pedestal-basin", image: "/sanitaryware/fabia-pedestal-basin-51015/product.webp", drawing: "/sanitaryware/fabia-pedestal-basin-51015/drawing.webp", dimensions: { l: 635, w: 460, h: 875 }, features: [], featured: false, order: 5, page: 53 },
  { id: "toro-pedestal-basin-51007", name: "Toro Basin", code: "51007", category: "pedestal-basin", image: "/sanitaryware/toro-pedestal-basin-51007/product.webp", drawing: "/sanitaryware/toro-pedestal-basin-51007/drawing.webp", dimensions: { l: 625, w: 460, h: 860 }, features: [], featured: false, order: 6, page: 53 },
  { id: "lavis-pedestal-basin-51012", name: "Lavis Basin", code: "51012", category: "pedestal-basin", image: "/sanitaryware/lavis-pedestal-basin-51012/product.webp", drawing: "/sanitaryware/lavis-pedestal-basin-51012/drawing.webp", dimensions: { l: 540, w: 480, h: 850 }, features: [], featured: false, order: 7, page: 54 },
  { id: "cello-pedestal-basin-51014", name: "Cello Basin", code: "51014", category: "pedestal-basin", image: "/sanitaryware/cello-pedestal-basin-51014/product.webp", drawing: "/sanitaryware/cello-pedestal-basin-51014/drawing.webp", dimensions: { l: 545, w: 405, h: 850 }, features: [], featured: false, order: 8, page: 54 },
  { id: "classic-pedestal-basin-51010", name: "Classic Basin", code: "51010", category: "pedestal-basin", image: "/sanitaryware/classic-pedestal-basin-51010/product.webp", drawing: "/sanitaryware/classic-pedestal-basin-51010/drawing.webp", dimensions: { l: 560, w: 435, h: 840 }, features: [], featured: false, order: 9, page: 55 },
  { id: "retro-pedestal-basin-51008", name: "Retro Basin", code: "51008", category: "pedestal-basin", image: "/sanitaryware/retro-pedestal-basin-51008/product.webp", drawing: "/sanitaryware/retro-pedestal-basin-51008/drawing.webp", dimensions: { l: 545, w: 400, h: 840 }, features: [], featured: false, order: 10, page: 56 },
  { id: "alive-half-pedestal-basin-51023", name: "Alive Basin", code: "51023", category: "half-pedestal-basin", image: "/sanitaryware/alive-half-pedestal-basin-51023/product.webp", drawing: "/sanitaryware/alive-half-pedestal-basin-51023/drawing.webp", dimensions: { l: 515, w: 405, h: 505 }, features: [], featured: true, order: 1, page: 56 },
  { id: "crema-half-pedestal-basin-51013", name: "Crema Basin", code: "51013", category: "half-pedestal-basin", image: "/sanitaryware/crema-half-pedestal-basin-51013/product.webp", drawing: "/sanitaryware/crema-half-pedestal-basin-51013/drawing.webp", dimensions: { l: 510, w: 405, h: 480 }, features: [], featured: false, order: 2, page: 57 },
  { id: "libro-half-pedestal-basin-51027", name: "Libro Basin", code: "51027", category: "half-pedestal-basin", image: "/sanitaryware/libro-half-pedestal-basin-51027/product.webp", drawing: "/sanitaryware/libro-half-pedestal-basin-51027/drawing.webp", dimensions: { l: 530, w: 435, h: 505 }, features: [], featured: false, order: 3, page: 57 },
  { id: "scooty-half-pedestal-basin-51003", name: "Scooty Basin", code: "51003", category: "half-pedestal-basin", image: "/sanitaryware/scooty-half-pedestal-basin-51003/product.webp", drawing: "/sanitaryware/scooty-half-pedestal-basin-51003/drawing.webp", dimensions: { l: 500, w: 355, h: 545 }, features: [], featured: false, order: 4, page: 57 },
  { id: "bolt-plus-wall-mounted-basin-41023", name: "Bolt Plus Basin", code: "41023", category: "wall-mounted-basin", image: "/sanitaryware/bolt-plus-wall-mounted-basin-41023/product.webp", drawing: "/sanitaryware/bolt-plus-wall-mounted-basin-41023/drawing.webp", dimensions: { l: 420, w: 320, h: 120 }, features: [], featured: true, order: 1, page: 60 },
  { id: "vita-wall-mounted-basin-41017", name: "Vita Basin", code: "41017", category: "wall-mounted-basin", image: "/sanitaryware/vita-wall-mounted-basin-41017/product.webp", drawing: "/sanitaryware/vita-wall-mounted-basin-41017/drawing.webp", dimensions: { l: 405, w: 375, h: 130 }, features: [], featured: false, order: 2, page: 60 },
  { id: "linal-wall-mounted-basin-41004", name: "Linal Basin", code: "41004", category: "wall-mounted-basin", image: "/sanitaryware/linal-wall-mounted-basin-41004/product.webp", drawing: "/sanitaryware/linal-wall-mounted-basin-41004/drawing.webp", dimensions: { l: 410, w: 410, h: 120 }, features: [], featured: false, order: 3, page: 60 },
  { id: "orchid-wall-mounted-basin-41022", name: "Orchid Basin", code: "41022", category: "wall-mounted-basin", image: "/sanitaryware/orchid-wall-mounted-basin-41022/product.webp", drawing: "/sanitaryware/orchid-wall-mounted-basin-41022/drawing.webp", dimensions: { l: 395, w: 325, h: 145 }, features: [], featured: false, order: 4, page: 60 },
  { id: "neo-plus-wall-mounted-basin-41024", name: "Neo Plus Basin", code: "41024", category: "wall-mounted-basin", image: "/sanitaryware/neo-plus-wall-mounted-basin-41024/product.webp", drawing: "/sanitaryware/neo-plus-wall-mounted-basin-41024/drawing.webp", dimensions: { l: 360, w: 350, h: 135 }, features: [], featured: false, order: 5, page: 61 },
  { id: "elite-wall-mounted-basin-41014", name: "Elite Basin", code: "41014", category: "wall-mounted-basin", image: "/sanitaryware/elite-wall-mounted-basin-41014/product.webp", drawing: "/sanitaryware/elite-wall-mounted-basin-41014/drawing.webp", dimensions: { l: 460, w: 320, h: 190 }, features: [], featured: false, order: 6, page: 61 },
  { id: "marco-wall-mounted-basin-41002", name: "Marco Basin", code: "41002", category: "wall-mounted-basin", image: "/sanitaryware/marco-wall-mounted-basin-41002/product.webp", drawing: "/sanitaryware/marco-wall-mounted-basin-41002/drawing.webp", dimensions: { l: 455, w: 340, h: 190 }, features: [], featured: false, order: 7, page: 62 },
  { id: "kenzo-wall-mounted-basin-41007", name: "Kenzo Basin", code: "41007", category: "wall-mounted-basin", image: "/sanitaryware/kenzo-wall-mounted-basin-41007/product.webp", drawing: "/sanitaryware/kenzo-wall-mounted-basin-41007/drawing.webp", dimensions: { l: 415, w: 245, h: 120 }, features: [], featured: false, order: 8, page: 62 },
  { id: "eva-wall-mounted-basin-41021", name: "Eva Basin", code: "41021", category: "wall-mounted-basin", image: "/sanitaryware/eva-wall-mounted-basin-41021/product.webp", drawing: "/sanitaryware/eva-wall-mounted-basin-41021/drawing.webp", dimensions: { l: 345, w: 345, h: 140 }, features: [], featured: false, order: 9, page: 62 },
  { id: "jem-wall-mounted-basin-41001", name: "Jem Basin", code: "41001", category: "wall-mounted-basin", image: "/sanitaryware/jem-wall-mounted-basin-41001/product.webp", drawing: "/sanitaryware/jem-wall-mounted-basin-41001/drawing.webp", dimensions: { l: 365, w: 270, h: 130 }, features: [], featured: false, order: 10, page: 63 },
  { id: "kenna-counter-basin-35002", name: "Kenna Basin", code: "35002", category: "counter-basin", image: "/sanitaryware/kenna-counter-basin-35002/product.webp", drawing: "/sanitaryware/kenna-counter-basin-35002/drawing.webp", dimensions: { l: 615, w: 410, h: 185 }, features: [], featured: false, order: 1, page: 58 },
  { id: "rambo-counter-basin-35001", name: "Rambo Basin", code: "35001", category: "counter-basin", image: "/sanitaryware/rambo-counter-basin-35001/product.webp", drawing: "/sanitaryware/rambo-counter-basin-35001/drawing.webp", dimensions: { l: 565, w: 415, h: 200 }, features: [], featured: true, order: 2, page: 58 },
  { id: "marwel-counter-basin-35003", name: "Marwel Basin", code: "35003", category: "counter-basin", image: "/sanitaryware/marwel-counter-basin-35003/product.webp", drawing: "/sanitaryware/marwel-counter-basin-35003/drawing.webp", dimensions: { l: 620, w: 465, h: 180 }, features: [], featured: false, order: 3, page: 58 },
  { id: "lab-sink-counter-basin-35004", name: "Lab Sink", code: "35004", category: "counter-basin", image: "/sanitaryware/lab-sink-counter-basin-35004/product.webp", drawing: "/sanitaryware/lab-sink-counter-basin-35004/drawing.webp", dimensions: { l: 500, w: 365, h: 180 }, features: [], featured: false, order: 4, page: 58 },
  { id: "lecto-urinal-65004", name: "Lecto Urinal", code: "65004", category: "urinal", image: "/sanitaryware/lecto-urinal-65004/product.webp", drawing: "/sanitaryware/lecto-urinal-65004/drawing.webp", dimensions: { l: 250, w: 230, h: 500 }, features: [], featured: false, order: 1, page: 33 },
  { id: "small-urinal-65001", name: "Small Urinal", code: "65001", category: "urinal", image: "/sanitaryware/small-urinal-65001/product.webp", drawing: "/sanitaryware/small-urinal-65001/drawing.webp", dimensions: { l: 300, w: 280, h: 380 }, features: [], featured: false, order: 2, page: 33 },
  { id: "large-urinal-65002", name: "Large Urinal", code: "65002", category: "urinal", image: "/sanitaryware/large-urinal-65002/product.webp", drawing: "/sanitaryware/large-urinal-65002/drawing.webp", dimensions: { l: 375, w: 325, h: 600 }, features: [], featured: false, order: 3, page: 33 },
  { id: "classic-orissa-pan-ewc-61005", name: "Classic EWC", code: "61005", category: "orissa-pan-ewc", image: "/sanitaryware/classic-orissa-pan-ewc-61005/product.webp", drawing: "/sanitaryware/classic-orissa-pan-ewc-61005/drawing.webp", dimensions: { l: 545, w: 375, h: 400 }, features: [], featured: false, order: 1, page: 30 },
  { id: "consile-orissa-pan-ewc-61006", name: "Consile EWC", code: "61006", category: "orissa-pan-ewc", image: "/sanitaryware/consile-orissa-pan-ewc-61006/product.webp", drawing: "/sanitaryware/consile-orissa-pan-ewc-61006/drawing.webp", dimensions: { l: 550, w: 350, h: 400 }, features: [], featured: false, order: 2, page: 30 },
  { id: "anglo-orissa-pan-ewc-61008", name: "Anglo EWC", code: "61008", category: "orissa-pan-ewc", image: "/sanitaryware/anglo-orissa-pan-ewc-61008/product.webp", features: [], featured: false, order: 3, page: 30 },
  { id: "vector-orissa-pan-ewc-61009", name: "Vector EWC", code: "61009", category: "orissa-pan-ewc", image: "/sanitaryware/vector-orissa-pan-ewc-61009/product.webp", dimensions: { l: 507, w: 347, h: 402 }, features: [], featured: false, order: 4, page: 30 },
  { id: "orissa-pan-21in-orissa-pan-ewc-61002", name: "Orissa Pan 21\"", code: "61002", category: "orissa-pan-ewc", image: "/sanitaryware/orissa-pan-21in-orissa-pan-ewc-61002/product.webp", drawing: "/sanitaryware/orissa-pan-21in-orissa-pan-ewc-61002/drawing.webp", dimensions: { l: 510, w: 420, h: 270 }, features: [], featured: false, order: 5, page: 31 },
  { id: "orissa-pan-23in-orissa-pan-ewc-61003", name: "Orissa Pan 23\"", code: "61003", category: "orissa-pan-ewc", image: "/sanitaryware/orissa-pan-23in-orissa-pan-ewc-61003/product.webp", drawing: "/sanitaryware/orissa-pan-23in-orissa-pan-ewc-61003/drawing.webp", dimensions: { l: 590, w: 445, h: 270 }, features: [], featured: false, order: 6, page: 31 },
  { id: "city-orissa-pan-ewc-61001", name: "City Pan", code: "61001", category: "orissa-pan-ewc", image: "/sanitaryware/city-orissa-pan-ewc-61001/product.webp", drawing: "/sanitaryware/city-orissa-pan-ewc-61001/drawing.webp", dimensions: { l: 510, w: 420, h: 180 }, features: [], featured: false, order: 7, page: 31 },
  { id: "acua-orissa-pan-ewc-61004", name: "Acua Pan", code: "61004", category: "orissa-pan-ewc", image: "/sanitaryware/acua-orissa-pan-ewc-61004/product.webp", drawing: "/sanitaryware/acua-orissa-pan-ewc-61004/drawing.webp", dimensions: { l: 535, w: 420, h: 270 }, features: [], featured: false, order: 8, page: 31 },
  /* PRODUCTS:END */
];

export const MAX_PER_CATEGORY = 10;

export const SANITARYWARE: SanitaryProduct[] = SANITARY_CATEGORY_ORDER.flatMap(c =>
  LIST.filter(p => p.category === c)
    .sort((a, b) => a.order - b.order)
    .slice(0, MAX_PER_CATEGORY),
);

export const sanitaryById = (id: string) => SANITARYWARE.find(p => p.id === id);
export const sanitaryIn = (c: SanitaryCategoryId) => SANITARYWARE.filter(p => p.category === c);
export const isSanitaryCategory = (v: string | null): v is SanitaryCategoryId => !!v && v in SANITARY_CATEGORIES;

export const formatDims = (d: SanitaryProduct["dimensions"]) => (d ? `L${d.l} × W${d.w} × H${d.h} mm` : undefined);

/** Finish summary from the documented colours */
export const finishOf = (p: SanitaryProduct) =>
  !p.colours ? undefined : p.colours.some(c => c.finish === "Matt") ? "Glossy & Matt" : "Glossy";

/** Factual description assembled only from the catalogue's own fields */
export function describe(p: SanitaryProduct) {
  const c = SANITARY_CATEGORIES[p.category];
  let s = `The ${p.name} (${p.code}) is ${/^(?!one)[aeiou]/i.test(c.item) ? "an" : "a"} ${c.item} from our sanitaryware range${p.flushing ? `, with ${p.flushing.toLowerCase()}` : ""}.`;
  if (p.dimensions) s += ` It measures ${formatDims(p.dimensions)}.`;
  if (p.features.includes("Rimless") && !/rimless/i.test(`${p.name} ${p.flushing ?? ""}`)) s += " Rimless design.";
  if (p.features.includes("Integrated jet spray")) s += " It has an integrated jet spray.";
  if (p.colours && p.colours.length > 1) s += ` Offered in Snow White plus ${p.colours.length - 1} glossy and matt colours.`;
  return s;
}

export const SANITARY_LIFESTYLE = {
  hero: "/sanitaryware/_lifestyle/pedestal-room.webp",
  blue: "/sanitaryware/_lifestyle/blue-bathroom.webp",
  wallHung: "/sanitaryware/_lifestyle/wall-hung-room.webp",
  teal: "/sanitaryware/_lifestyle/teal-bathroom.webp",
};
