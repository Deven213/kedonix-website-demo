import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import ApplicationAreas from "@/components/ApplicationAreas";
import EnquirySection from "@/components/EnquirySection";
import ProductCard, { facesLabel } from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { CATEGORY_INTEREST, CATEGORY_LABELS, COLLECTIONS, COLOUR_FAMILIES, CONTACT, PRODUCTS, productBySlug } from "@/data/site";
import { getCuratedProducts } from "@/lib/featured";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta, productLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const findProduct = productBySlug;

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  return {
    ...pageMeta({
      title: `${product.name} – ${product.collection} ${product.size} ${product.material ?? "Porcelain"} Tile`,
      description: `${product.name}: a ${product.size} ${product.finish.toLowerCase()} tile from the ${product.collection} collection, manufactured in Morbi and exported from India by KEDONIX. Samples and export quotes on request.`,
      path: `/products/${product.slug}`,
      image: product.images.room,
    }),
    // designs outside the published selection keep their page (catalogue reference) but are not indexed
    ...((await getCuratedProducts()).some(p => p.slug === product.slug) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <section className="wrap grid gap-10 pt-10 pb-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="aspect-[3/2] animate-pulse rounded-[4px] bg-bg-alt" />
      <div className="grid content-start gap-4 pt-16">
        <div className="h-4 w-32 animate-pulse bg-bg-alt" />
        <div className="h-12 w-3/4 animate-pulse bg-bg-alt" />
        <div className="h-40 animate-pulse bg-bg-alt" />
      </div>
    </section>
  );
}

const ASSURANCES = ["Samples dispatched on request", "Batch-wise shade and strength QC", "Export-grade packing & documentation"];

