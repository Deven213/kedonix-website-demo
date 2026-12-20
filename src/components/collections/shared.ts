import { COLLECTION_GROUPS, COLLECTION_ORDER, COLLECTIONS, groupOf, productBySlug, type CollectionId, type GroupId } from "@/data/site";

/**
 * What the Porcelain Tiles page is showing. The URL is the source of truth:
 *   /products                     → overview (collection cards only)
 *   /products?group=glossy        → a parent collection (both of its series)
 *   /products?collection=matt     → one series / collection and its own designs
 *   /products?collection=all      → every design (also when only ?colour= / ?q= / ?category= is given)
 */
export type View =
  | { kind: "overview" }
  | { kind: "all" }
  | { kind: "group"; id: GroupId }
  | { kind: "collection"; id: CollectionId };

export function viewFromParams(params: { get(name: string): string | null }): View {
  const c = params.get("collection");
  if (c === "all") return { kind: "all" };
  if (c && c in COLLECTIONS) return { kind: "collection", id: c as CollectionId };
  const g = params.get("group");
  if (g && g in COLLECTION_GROUPS) return { kind: "group", id: g as GroupId };
  // older links that filter without choosing a collection open the full listing
  if (params.get("colour") || params.get("q") || params.get("category")) return { kind: "all" };
  return { kind: "overview" };
}

/** The selection part of the URL for a view (filters are added separately) */
export function viewParams(view: View): URLSearchParams {
  const q = new URLSearchParams();
  if (view.kind === "all") q.set("collection", "all");
  if (view.kind === "collection") q.set("collection", view.id);
  if (view.kind === "group") q.set("group", view.id);
  return q;
}

export const viewKey = (v: View) => (v.kind === "group" || v.kind === "collection" ? `${v.kind}:${v.id}` : v.kind);

/** The collections whose designs a view lists (null = every collection) */
export function viewScope(view: View): CollectionId[] | null {
  if (view.kind === "collection") return [view.id];
  if (view.kind === "group") return COLLECTION_GROUPS[view.id].members;
  if (view.kind === "all") return null;
  return [];
}

/** Overview order: the parent collections (Glossy, Matt) first, then the single collections */
export const GROUP_IDS = Object.keys(COLLECTION_GROUPS) as GroupId[];
export const SINGLE_IDS: CollectionId[] = COLLECTION_ORDER.filter(id => !groupOf(id));

export const coverFace = (id: CollectionId) => productBySlug(COLLECTIONS[id].cover)?.images.face;
export const coverRoom = (id: CollectionId) => {
  const images = productBySlug(COLLECTIONS[id].cover)?.images;
  // a design without its own installation photo uses the catalogue page photo when there is one, not an enlarged tile
  return images?.installed === false && images.scene ? images.scene : images?.room;
};
export const plural = (n: number) => `${n} design${n === 1 ? "" : "s"}`;

// the "All designs" lifestyle photo: a real installation from the Inky Glossy catalogue
export const ALL_IMAGE_SLUG = "moris-lust-glossy";
export const GROUP_TEXT: Record<GroupId, string> = {
  glossy: "Two glossy 600 × 1200 mm ranges: Inky Glossy for marble and onyx veining, Glossy Series for ivory, beige and grey stone looks.",
  matt: "Two matt 600 × 1200 mm ranges: Matt for plain stone and concrete looks, Matt Decore for patterned panels with matching plain faces.",
  "floor-300": "Fourteen 300 × 300 mm ceramic floor-tile ranges, from terracotta and Moroccan decor to pool mosaics, rustic stone looks and plain colours.",
};
