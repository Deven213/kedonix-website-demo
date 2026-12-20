// Site content. Later this moves to the CMS (Sanity/Strapi); components only read these shapes.
import { GLOSSY_SERIES, INKY_GLOSSY, LARGE_FORMAT, MATT_DECORE, MATT_SERIES, POLISHED, THREE_D, WOODEN_SERIES, type CatalogueEntry } from "./catalogue";
import { SERIES_300_IDS, SERIES_300_META, APPLICATIONS_300, type Series300Id } from "./series300";
import { COTTO_300, MOROCCAN_300, SWIMMING_POOL_300, INTERSTONE_300, SUBWAY_300, ATHANGUDI_300, COOL_ROOF_300, ROCK_300, JEWEL_300, REGALIA_300, DIGITAL_RUSTIC_300, PRIME_TERRAZZO_300, INLAY_300, PLAIN_ANTISKID_300, type Entry300 } from "./catalogue300";

export type Category = "tiles" | "slabs" | "bath";

// Colour families measured from the catalogue tiles; drives the colour filter and swatches.
export type ColourFamily = "white" | "beige" | "bronze" | "brown" | "mauve" | "sage" | "teal" | "blue" | "grey" | "charcoal";

// swatch = flat tone for dots; rep = the product whose plain face shows the family's tone most truly
export const COLOUR_FAMILIES: Record<ColourFamily, { label: string; short: string; swatch: string; rep: string }> = {
  white: { label: "White & Ivory", short: "White", swatch: "#f1efeb", rep: "jurk-natural-glossy" },
  beige: { label: "Beige & Cream", short: "Beige", swatch: "#dcc6ab", rep: "rossil-marfila-glossy" },
  bronze: { label: "Honey & Ochre", short: "Ochre", swatch: "#c79a55", rep: "aden-decore" },
  brown: { label: "Terracotta & Brown", short: "Terracotta", swatch: "#8f644d", rep: "lithos-decore" },
  mauve: { label: "Rose & Mauve", short: "Rose", swatch: "#977b79", rep: "starlet-decore" },
  sage: { label: "Sage & Olive", short: "Sage", swatch: "#a2a88c", rep: "authentic-decore" },
  teal: { label: "Aqua & Teal", short: "Aqua", swatch: "#86aeb3", rep: "adari-glossy" },
  blue: { label: "Blue & Navy", short: "Navy", swatch: "#566a8a", rep: "amora-decore" },
  grey: { label: "Grey", short: "Grey", swatch: "#a3a3a4", rep: "aster-grey" },
  charcoal: { label: "Charcoal", short: "Charcoal", swatch: "#414246", rep: "prisma-decore" },
};

export type CollectionId =
  | "matt"
  | "matt-decore"
  | "inky-glossy"
  | "glossy-series"
  | "wooden-series"
  | "3d-collection"
  | "polished-60x60"
  | "large-format"
  | Series300Id;

/** Display order used everywhere collections are listed */
export const COLLECTION_ORDER: CollectionId[] = [
  "inky-glossy",
  "glossy-series",
  "matt",
  "matt-decore",
  "wooden-series",
  "3d-collection",
  "polished-60x60",
  "large-format",
  ...SERIES_300_IDS,
];

/**
 * Parent groups shown in the Collection Explorer. A group only organises how collections are chosen —
 * its member collections keep their own products, counts and pages and are never merged.
 */
export type GroupId = "glossy" | "matt" | "floor-300";
export const COLLECTION_GROUPS: Record<GroupId, { name: string; members: CollectionId[]; text: string }> = {
  glossy: {
    name: "Glossy",
    members: ["inky-glossy", "glossy-series"],
    text: "Two glossy 600×1200 mm ranges — choose a series to explore its designs.",
  },
  matt: {
    name: "Matt",
    members: ["matt", "matt-decore"],
    text: "Two matt 600×1200 mm ranges — choose a series to explore its designs.",
  },
  "floor-300": {
    name: "300×300 Ceramic Floor Tiles",
    members: [...SERIES_300_IDS],
    text: "Fourteen 300 × 300 mm ceramic ranges, from terracotta and Moroccan decor to pool mosaics and plain colours — choose a series to explore its designs.",
  },
};
export const groupOf = (id: CollectionId): GroupId | undefined =>
  (Object.keys(COLLECTION_GROUPS) as GroupId[]).find(g => COLLECTION_GROUPS[g].members.includes(id));

