"use client";

import { createContext, useContext, type ReactNode } from "react";
import { PRODUCTS, type Product } from "@/data/site";

/**
 * The designs the public website shows: the admin's published selection (≤ 10 per series, see
 * lib/featured). The full catalogue data stays intact — every record, image and detail page — but lists,
 * counts and menus only ever use this set. The root layout fills it from the database.
 */
const VisibleSlugs = createContext<readonly string[] | null>(null);

export function VisibleProductsProvider({ slugs, children }: { slugs: string[]; children: ReactNode }) {
  return <VisibleSlugs.Provider value={slugs}>{children}</VisibleSlugs.Provider>;
}

const bySlug = new Map(PRODUCTS.map(p => [p.slug, p]));

/** Website-visible products, in the admin's order (collections interleaved, as the explorer lists them). */
export function useVisibleProducts(): Product[] {
  const slugs = useContext(VisibleSlugs);
  if (!slugs) throw new Error("useVisibleProducts must be used inside <VisibleProductsProvider>");
  return slugs.flatMap(s => bySlug.get(s) ?? []);
}
