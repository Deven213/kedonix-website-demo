import { COLOUR_FAMILIES, type ColourFamily, type Product } from "@/data/site";

/** Sort orders shared by the products explorer and the homepage material discovery. */
export const SORTS = {
  featured: "Featured first",
  "name-asc": "Name A–Z",
  "name-desc": "Name Z–A",
  colour: "Colour family",
} as const;
export type Sort = keyof typeof SORTS;

export const FAMILY_ORDER = Object.keys(COLOUR_FAMILIES) as ColourFamily[];

export function sortProducts(list: Product[], sort: Sort): Product[] {
  if (sort === "name-asc") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") return [...list].sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "colour") return [...list].sort((a, b) => FAMILY_ORDER.indexOf(a.family) - FAMILY_ORDER.indexOf(b.family));
  return list; // featured first: the data's own order
}