export type Collection = {
  name: string;
  size: string;
  finish: string;
  thickness?: string;
  faces: string;
  /** how the catalogue describes face variations ("stated": a plain count, "unstated": no face count given) */
  facesKind: "random" | "plain" | "stated" | "unstated";
  accent: "bronze" | "mineral" | "wood" | "stone" | "polish" | "slab" | "gloss" | "matte";
  /** packing, where the catalogue states it */
  packing?: string;
  cover: string;
  text: string;
  detail: string;
};

// Each collection carries an accent derived from its own catalogue:
// Matt Decore → bronze (its dominant ochre/earth family), Inky → mineral teal (its dominant aqua family),
// Wooden Series → warm wood.
export const COLLECTIONS: Record<CollectionId, Collection> = {
  // From "60x120cm matt 1.pdf": pages 2–3 ("Matt Inspirations", "Matt Collections · 600X1200MM · MATT"),
  // page 4 (features), page 5 (application areas) and the spec pages ("SIZE : 600X1200MM | SURFACES : MATT | FACES : 0n")
  matt: {
    name: "Matt",
    size: "600×1200 mm",
    finish: "Matt",
    faces: "3–4 faces per design",
    facesKind: "stated",
    accent: "matte",
    cover: "apolo-mud-matt",
    text: "A non-reflective 600 × 1200 mm surface in stone and concrete looks, from soft neutrals to deeper earth tones.",
    detail: "Each design comes in 3 or 4 faces, so a large floor doesn't repeat the same tile, and every one is shown laid in a real room.",
  },
  "matt-decore": {
    name: "Matt Decore",
    size: "600×1200 mm",
    finish: "Matt",
    faces: "1–8 plain faces per design",
    facesKind: "plain",
    accent: "bronze",
    cover: "alicante-almond-decore",
    text: "Matt 600 × 1200 mm tiles that pair patterned decor panels with plain faces from the same design.",
    detail: "Use the decor for a feature wall and the plain faces around it. The matt surface hides smudges and fingerprints, so it needs cleaning less often.",
  },
  "inky-glossy": {
    name: "Inky Glossy",
    size: "600×1200 mm",
    finish: "Glossy",
    thickness: "9 mm",
    faces: "4 random faces per design",
    facesKind: "random",
    accent: "mineral",
    cover: "adari-glossy",
    text: "Glossy 600 × 1200 mm, 9 mm tiles with marble and onyx veining printed in fine detail.",
    detail: "Four random faces per design keep the veining from repeating. Used in homes, offices, restaurants and shops.",
  },
  // From "60x120cm glossy 3.pdf": cover ("600X1200MM Glossy Series"), page 3 ("Sublime range of delightful
  // decor") and the design spec pages ("Size: 600x1200mm · Finish: Glossy · RANDOM: 3 or 4")
  "glossy-series": {
    name: "Glossy Series",
    size: "600×1200 mm",
    finish: "Glossy",
    faces: "3–4 random faces per design",
    facesKind: "random",
    accent: "gloss",
    cover: "oxted-pearl-glossy-series",
    text: "Glossy 600 × 1200 mm tiles in ivory, beige and grey stone looks, with a few deeper browns, blues and charcoals.",
    detail: "Each design is supplied in 3 or 4 random faces and shown installed in a real room.",
  },
  // From "60x120cm wooden.pdf", pages 2–3 and the per-design spec pages
  "wooden-series": {
    name: "Wooden Series",
    size: "600×1200 mm",
    finish: "Wood Matt",
    thickness: "8.5 mm",
    faces: "1–4 random faces per design",
    facesKind: "random",
    accent: "wood",
    cover: "fame-beige-wood",
    text: "Wood-look tiles, 600 × 1200 mm and 8.5 mm thick — the grain of timber with fewer joints than narrow planks.",
    detail: "From pale beige to coal and wenge tones, each design with 1 to 4 random faces.",
  },
  // From "60C60CM 3D.pdf": cover ("3D Collection"), page 3 ("Our Product"), the design pages, page 84 (packing)
  "3d-collection": {
    name: "3D Collection",
    size: "600×600 mm",
    finish: "Glossy",
    faces: "One design per tile",
    facesKind: "unstated",
    accent: "stone",
    cover: "3d-43",
    packing: "4 tiles · 1.44 m² per box",
    text: "Sculpted 3D-effect designs on a glossy 600 × 600 mm tile, for residential and commercial interiors.",
    detail: "Spheres, waves, metallics, florals and geometric patterns. Packed 4 tiles (1.44 m²) to a box.",
  },
  // From "60X60CM POLISHED.pdf": pages 2–3 and the design spec blocks ("GLOSSY | 600x600mm | N Random")
  "polished-60x60": {
    name: "60×60 CM Polished",
    size: "600×600 mm",
    finish: "Glossy / Polished",
    faces: "3–10 random faces per design",
    facesKind: "random",
    accent: "polish",
    cover: "onyxi-azul-polished",
    text: "Polished 600 × 600 mm tiles with a reflective gloss that brightens a room.",
    detail: "Marble, onyx and stone looks, with fewer grout lines than smaller tiles and a surface that is easy to clean.",
  },
  // From "120x120CM & 1200X100CM High Glossy.pdf": the design pages (name + finish), page 5 ("next generation
  // marble slab") and page 47 (packing: 1200×1200 and 1000×1000 mm, both 9 mm, 2 pcs/box)
  "large-format": {
    name: "Large Format Tiles",
    size: "1200×1200 / 1000×1000 mm",
    finish: "SP Colour · High Gloss · Rustic",
    thickness: "9 mm",
    faces: "Random faces",
    facesKind: "unstated",
    accent: "slab",
    cover: "aquamarina-lf",
    text: "Marble-slab looks in 1200 × 1200 and 1000 × 1000 mm, 9 mm thick.",
    detail: "SP Colour, High Gloss and Rustic finishes — from deep teal stone and aqua onyx to warm beige marble and concrete looks.",
  },
  ...SERIES_300_META,
};

