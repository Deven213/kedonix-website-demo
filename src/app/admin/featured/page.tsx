import type { Metadata } from "next";
import { Suspense } from "react";
import { COLLECTIONS, COLOUR_FAMILIES, PRODUCTS, type CollectionId } from "@/data/site";
import { requireAdmin } from "@/lib/admin-auth";
import { COLLECTION_IDS, MAX_FEATURED, getFeaturedState } from "@/lib/featured";
import FeaturedEditor, { type CatalogueItem } from "./FeaturedEditor";

export const metadata: Metadata = { title: "Featured products" };

export default function FeaturedAdminPage() {
  return (
    <Suspense
      fallback={
        <div className="wrap py-12">
          <div className="h-[60svh] animate-pulse rounded-[6px] bg-well" />
        </div>
      }
    >
      <FeaturedAdmin />
    </Suspense>
  );
}

async function FeaturedAdmin() {
  await requireAdmin();
  const state = getFeaturedState();
  // the full catalogue, grouped by collection — the admin picks from real product records
  const catalogue = Object.fromEntries(
    COLLECTION_IDS.map(id => [
      id,
      PRODUCTS.filter(p => p.collectionId === id).map<CatalogueItem>(p => ({
        slug: p.slug,
        name: p.name,
        image: p.images.room,
        face: p.images.face,
        family: COLOUR_FAMILIES[p.family].label,
        hex: p.hex,
        finish: p.finish,
        size: p.size,
      })),
    ]),
  ) as Record<CollectionId, CatalogueItem[]>;
  const names = Object.fromEntries(COLLECTION_IDS.map(id => [id, COLLECTIONS[id].name])) as Record<CollectionId, string>;
  return (
    <>
      {state.readOnly && (
        <p role="note" className="wrap mt-6 rounded-[4px] border border-gold/50 bg-gold-soft px-4 py-3 text-sm text-ink">
          Read-only on the live site: this shows the published selection. To change it, use the admin on your computer,
          publish, then commit and redeploy.
        </p>
      )}
      <FeaturedEditor initial={state} catalogue={catalogue} names={names} max={MAX_FEATURED} />
    </>
  );
}