async function ProductDetails({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const family = COLOUR_FAMILIES[product.family];
  const collection = COLLECTIONS[product.collectionId];
  const wood = product.collectionId === "wooden-series";
  const threeD = product.collectionId === "3d-collection";
  // collections whose own catalogue has no 8-area application grid and isn't described as "ceramic"
  const ownCatalogue = product.collectionId !== "inky-glossy" && product.collectionId !== "matt-decore";
  const eyebrowTone = { mineral: "!text-mineral", bronze: "!text-gold-deep", wood: "!text-wood-deep", stone: "!text-ink", polish: "!text-gold-deep", slab: "!text-mineral", gloss: "!text-mineral", matte: "!text-gold-deep" }[collection.accent];
  const specs: [string, ReactNode][] = [
    ["Size", product.size],
    ["Surface", product.finish],
    ...(product.style ? [["Design", product.style] as [string, ReactNode]] : []),
    ...(product.thickness ? [["Thickness", product.thickness] as [string, ReactNode]] : []),
    ...(facesLabel(product) ? [["Faces", facesLabel(product)] as [string, ReactNode]] : []),
    ...((product.packing ?? collection.packing) ? [["Packing", product.packing ?? collection.packing] as [string, ReactNode]] : []),
    [
      "Collection",
      <Link key="col" href={`/products?collection=${product.collectionId}`} className="underline-offset-4 hover:underline">
        {product.collection}
      </Link>,
    ],
    [
      "Colour",
      <Link key="c" href={`/products?colour=${product.family}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
        <span className="size-3 rounded-full ring-1 ring-black/10" style={{ background: product.hex }} aria-hidden />
        {family.label}
      </Link>,
    ],
    ...(!product.thickness && !ownCatalogue ? [["Category", CATEGORY_LABELS[product.category]] as [string, ReactNode]] : []),
  ];
  // Wooden Series / 3D Collection: their other selected designs. Otherwise same collection + colour, then same colour, then same collection.
  // only website-visible designs (the published selection) are suggested
  const others = (await getCuratedProducts()).filter(p => p.slug !== product.slug);
  const related = ownCatalogue
    ? others.filter(p => p.collectionId === product.collectionId).slice(0, 3)
    : [
    ...others.filter(p => p.family === product.family && p.collectionId === product.collectionId),
    ...others.filter(p => p.family === product.family && p.collectionId !== product.collectionId),
    ...others.filter(p => p.family !== product.family && p.collectionId === product.collectionId),
  ].slice(0, 3);
  const whatsappText = encodeURIComponent(`Hello Kedonix, I'd like a quote for ${product.name} (${product.size}).`);

  return (
    <>
      <JsonLd
        data={[
          productLd(product),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />
      <section className="wrap pt-8 pb-20 sm:pt-10 lg:pb-28">
        <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-1.5 text-muted">
          <Link href="/" className="transition hover:text-accent">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/products" className="transition hover:text-accent">Products</Link>
          <ChevronRight className="size-3.5" />
          <Link href={`/products?collection=${product.collectionId}`} className="transition hover:text-accent">
            {product.collection}
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-ink" aria-current="page">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
            <ProductGallery product={product} />
          </div>

          <div className="lg:pt-2">
            <p className={`eyebrow ${eyebrowTone}`}>
              {product.collection}{product.finish !== product.collection && ` · ${product.finish}`} {ownCatalogue ? `· ${product.size}` : CATEGORY_LABELS[product.category]}
            </p>
            <h1 className="t-h1 mb-4">{product.name}</h1>
            <p className="lead">{product.description}</p>

            <dl className="mt-8 grid grid-cols-2 border-t border-ink">
              {specs.map(([k, v], i) => (
                <div key={k} className={`border-b border-line py-4 ${i % 2 ? "pl-5" : "pr-5"}`}>
                  <dt className="t-overline mb-1 text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
                  <dd className="t-dim text-[0.9375rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {product.sizeNote && (
              <p className="t-label mt-3 rounded-[3px] border border-gold/40 bg-gold-soft px-3 py-2 text-xs text-ink">{product.sizeNote}</p>
            )}

            {/* only where the product's own catalogue states applications */}
            {product.application.length > 0 && (
              <div className="mt-8">
                <p className="t-overline mb-3 text-xs tracking-[0.16em] text-muted uppercase">Application areas</p>
                {ownCatalogue ? <CatalogueApplications product={product} /> : <ApplicationAreas areas={product.application} />}
              </div>
            )}

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="#enquiry" className="btn">Request a quote <ArrowRight /></Link>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noopener"
                className="btn btn-outline"
              >
                <MessageCircle /> Ask on WhatsApp
              </a>
            </div>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              {product.features.length > 0 && (
                <div>
                  <p className="t-overline mb-3 text-xs tracking-[0.16em] text-muted uppercase">Collection features</p>
                  <ul className="grid gap-1.5 text-[0.9375rem]">
                    {product.features.slice(0, 6).map(f => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="h-px w-3 shrink-0 bg-accent" aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="t-overline mb-3 text-xs tracking-[0.16em] text-muted uppercase">Export service</p>
                <ul className="grid gap-1.5 text-[0.9375rem]">
                  {ASSURANCES.map(a => (
                    <li key={a} className="flex items-center gap-3">
                      <Check className="size-4 shrink-0 text-success" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-bg-alt">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">{ownCatalogue ? product.collection : "Similar designs"}</p>
                <h2 className="h2">{wood ? "More wood-look designs" : threeD ? "More 3D designs" : ownCatalogue ? `More from ${product.collection}` : `More in ${family.label.toLowerCase()}`}</h2>
              </div>
              <Link href={ownCatalogue ? `/products?collection=${product.collectionId}` : `/products?colour=${product.family}`} className="link mb-5 shrink-0">
                {ownCatalogue ? `View the ${product.collection}` : `View all ${family.label.toLowerCase()}`} <ArrowRight />
              </Link>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(p => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <EnquirySection
        defaultInterest={product.interest ?? CATEGORY_INTEREST[product.category]}
        defaultMessage={`Product: ${product.name} (${product.size})\nQuantity: \nDestination port: `}
      />
    </>
  );
}

/** Wooden Series / 3D Collection applications: only what that catalogue states (plus the space its own photo shows) */
function CatalogueApplications({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className="rounded-[4px] border border-line bg-surface p-4">
      <ul className="flex flex-wrap gap-2">
        {product.application.map(a => (
          <li key={a} className={`t-label rounded-full px-3 py-1.5 text-xs font-semibold ${product.collectionId === "wooden-series" ? "bg-wood-soft text-wood-deep" : "bg-well text-ink"}`}>
            {a}
          </li>
        ))}
      </ul>
      {product.shown && (
        <p className="t-label mt-3 text-xs text-muted">
          Catalogue installation: {product.shown.space.toLowerCase()} · {product.shown.surface === "wall" ? "feature wall" : "floor"}
        </p>
      )}
    </div>
  );
}