// Large Format Tiles, page 47 (packing detail): both sizes are 9 mm, 2 pieces per box
const LF_PACKING: Record<string, string> = {
  "1200×1200 mm": "2 tiles · 2.88 m² per box · approx. 60 kg",
  "1000×1000 mm": "2 tiles · 2 m² per box · approx. 40 kg",
};
const LF_PACKING_UNCONFIRMED = "2 tiles per box · 2.88 m² (1200×1200) or 2 m² (1000×1000)";
const LF_SIZE_NOTE =
  "The catalogue offers 1200×1200 and 1000×1000 mm but doesn't print this design's size — please confirm the size with your enquiry.";

// 60×60 CM Polished catalogue: page 2 ("Ideal for flooring in living rooms and kitchens, they also enhance
// bathrooms and showers. Their size reduces grout lines…") and page 3 ("…reflective finish, brightening rooms
// and enhancing colors. Easy to clean…"). The catalogue gives no thickness, packing or technical data.
export const POLISHED_APPLICATIONS = ["Living rooms", "Kitchens", "Bathrooms & showers"];
export const POLISHED_FEATURES = [
  "Reflective glossy finish that brightens rooms and enhances colours",
  "Easy to clean",
  "Fewer grout lines for a cleaner look",
];

// 3D Collection catalogue: page 3 ("…any architectural project, be it residential or commercial") and the
// page-84 technical sheet (mean values, ISO 13006 / EN 14411 Group BIa).
export const THREE_D_APPLICATIONS = ["Residential spaces", "Commercial spaces"];
export const THREE_D_FEATURES = [
  "Group BIa (ISO 13006 / EN 14411)",
  "Water absorption ≤ 0.080% (mean value)",
  "Breaking strength min. 1500 N (mean value)",
  "Frost proof",
  "Does not yield lead or cadmium",
];

