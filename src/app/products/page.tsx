import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import ProductExplorer, { ProductExplorerDefault } from "@/components/ProductExplorer";
import { getCuratedProducts } from "@/lib/featured";
import type { Product } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, collectionPageLd, pageMeta } from "@/lib/seo";

const TITLE = "Porcelain Tiles Manufacturer in India – Glossy, Matt, Wood & 3D";
const DESCRIPTION =
  "Porcelain and ceramic tile collections manufactured by KEDONIX in Morbi, India: glossy, matt, decor, wood-look, 3D, 60×60 polished and large format tiles for importers and project buyers.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/products",
  absoluteTitle: true,
});

/**
 * The Collection Explorer only ever receives the curated query result: the published admin selection,
 * ≤ 10 per collection in admin order (cached; refreshed when the admin publishes). The full catalogue
 * lives on its own route, /catalogue.
 */
async function CuratedExplorer() {
  let products: Product[];
  try {
    products = await getCuratedProducts();
  } catch (e) {
    console.error("Collection Explorer: curated products failed to load", e);
    return <ProductExplorer products={[]} collectionsHeading="h1" error="Please try again in a moment. If it keeps happening, contact us and we'll send the catalogue directly." />;
  }
  const emptyText = "Featured designs are being curated — please check back shortly.";
  // server-rendered opening screen first (crawlable), then the URL-aware explorer
  return (
    <>
      <JsonLd
        data={[
          collectionPageLd({ name: TITLE, description: DESCRIPTION, path: "/products", products }),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Porcelain Tiles", path: "/products" }]),
        ]}
      />
      <Suspense fallback={<ProductExplorerDefault products={products} collectionsHeading="h1" emptyText={emptyText} />}>
        <ProductExplorer products={products} collectionsHeading="h1" emptyText={emptyText} />
      </Suspense>
    </>
  );
}

/** Shown while the curated products load: the two sections' shapes */
function ExplorerSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading collections" className="animate-pulse">
      <div className="mb-10 h-28 max-w-[36rem] rounded-[8px] bg-well" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map(i => (
          <div key={i} className="h-[30rem] rounded-[14px] bg-well" />
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="h-[19rem] rounded-[14px] bg-well" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="wrap pt-8 pb-20 sm:pt-10 lg:pb-28">
      <nav aria-label="Breadcrumb" className="t-label mb-8 flex items-center gap-1.5 text-muted">
        <Link href="/" className="transition hover:text-accent">Home</Link>
        <ChevronRight className="size-3.5" />
        <span className="text-ink" aria-current="page">Porcelain Tiles</span>
      </nav>
      <Suspense fallback={<ExplorerSkeleton />}>
        <CuratedExplorer />
      </Suspense>
    </div>
  );
}
