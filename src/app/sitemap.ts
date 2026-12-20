import type { MetadataRoute } from "next";
import { PAIRING_STUDIO } from "@/data/site";
import { SANITARYWARE } from "@/data/sanitaryware";
import { getCuratedProducts } from "@/lib/featured";
import { TILE_LANDINGS } from "@/data/landing";

import { SITE_URL as BASE } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // only website-visible designs (the published selection, ≤ 10 per series)
  const visible = await getCuratedProducts();
  return [
    { url: BASE, priority: 1 },
    { url: `${BASE}/products`, priority: 0.9 },
    { url: `${BASE}/sanitaryware`, priority: 0.8 },
    { url: `${BASE}/export`, priority: 0.8 },
    ...TILE_LANDINGS.map(l => ({ url: `${BASE}/tiles/${l.slug}`, priority: 0.8 })),
    { url: `${BASE}/tile-sizes`, priority: 0.7 },
    { url: `${BASE}/bulk-enquiry`, priority: 0.7 },
    { url: `${BASE}/contact`, priority: 0.7 },
    ...SANITARYWARE.map(p => ({ url: `${BASE}/sanitaryware/${p.id}`, priority: 0.7 })),
    ...visible.map(p => ({ url: `${BASE}/products/${p.slug}`, priority: 0.7 })),
    ...PAIRING_STUDIO.map(p => ({ url: `${BASE}/pairings/${p.slug}`, priority: 0.6 })),
  ];
}