// Wooden Series catalogue, page 5: "Perfect for various applications, from luxurious living rooms to
// sophisticated commercial spaces." (the wood catalogue has no feature list or application grid)
export const WOOD_APPLICATIONS = ["Living rooms", "Commercial spaces"];
// Wooden Series catalogue, pages 2–3 (the only qualities that catalogue states)
export const WOOD_FEATURES = [
  "Large 600×1200 mm format with fewer joints",
  "Authentic wood look and feel",
  "Brings the warmth of wood to any room",
];

export type ProductImages = {
  /** primary image: an installation photo — or, when `installed` is false, the tile itself */
  room: string;
  decor?: string;
  faces: string;
  face: string;
  /** false when the catalogue has no installation photo for this design */
  installed?: boolean;
  /** the catalogue's page photo, shared by the designs on that page, when it does not show this design alone */
  scene?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  collectionId: CollectionId;
  collection: string;
  size: string;
  finish: string;
  /** "Ceramic" for the 300×300 ranges; unset means porcelain (the site's other collections) */
  material?: "Ceramic";
  thickness?: string;
  faces: number;
  family: ColourFamily;
  hex: string; // representative tile colour
  /** design style read from the tile (e.g. Marble, Onyx), where recorded */
  style?: string;
  /** per-product packing, when it depends on the product (e.g. its size) */
  packing?: string;
  /** shown under the specs when the catalogue leaves something to confirm (e.g. which size) */
  sizeNote?: string;
  images: ProductImages;
  application: string[];
  /** feature list from the product's own catalogue; empty when that catalogue has none */
  features: string[];
  /** what the catalogue installation photo shows (observed), e.g. { space: "Kitchen", surface: "wall" } */
  shown?: { space: string; surface: "floor" | "wall" };
  description: string;
  interest?: Interest; // pre-selects the enquiry form; defaults from category
};

// Existing dealership / partnership enquiry: the enquiry form with "Dealership" pre-selected
export const PARTNER_HREF = "/?type=Dealership#enquiry";
export const QUOTE_HREF = "/#enquiry";

export const CONTACT = {
  phone: "+91 63595 62121",
  whatsapp: "916359562121",
  email: "info@kedonix.in",
  address: "Timbadi Patiya, Morbi, Gujarat – 363641, India",
};

/** Official KEDONIX social profiles, in display order (website footer and enquiry emails) */
export const SOCIAL_LINKS = [
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/company/kedonix/" },
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/kedonix.official/" },
  { id: "pinterest", name: "Pinterest", href: "https://in.pinterest.com/kedonixmedia/" },
  { id: "x", name: "X (Twitter)", href: "https://x.com/kedonixindia" },
  { id: "threads", name: "Threads", href: "https://www.threads.com/@kedonix.official" },
  { id: "facebook", name: "Facebook", href: "https://www.facebook.com/profile.php?id=61596589313931" },
  { id: "youtube", name: "YouTube", href: "https://www.youtube.com/@Kedonixindia" },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]["id"];

export const CATEGORY_LABELS: Record<Category, string> = {
  tiles: "Ceramic Tiles",
  slabs: "Large Slabs",
  bath: "Bathware",
};

// From the catalogue, page 4 ("Application area")
export const APPLICATIONS = ["Reception", "Kitchen", "Salon & Spa", "Offices", "Living Room", "Restaurants & Hotels", "Bathroom", "Showroom"];

