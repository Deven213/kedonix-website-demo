import { COLLECTION_ORDER, PRODUCTS, type CollectionId, type Product } from "@/data/site";

/** Admin-selected product slugs per collection, in display order (stored in the database by lib/featured). */
export type FeaturedSelection = Record<CollectionId, string[]>;

export const MAX_FEATURED = 10;

/**
 * The curated product query: resolves the admin selection into real product records.
 * - only products that exist and belong to that collection
 * - admin display order, at most 10 per collection, no duplicates
 * - the combined list interleaves the collections (I1, M1, W1, I2, …) so "All" mixes them evenly
 * Pure and shared, so the server (Collection Explorer) and the admin preview run the same logic.
 */
export function curatedProducts(selection: FeaturedSelection, collections: CollectionId[] = COLLECTION_ORDER): Product[] {
  const seen = new Set<string>();
  const perCollection = collections.map(id => {
    const list: Product[] = [];
    for (const slug of selection[id] ?? []) {
      if (list.length >= MAX_FEATURED || seen.has(slug)) continue;
      const p = PRODUCTS.find(x => x.slug === slug);
      if (!p || p.collectionId !== id) continue;
      seen.add(slug);
      list.push(p);
    }
    return list;
  });
  const combined: Product[] = [];
  const longest = Math.max(0, ...perCollection.map(l => l.length));
  for (let i = 0; i < longest; i++) for (const list of perCollection) if (list[i]) combined.push(list[i]);
  return combined;
}
