import { COLLECTIONS, type CollectionId, type Product } from "./site";

// Keyword landing pages for the tile ranges (/tiles/<slug>). Every statement comes from the catalogue data
// already on the site (src/data/site.ts) — no prices, capacities, certifications or figures beyond it.
// Each page owns one primary keyword (see docs/seo-keyword-map.md); none repeats another page's.

export type TileLanding = {
  slug: string;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  /** which designs the page lists (from the published selection) */
  filter: (p: Product) => boolean;
  /** collections whose own descriptions explain the range */
  collections: CollectionId[];
  productsTitle: string;
  sections: { title: string; body: string[] }[];
  related: { href: string; label: string; text?: string }[];
  image: string;
  enquiryMessage: string;
};

const c = (id: CollectionId) => COLLECTIONS[id];

export const TILE_LANDINGS: TileLanding[] = [
  {
    slug: "600x1200-porcelain-tiles",
    primaryKeyword: "600x1200 porcelain tiles",
    metaTitle: "600x1200 Porcelain Tiles – Glossy, Matt & Wood Looks from India",
    metaDescription:
      "600 × 1200 mm porcelain tiles manufactured in Morbi, India: glossy marble and onyx looks, matt stone and concrete, decor panels and wood-look planks. Ask for samples and an FOB or CIF quote.",
    crumb: "600×1200 mm tiles",
    eyebrow: "Tile size · 600 × 1200 mm",
    h1: "600 × 1200 mm porcelain tiles",
    intro: [
      "Most of our tile collections are made in the 600 × 1200 mm format: glossy marble and onyx looks, matt stone and concrete surfaces, matt decor panels and wood-look planks.",
      "A large tile means fewer grout lines across a floor or wall. Each design is supplied in several faces so a big area doesn't show the same tile over and over.",
    ],
    filter: p => p.size === "600×1200 mm",
    collections: ["inky-glossy", "glossy-series", "matt", "matt-decore", "wooden-series"],
    productsTitle: "600 × 1200 mm designs",
    sections: [
      {
        title: "Collections in this size",
        body: [
          `Inky Glossy: ${c("inky-glossy").text}`,
          `Glossy Series: ${c("glossy-series").text}`,
          `Matt: ${c("matt").text}`,
          `Matt Decore: ${c("matt-decore").text}`,
          `Wooden Series: ${c("wooden-series").text}`,
        ],
      },
      {
        title: "Faces and thickness",
        body: [
          `Inky Glossy is 9 mm thick with ${c("inky-glossy").faces}. The Wooden Series is 8.5 mm thick with ${c("wooden-series").faces}.`,
          `Matt designs come with ${c("matt").faces}; Glossy Series with ${c("glossy-series").faces}. Each product page lists the size, finish and faces from its catalogue.`,
        ],
      },
      {
        title: "Ordering for export",
        body: [
          "Tell us the designs, quantities and your destination port. We send physical samples and an FOB or CIF price, then pack in export cartons and pallets and prepare the shipping documents.",
        ],
      },
    ],
    related: [
      { href: "/tiles/glossy-porcelain-tiles", label: "Glossy porcelain tiles", text: "Marble and onyx looks with a reflective surface" },
      { href: "/tiles/matt-porcelain-tiles", label: "Matt porcelain tiles", text: "Stone and concrete looks without glare" },
      { href: "/tile-sizes", label: "All tile sizes", text: "600 × 600, 600 × 1200, 1000 × 1000 and 1200 × 1200 mm" },
      { href: "/export", label: "Export process", text: "From enquiry to shipping documents" },
    ],
    image: "/catalogue/adari-glossy/room.webp",
    enquiryMessage: "600 × 1200 mm porcelain tiles\nDesigns: \nQuantity (sq.m / containers): \nDestination port: ",
  },
  {
    slug: "matt-porcelain-tiles",
    primaryKeyword: "matt porcelain tiles",
    metaTitle: "Matt Porcelain Tiles 600x1200 – Stone, Concrete & Decor Looks",
    metaDescription:
      "Matt porcelain tiles in 600 × 1200 mm, manufactured in Morbi, India: non-reflective stone and concrete looks, and Matt Decore panels with matching plain faces. Samples and export quotes.",
    crumb: "Matt porcelain tiles",
    eyebrow: "Finish · Matt",
    h1: "Matt porcelain tiles",
    intro: [
      `${c("matt").text} ${c("matt").detail}`,
      `Matt Decore adds patterned panels: ${c("matt-decore").detail}`,
    ],
    filter: p => p.collectionId === "matt" || p.collectionId === "matt-decore",
    collections: ["matt", "matt-decore"],
    productsTitle: "Matt and Matt Decore designs",
    sections: [
      {
        title: "Matt",
        body: [c("matt").text, `Faces: ${c("matt").faces}. Size: ${c("matt").size}.`],
      },
      {
        title: "Matt Decore",
        body: [c("matt-decore").text, `Faces: ${c("matt-decore").faces}. Size: ${c("matt-decore").size}.`],
      },
      {
        title: "Where a matt surface works",
        body: [
          "A matt finish doesn't reflect light the way a glossy tile does, and it hides smudges and fingerprints, so it needs cleaning less often. Each design on its product page shows the room it was photographed in.",
        ],
      },
    ],
    related: [
      { href: "/tiles/decorative-tiles", label: "Decorative tiles", text: "Matt Decore panels and 3D designs" },
      { href: "/tiles/glossy-porcelain-tiles", label: "Glossy porcelain tiles", text: "The reflective alternative" },
      { href: "/tiles/600x1200-porcelain-tiles", label: "600 × 1200 mm tiles", text: "Every collection in this format" },
      { href: "/bulk-enquiry", label: "Bulk and wholesale orders", text: "Quotes for containers and projects" },
    ],
    image: "/catalogue/apolo-mud-matt/room.webp",
    enquiryMessage: "Matt porcelain tiles (600 × 1200 mm)\nDesigns: \nQuantity (sq.m / containers): \nDestination port: ",
  },
  {
    slug: "glossy-porcelain-tiles",
    primaryKeyword: "glossy porcelain tiles",
    metaTitle: "Glossy Porcelain Tiles – Marble & Onyx Looks, 600x1200 mm",
    metaDescription:
      "Glossy porcelain tiles manufactured in Morbi, India: Inky Glossy 600 × 1200 mm, 9 mm marble and onyx designs, and the Glossy Series in ivory, beige and grey stone looks. Samples and FOB or CIF quotes.",
    crumb: "Glossy porcelain tiles",
    eyebrow: "Finish · Glossy",
    h1: "Glossy porcelain tiles",
    intro: [`${c("inky-glossy").text} ${c("inky-glossy").detail}`, c("glossy-series").text],
    filter: p => p.collectionId === "inky-glossy" || p.collectionId === "glossy-series",
    collections: ["inky-glossy", "glossy-series"],
    productsTitle: "Inky Glossy and Glossy Series designs",
    sections: [
      {
        title: "Inky Glossy",
        body: [c("inky-glossy").text, `Faces: ${c("inky-glossy").faces}.`],
      },
      {
        title: "Glossy Series",
        body: [c("glossy-series").text, c("glossy-series").detail],
      },
      {
        title: "Other glossy ranges",
        body: [
          `60×60 CM Polished: ${c("polished-60x60").text}`,
          `3D Collection: ${c("3d-collection").text}`,
          `Large Format Tiles: ${c("large-format").text}`,
        ],
      },
    ],
    related: [
      { href: "/products?collection=polished-60x60", label: "60×60 CM Polished", text: "Reflective 600 × 600 mm marble and stone looks" },
      { href: "/products?collection=large-format", label: "Large Format Tiles", text: "1200 × 1200 and 1000 × 1000 mm" },
      { href: "/tiles/matt-porcelain-tiles", label: "Matt porcelain tiles", text: "The low-glare alternative" },
      { href: "/export", label: "Export process", text: "Samples, quotes, packing and documents" },
    ],
    image: "/catalogue/moris-lust-glossy/room.webp",
    enquiryMessage: "Glossy porcelain tiles\nDesigns: \nQuantity (sq.m / containers): \nDestination port: ",
  },
  {
    slug: "decorative-tiles",
    primaryKeyword: "decorative ceramic tiles",
    metaTitle: "Decorative Ceramic Tiles – Decor Panels & 3D Wall Tiles from India",
    metaDescription:
      "Decorative ceramic tiles manufactured in Morbi, India: Matt Decore 600 × 1200 mm panels with matching plain faces, and 3D Collection 600 × 600 mm sculpted designs for feature walls.",
    crumb: "Decorative tiles",
    eyebrow: "Decor · Feature walls",
    h1: "Decorative ceramic tiles",
    intro: [
      `${c("matt-decore").text} ${c("matt-decore").detail}`,
      `${c("3d-collection").text} ${c("3d-collection").detail}`,
    ],
    filter: p => p.collectionId === "matt-decore" || p.collectionId === "3d-collection",
    collections: ["matt-decore", "3d-collection"],
    productsTitle: "Matt Decore and 3D designs",
    sections: [
      {
        title: "Matt Decore panels",
        body: [c("matt-decore").text, `Faces: ${c("matt-decore").faces}. Size: ${c("matt-decore").size}.`],
      },
      {
        title: "3D Collection",
        body: [c("3d-collection").text, c("3d-collection").detail],
      },
      {
        title: "Planning a feature wall",
        body: [
          "Use the decor panels on one wall and the plain faces of the same design on the surrounding walls or floor, so the feature belongs to the room. Ask for samples of both the decor and the plain face before ordering.",
        ],
      },
    ],
    related: [
      { href: "/tiles/matt-porcelain-tiles", label: "Matt porcelain tiles", text: "Plain matt stone and concrete looks" },
      { href: "/products?collection=3d-collection", label: "3D Collection", text: "Browse every 3D design" },
      { href: "/tile-sizes", label: "Tile sizes", text: "Formats across the collections" },
      { href: "/bulk-enquiry", label: "Bulk and project orders", text: "Quotes for containers and projects" },
    ],
    image: "/catalogue/aden-decore/room.webp",
    enquiryMessage: "Decorative tiles (Matt Decore / 3D)\nDesigns: \nQuantity: \nDestination port: ",
  },
];

export const tileLanding = (slug: string) => TILE_LANDINGS.find(l => l.slug === slug);