// The eight application areas printed in the Inky Glossy, Matt and Matt Decore catalogues. They describe
// spaces rather than filter products (every design in those catalogues lists all eight). `room` is a real
// catalogue installation that shows that kind of space; the copy only uses properties from the catalogues'
// own feature list (FEATURES) or what the photo itself shows.
export const APPLICATION_DETAILS: Record<string, { room: string; title: string; text: string }> = {
  "Living Room": {
    room: "moris-lust-glossy",
    title: "Living rooms with fewer joints",
    text: "A 600 × 1200 mm tile covers twice the area of a 600 × 600, so open-plan floors read as one surface. Onyx and marble looks can run from the floor up a feature wall.",
  },
  Bathroom: {
    room: "adari-glossy",
    title: "Bathrooms that are easy to keep clean",
    text: "Water-resistant, hygienic surfaces for walls, floors and wet zones. Gloss reflects light around a small room; matt keeps water marks and fingerprints less visible.",
  },
  Kitchen: {
    room: "river-blue-glossy-series", // open-plan kitchen and dining with a counter
    title: "Kitchens and open-plan dining",
    text: "Stain resistance and easy cleaning count most around worktops, splashbacks and the floor between kitchen and table.",
  },
  "Restaurants & Hotels": {
    room: "candy-ocean-matt",
    title: "Hotels, lounges and restaurants",
    text: "Spaces that are cleaned every day and walked on all day. Matt concrete and stone looks hold up in lounges and dining rooms alike.",
  },
  Reception: {
    room: "aden-decore",
    title: "Receptions that make the first impression",
    text: "A decor panel behind the desk gives a lobby its character, while plain faces from the same design keep the rest of the floor calm.",
  },
  Offices: {
    room: "hustle-yellow-glossy",
    title: "Offices and meeting rooms",
    text: "Resistance to deep abrasion keeps corridors, work areas and meeting rooms looking right under constant foot traffic.",
  },
  "Salon & Spa": {
    room: "ethnic-decore",
    title: "Salons and spas",
    text: "Water-resistant and hygienic, for treatment rooms, basins and wet areas — here a teal decor wall over a plain floor.",
  },
  Showroom: {
    room: "authentic-laster-decore",
    title: "Showrooms and retail",
    text: "A steady background that lets the merchandise lead. Decor panels can mark a feature wall or a fitting area.",
  },
};
/** Collections whose own catalogues list all eight application areas */
export const APPLICATION_COLLECTIONS: CollectionId[] = ["inky-glossy", "matt", "matt-decore"];

// From both catalogues, page 3 (identical "features" lists)
export const FEATURES = [
  "Eco-friendly",
  "Resistance to acids and bases",
  "Water resistant",
  "Resistance to deep abrasion",
  "Easy to install",
  "Resists harsh weather conditions",
  "Stain resistance",
  "Hygienic",
  "Resistance to thermal shocks",
  "Easy cleaning",
];

const toProduct = (e: CatalogueEntry, collectionId: CollectionId): Product => {
  const c = COLLECTIONS[collectionId];
  const tone = COLOUR_FAMILIES[e.family].label.toLowerCase();
  const wood = collectionId === "wooden-series";
  const threeD = collectionId === "3d-collection";
  const polished = collectionId === "polished-60x60";
  const largeFormat = collectionId === "large-format";
  const glossySeries = collectionId === "glossy-series";
  const base = `/catalogue/${e.slug}`;
  return {
    slug: e.slug,
    name: e.name,
    category: "tiles",
    collectionId,
    collection: c.name,
    size: e.size ?? c.size,
    finish: e.finish ?? c.finish,
    thickness: c.thickness,
    faces: e.faces,
    family: e.family,
    hex: e.hex,
    style: e.style,
    ...(largeFormat
      ? { packing: e.size ? LF_PACKING[e.size] : LF_PACKING_UNCONFIRMED, sizeNote: e.size ? undefined : LF_SIZE_NOTE }
      : {}),
    images:
      threeD || (polished && !e.interior)
      ? // no interior photo in the catalogue: the tile itself is the primary image (never labelled "installed")
        { room: `${base}/face.webp`, faces: `${base}/faces.webp`, face: `${base}/face.webp`, installed: false }
      : {
          room: `${base}/room.webp`,
          decor: collectionId === "matt-decore" ? `${base}/decor.webp` : undefined,
          faces: `${base}/faces.webp`,
          face: `${base}/face.webp`,
        },
    // Large Format Tiles: that catalogue states no applications or features, so none are listed
    application: wood ? WOOD_APPLICATIONS : threeD ? THREE_D_APPLICATIONS : polished ? POLISHED_APPLICATIONS : largeFormat ? [] : APPLICATIONS,
    features: wood ? WOOD_FEATURES : threeD ? THREE_D_FEATURES : polished ? POLISHED_FEATURES : largeFormat || glossySeries ? [] : FEATURES,
    shown: e.shown,
    description:
      collectionId === "matt-decore"
        ? `A decorative 600×1200 mm ceramic tile from the Matt Decore collection in ${tone} tones, with ${e.faces} plain face variation${e.faces === 1 ? "" : "s"} to pair across walls and floors.`
        : wood
          ? `A 600×1200 mm, 8.5 mm wood-look tile from the Wooden Series in ${tone} tones, with a Wood Matt finish and ${e.faces} random face${e.faces === 1 ? "" : "s"}, capturing the warmth and character of natural wood in a large format.`
          : threeD
            ? `${e.look ?? "A sculpted 3D-effect design"}. A glossy 600×600 mm 3D-effect tile from the 3D Collection in ${tone} tones — durable surfaces for residential and commercial projects.`
            : polished
              ? `${e.look}. A polished, glossy 600×600 mm ${e.style?.toLowerCase() ?? "stone"}-look tile from the 60×60 CM Polished collection, supplied in ${e.faces} random faces.`
              : glossySeries
                ? `A glossy 600×1200 mm tile from the Glossy Series in ${tone} tones, supplied in ${e.faces} random faces.`
                : collectionId === "matt"
                ? `A matt 600×1200 mm tile from the Matt collection in ${tone} tones, supplied in ${e.faces} faces.`
                : largeFormat
                ? `${e.look}. A ${e.finish} ${e.style?.toLowerCase() ?? "stone"}-look large-format tile, 9 mm thick${e.size ? `, in ${e.size}` : ""}, from the Large Format Tiles collection.`
                : `A glossy 600×1200 mm, 9 mm ceramic tile from the Inky collection in ${tone} tones, supplied in 4 random faces for a natural, non-repeating stone look.`,
  };
};

const toProduct300 = (e: Entry300, collectionId: Series300Id): Product => {
  const c = COLLECTIONS[collectionId];
  const tone = COLOUR_FAMILIES[e.family].label.toLowerCase();
  const base = `/catalogue/300x300/${e.slug}`;
  const own = !!e.scene && !!e.inScene; // the catalogue photo shows this design alone
  const effect = e.finish && e.finish !== c.finish ? `, with the ${e.finish.toLowerCase()} printed in the catalogue` : "";
  return {
    slug: e.slug,
    name: e.name,
    category: "tiles",
    collectionId,
    collection: c.name,
    size: c.size,
    finish: e.finish ?? c.finish,
    material: "Ceramic",
    thickness: c.thickness,
    packing: c.packing,
    faces: e.faces,
    family: e.family,
    hex: e.hex,
    sizeNote: e.note,
    images: own
      ? { room: e.scene!, faces: `${base}/faces.webp`, face: `${base}/face.webp` }
      : { room: `${base}/face.webp`, faces: `${base}/faces.webp`, face: `${base}/face.webp`, installed: false, ...(e.scene ? { scene: e.scene } : {}) },
    application: APPLICATIONS_300[collectionId] ?? [],
    features: [],
    description: `A 300×300 mm ceramic tile from the ${c.name} in ${tone} tones${effect}${e.faces > 1 ? `, in ${e.faces} faces` : ""}.`,
  };
};

// Curated lead designs: one strong design per main colour family, alternating finishes
export const FEATURED = [
  "adari-glossy",
  "aden-decore",
  "jurk-natural-glossy",
  "moris-lust-glossy",
  "juan-navy-decore",
  "rossil-marfila-glossy",
  "victorian-sea-glossy",
  "masif-beige-decore",
  "negro-bronz-glossy",
];

const ALL = [
  ...INKY_GLOSSY.map(e => toProduct(e, "inky-glossy")),
  ...MATT_DECORE.map(e => toProduct(e, "matt-decore")),
  ...WOODEN_SERIES.map(e => toProduct(e, "wooden-series")),
  ...THREE_D.map(e => toProduct(e, "3d-collection")),
  ...POLISHED.map(e => toProduct(e, "polished-60x60")),
  ...LARGE_FORMAT.map(e => toProduct(e, "large-format")),
  ...GLOSSY_SERIES.map(e => toProduct(e, "glossy-series")),
  ...MATT_SERIES.map(e => toProduct(e, "matt")),
  ...COTTO_300.map(e => toProduct300(e, "cotto-300")),
  ...MOROCCAN_300.map(e => toProduct300(e, "moroccan-300")),
  ...SWIMMING_POOL_300.map(e => toProduct300(e, "swimming-pool-300")),
  ...INTERSTONE_300.map(e => toProduct300(e, "interstone-300")),
  ...SUBWAY_300.map(e => toProduct300(e, "subway-300")),
  ...ATHANGUDI_300.map(e => toProduct300(e, "athangudi-300")),
  ...COOL_ROOF_300.map(e => toProduct300(e, "cool-roof-300")),
  ...ROCK_300.map(e => toProduct300(e, "rock-300")),
  ...JEWEL_300.map(e => toProduct300(e, "jewel-300")),
  ...REGALIA_300.map(e => toProduct300(e, "regalia-300")),
  ...DIGITAL_RUSTIC_300.map(e => toProduct300(e, "digital-rustic-300")),
  ...PRIME_TERRAZZO_300.map(e => toProduct300(e, "prime-terrazzo-300")),
  ...INLAY_300.map(e => toProduct300(e, "inlay-300")),
  ...PLAIN_ANTISKID_300.map(e => toProduct300(e, "plain-antiskid-300")),
];
export const PRODUCTS: Product[] = [
  ...FEATURED.map(s => ALL.find(p => p.slug === s)!),
  ...ALL.filter(p => !FEATURED.includes(p.slug)),
];

// Matt Decore feature walls paired with Inky glossy floors. Chosen from the measured colours:
// each pair shares a hue family (or a vein colour) and contrasts in lightness, so wall and floor read together.
export const PAIRINGS = [
  { title: "Ochre & Marfil", wall: "aden-decore", floor: "rossil-marfila-glossy", note: "Warm ochre decor over a cream marble whose gold veins share its hue." },
  { title: "Aqua Calm", wall: "ethnic-decore", floor: "adari-glossy", note: "Teal patchwork decor and aqua onyx from the same hue family, lifted by bronze veining." },
  { title: "Navy & Carrara", wall: "amora-decore", floor: "eistolli-neum-glossy", note: "Deep navy geometric decor grounded by white marble with warm brown veins." },
  { title: "Sage Garden", wall: "authentic-laster-decore", floor: "limstone-green-glossy", note: "Olive leaf decor over white marble with green veining — calm and botanical." },
];

export type Pairing = {
  slug: string;
  title: string;
  note: string;
  family: ColourFamily; // from the wall tile's measured colour family — drives the studio filter
  wall: Product;
  floor: Product;
};

// Resolved pairings with their real product records (no invented data)
export const PAIRING_STUDIO: Pairing[] = PAIRINGS.map(p => {
  const wall = PRODUCTS.find(x => x.slug === p.wall)!;
  const floor = PRODUCTS.find(x => x.slug === p.floor)!;
  return {
    slug: p.title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: p.title,
    note: p.note,
    family: wall.family,
    wall,
    floor,
  };
});
export const pairingBySlug = (slug: string) => PAIRING_STUDIO.find(p => p.slug === slug);

export const productsIn = (id: CollectionId) => PRODUCTS.filter(p => p.collectionId === id);

export const productBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug);

export const SIZES: [label: string, w: number, h: number][] = [
  ["300×300", 30, 30],
  ["300×600", 30, 60],
  ["600×600", 60, 60],
  ["600×1200", 60, 120],
  ["800×800", 80, 80],
  ["800×1600", 80, 160],
  ["1200×2400", 120, 240],
];

export const STATS = [
  { to: 45000, suffix: "+", label: "Sq.m daily production" },
  { to: 40, suffix: "+", label: "Export countries" },
  { to: 1200, suffix: "+", label: "Designs" },
  { to: 100, suffix: "%", label: "Export quality checks" },
];

export const REGIONS = [
  { name: "Middle East", countries: "UAE, Saudi Arabia, Oman, Qatar, Kuwait" },
  { name: "Europe", countries: "Greece, Italy, Poland, UK, Spain" },
  { name: "Americas", countries: "USA, Mexico, Brazil, Chile" },
  { name: "Asia Pacific", countries: "Malaysia, Vietnam, Australia, Philippines" },
  { name: "Africa", countries: "Kenya, Nigeria, South Africa, Egypt" },
  { name: "CIS", countries: "Russia, Kazakhstan, Uzbekistan" },
];

export const STEPS = [
  { title: "Enquiry", text: "Tell us the designs, sizes, quantities and your destination port." },
  { title: "Samples and quote", text: "We send physical samples and an FOB or CIF price within 48 hours." },
  { title: "Order and QC", text: "Your order is produced and each batch tested for shade and strength." },
  { title: "Packing", text: "Export cartons and pallets, with your own branding if you need it." },
  { title: "Shipping and documents", text: "Bill of lading, certificate of origin, packing list, invoice and tracking." },
];

export const WHY = [
  { title: "Production", text: "We manufacture our tiles in our own plant in Morbi, with modern kilns and digital printing lines." },
  { title: "Quality checks", text: "Every batch is tested for shade, size, water absorption and breaking strength before it is packed." },
  { title: "Mixed containers", text: "Load tiles and sanitaryware in the same container to lower your landed cost." },
  { title: "Warranty and support", text: "Distributors get a documented warranty and help with replacements." },
];

// Downloadable resources. Drop each PDF into /public/catalogues/ with this file name and it becomes a
// direct download automatically (see lib/downloads.ts); until then the site offers "request by email".
// Compress the 128–137 MB source catalogues before uploading.
export const DOWNLOADS = [
  { title: "Product Catalogue", detail: "Inky Glossy · 600×1200 mm", kind: "catalogue", file: "/catalogues/inky-glossy-600x1200.pdf" },
  { title: "Product Catalogue", detail: "Matt Decore · 600×1200 mm", kind: "catalogue", file: "/catalogues/matt-decore-600x1200.pdf" },
  { title: "Company Profile", detail: "KEDONIX export profile", kind: "profile", file: "/catalogues/company-profile.pdf" },
  { title: "Technical Specifications", detail: "Size, finish, thickness and performance", kind: "specs", file: "/catalogues/technical-specifications.pdf" },
] as const;

// Sizes shown, derived from a product list (size → collection/finish breakdown); the site passes its visible designs
export const sizeSummary = (products: Product[]) => Object.values(
  products.reduce<Record<string, { size: string; count: number; variants: Record<string, { collectionId: CollectionId; label: string; count: number }> }>>(
    (acc, p) => {
      const s = (acc[p.size] ??= { size: p.size, count: 0, variants: {} });
      s.count++;
      const v = (s.variants[p.collectionId] ??= {
        collectionId: p.collectionId,
        label: `${p.collection} · ${p.finish}${p.thickness ? ` · ${p.thickness}` : ""}`,
        count: 0,
      });
      v.count++;
      return acc;
    },
    {},
  ),
).map(s => ({ ...s, variants: Object.values(s.variants) }));

export const POSTS = [
  { tag: "Guide", title: "How UAE importers can build reliable supply from India", image: "/catalogue/aden-decore/room.webp" },
  { tag: "Logistics", title: "FOB vs CIF: what tile buyers should choose", image: "/catalogue/juan-navy-decore/room.webp" },
  { tag: "Design", title: "Pairing decor panels with plain faces in large-format walls", image: "/catalogue/masif-beige-decore/room.webp" },
];

export const INTERESTS = ["Ceramic Tiles", "Large Slabs", "Sanitaryware", "Faucets", "Mixed Container"] as const;
export type Interest = (typeof INTERESTS)[number];

export const CATEGORY_INTEREST: Record<Category, Interest> = {
  tiles: "Ceramic Tiles",
  slabs: "Large Slabs",
  bath: "Sanitaryware",
};
export const ENQUIRY_TYPES = ["Price Quote", "Samples", "Dealership", "Project Supply", "Document Request"] as const;

export const COPYRIGHT_YEAR = 2026;
