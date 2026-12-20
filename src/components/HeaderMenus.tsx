import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABELS, COLLECTION_ORDER, COLLECTIONS, productBySlug, sizeSummary, type Category, type Product } from "@/data/site";
import {
  SANITARY_CATEGORIES,
  SANITARY_CATEGORY_ORDER,
  SANITARY_LIFESTYLE,
  SANITARYWARE,
  formatDims,
  isSanitaryCategory,
  sanitaryById,
  sanitaryIn,
} from "@/data/sanitaryware";
import MegaMenu, { type MegaItem } from "./MegaMenu";
import { facesLabel } from "./ProductCard";
import { useVisibleProducts } from "./VisibleProducts";

// All menu content is derived from the website-visible designs (the published ≤ 10-per-series selection)
// — no hard-coded categories, counts or sizes.
const categoriesOf = (visible: Product[]) =>
  (Object.keys(CATEGORY_LABELS) as Category[])
    .map(c => ({ key: c, label: CATEGORY_LABELS[c], count: visible.filter(p => p.category === c).length }))
    .filter(c => c.count > 0);

const itemCls =
  "group/item flex items-start justify-between gap-6 rounded-[3px] px-3 py-2.5 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]";

// ---------- Mega menu data (desktop) — derived from the visible designs ----------

function tileItems(visible: Product[]): MegaItem[] {
  const ids = COLLECTION_ORDER.filter(id => visible.some(p => p.collectionId === id));
  const items = ids.map((id): MegaItem => {
    const c = COLLECTIONS[id];
    const all = visible.filter(p => p.collectionId === id);
    // preview a visible design with several faces when the collection has one, so the face strip shows real variation
    const collectionCover = all.find(p => p.slug === c.cover) ?? all[0];
    const cover = collectionCover.faces > 1 ? collectionCover : (all.find(p => p.faces > 1 && p.images.installed !== false) ?? collectionCover);
    const faces = facesLabel(cover);
    const multi = cover.faces > 1;
    // single-face collections (e.g. 3D) show other designs instead of a one-tile strip
    const others = all.filter(p => p.slug !== cover.slug).slice(0, 4);
    return {
      key: id,
      label: c.name,
      meta: `${c.size} · ${c.finish}`,
      count: all.length,
      countLabel: "designs",
      href: `/products?collection=${id}`,
      thumb: cover.images.face,
      thumbFit: "cover",
      cta: `Explore ${c.name}`,
      preview: {
        image: cover.images.room,
        alt: cover.images.installed === false ? `${cover.name} tile from the ${c.name}` : `${cover.name} from the ${c.name} installed in an interior`,
        fit: "cover",
        badge: multi && faces ? faces : undefined,
        strip: multi
          ? { src: cover.images.faces, alt: `${cover.name}: all tile faces`, label: `${faces ?? "Multiple faces"} in this design` }
          : undefined,
        thumbs: multi ? undefined : others.map(p => ({ src: p.images.face, alt: p.name, href: `/products/${p.slug}` })),
        featuredLabel: "Featured design",
        featuredName: cover.name,
        featuredMeta: `${cover.size} · ${cover.finish}${cover.thickness ? ` · ${cover.thickness}` : ""}`,
        featuredHref: `/products/${cover.slug}`,
      },
    };
  });
  if (items.length === 0) return items;
  const lead = visible.find(p => p.slug === COLLECTIONS["inky-glossy"].cover) ?? visible[0];
  items.push({
    key: "all",
    label: "All collections",
    meta: "Every collection · every format",
    count: visible.length,
    countLabel: "designs",
    href: "/products",
    thumb: items[items.length > 3 ? 3 : 0].thumb,
    thumbFit: "cover",
    cta: "View all designs",
    preview: {
      image: lead.images.room,
      alt: `${lead.name} installed in an interior`,
      fit: "cover",
      thumbs: items.slice(0, 4).map(it => ({ src: it.thumb, alt: `${it.preview.featuredName} — ${it.label}`, href: it.preview.featuredHref })),
      featuredLabel: "Porcelain tiles",
      featuredName: `${ids.length} collections`,
      featuredMeta: "600×600 to 1200×1200 mm",
      featuredHref: "/products",
    },
  });
  return items;
}

const tileCurrent = (pathname: string, search: URLSearchParams) => {
  if (pathname.startsWith("/products/")) return productBySlug(pathname.split("/")[2] ?? "")?.collectionId;
  if (pathname === "/products") {
    const c = search.get("collection");
    if (c && c in COLLECTIONS) return c;
    return "all";
  }
  return undefined;
};

const SANITARY_ITEMS: MegaItem[] = [
  ...SANITARY_CATEGORY_ORDER.map((id): MegaItem => {
    const c = SANITARY_CATEGORIES[id];
    const items = sanitaryIn(id);
    const cover = sanitaryById(c.cover) ?? items[0];
    return {
      key: id,
      label: c.name,
      meta: c.short,
      count: items.length,
      countLabel: "products",
      href: `/sanitaryware?category=${id}#explore`,
      thumb: cover.image,
      thumbFit: "contain",
      cta: `Explore ${c.name}`,
      preview: {
        image: cover.image,
        alt: `${cover.name} ${cover.code} — ${c.name}`,
        fit: "contain",
        badge: `${items.length} ${items.length === 1 ? "product" : "products"}`,
        thumbs: items.filter(p => p.id !== cover.id).slice(0, 4).map(p => ({ src: p.image, alt: `${p.name} ${p.code}`, href: `/sanitaryware/${p.id}` })),
        featuredLabel: "Featured product",
        featuredName: cover.name,
        featuredMeta: [`Model ${cover.code}`, formatDims(cover.dimensions)].filter(Boolean).join(" · "),
        featuredHref: `/sanitaryware/${cover.id}`,
      },
    };
  }),
  {
    key: "all",
    label: "All sanitaryware",
    meta: `${SANITARY_CATEGORY_ORDER.length} categories`,
    count: SANITARYWARE.length,
    countLabel: "products",
    href: "/sanitaryware",
    thumb: SANITARY_LIFESTYLE.hero,
    thumbFit: "cover",
    cta: "Explore sanitaryware",
    preview: {
      image: SANITARY_LIFESTYLE.hero,
      alt: "Pedestal basins in a contemporary bathroom",
      fit: "cover",
      thumbs: SANITARYWARE.filter(p => p.featured).slice(0, 4).map(p => ({ src: p.image, alt: `${p.name} ${p.code}`, href: `/sanitaryware/${p.id}` })),
      featuredLabel: "Sanitaryware division",
      featuredName: "Refined Bathroom Collections",
      featuredMeta: `${SANITARYWARE.length} curated products`,
      featuredHref: "/sanitaryware",
    },
  },
];

const sanitaryCurrent = (pathname: string, search: URLSearchParams) => {
  if (pathname.startsWith("/sanitaryware/")) return sanitaryById(pathname.split("/")[2] ?? "")?.category;
  if (pathname === "/sanitaryware") {
    const c = search.get("category");
    return isSanitaryCategory(c) ? c : "all";
  }
  return undefined;
};

/** Collections + categories; desktop gets the interactive mega menu, the mobile drawer a compact list */
export function ProductsMenu({ compact = false }: { compact?: boolean }) {
  const visible = useVisibleProducts();
  if (!compact) {
    return <MegaMenu title="Porcelain tile collections" items={tileItems(visible)} getCurrent={tileCurrent} footer={{ href: "/products", label: "Collection Explorer" }} />;
  }
  const feature = visible.find(p => p.slug === COLLECTIONS["inky-glossy"].cover);
  return (
    <div className={compact ? "grid gap-1" : "grid w-[640px] grid-cols-[1fr_220px] gap-6 p-5"}>
      <div>
        <p className="t-overline mb-2 px-3 text-xs tracking-[0.16em] text-gold uppercase">Collections</p>
        <ul className="grid gap-0.5">
          {COLLECTION_ORDER.filter(id => visible.some(p => p.collectionId === id)).map(id => {
            const c = COLLECTIONS[id];
            return (
              <li key={id}>
                <Link href={`/products?collection=${id}`} className={itemCls}>
                  <span>
                    <span className="t-h4 block text-on-dark">{c.name}</span>
                    <span className="t-label block text-xs text-on-dark-muted">
                      {c.size} · {c.finish}
                      {c.thickness && ` · ${c.thickness}`}
                    </span>
                  </span>
                  <span className="t-label mt-1 text-xs text-on-dark-muted tabular-nums">{visible.filter(p => p.collectionId === id).length}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="t-overline mt-4 mb-2 px-3 text-xs tracking-[0.16em] text-gold uppercase">Categories</p>
        <ul className="grid gap-0.5">
          {categoriesOf(visible).map(c => (
            <li key={c.key}>
              <Link href={`/products?category=${c.key}`} className={itemCls}>
                <span className="t-nav text-[0.9375rem] text-on-dark">{c.label}</span>
                <span className="t-label text-xs text-on-dark-muted tabular-nums">{c.count}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#colours" className={itemCls}>
              <span className="t-nav text-[0.9375rem] text-on-dark">Shop by colour</span>
              <ArrowRight className="size-4 text-gold transition-transform group-hover/item:translate-x-0.5" />
            </Link>
          </li>
        </ul>
        <Link href="/products?collection=all" className="t-label mt-3 inline-flex items-center gap-2 px-3 text-gold">
          View all {visible.length} designs <ArrowRight className="size-3.5" />
        </Link>
      </div>
      {!compact && feature && (
        <Link href={`/products/${feature.slug}`} className="group/feat relative block overflow-hidden rounded-[3px]">
          <Image src={feature.images.room} alt="" fill sizes="220px" className="object-cover transition duration-700 group-hover/feat:scale-105" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 pt-12">
            <span className="t-overline block text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Featured</span>
            <span className="t-h4 block text-white">{feature.name}</span>
          </span>
        </Link>
      )}
    </div>
  );
}

/** Sanitaryware categories (counts = curated products shown), with a catalogue lifestyle image */
export function SanitaryMenu({ compact = false }: { compact?: boolean }) {
  if (!compact) {
    return <MegaMenu title="Sanitaryware categories" items={SANITARY_ITEMS} getCurrent={sanitaryCurrent} footer={{ href: "/sanitaryware#explore", label: "Browse all categories" }} />;
  }
  return (
    <div className={compact ? "grid gap-1" : "grid w-[620px] grid-cols-[1fr_200px] gap-6 p-5"}>
      <div>
        <p className="t-overline mb-2 px-3 text-xs tracking-[0.16em] text-gold uppercase">Categories</p>
        <ul className={compact ? "grid gap-0.5" : "grid grid-cols-2 gap-x-2 gap-y-0.5"}>
          {SANITARY_CATEGORY_ORDER.map(id => (
            <li key={id}>
              <Link href={`/sanitaryware?category=${id}#explore`} className={`${itemCls} !py-2`}>
                <span className="t-nav text-[0.9375rem] text-on-dark">{SANITARY_CATEGORIES[id].name}</span>
                <span className="t-label text-xs text-on-dark-muted tabular-nums">{sanitaryIn(id).length}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/sanitaryware" className="t-label mt-3 inline-flex items-center gap-2 px-3 text-gold">
          Explore sanitaryware <ArrowRight className="size-3.5" />
        </Link>
      </div>
      {!compact && (
        <Link href="/sanitaryware" className="group/feat relative block overflow-hidden rounded-[3px]">
          <Image src={SANITARY_LIFESTYLE.blue} alt="" fill sizes="200px" className="object-cover transition duration-700 group-hover/feat:scale-105" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 pt-12">
            <span className="t-overline block text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Division</span>
            <span className="t-h4 block text-white">Sanitaryware</span>
          </span>
        </Link>
      )}
    </div>
  );
}

/** Stocked tile sizes with their collection / finish breakdown */
export function SizesMenu({ compact = false }: { compact?: boolean }) {
  const sizes = sizeSummary(useVisibleProducts());
  return (
    <div className={compact ? "grid gap-1" : "max-h-[calc(100dvh-var(--header-h)-48px)] w-[360px] overflow-y-auto overscroll-contain p-5 [scrollbar-width:thin]"}>
      <p className="t-overline mb-2 px-3 text-xs tracking-[0.16em] text-gold uppercase">Sizes in stock</p>
      {sizes.map(s => (
        <div key={s.size} className="mb-1">
          <Link href="/products" className={itemCls}>
            <span className="flex items-center gap-3">
              {/* tile drawn at 1:2 proportion */}
              <span aria-hidden className="h-8 w-4 shrink-0 rounded-[1px] border border-gold/70 bg-gold/15" />
              <span className="t-h4 text-on-dark">{s.size}</span>
            </span>
            <span className="t-label mt-1 text-xs text-on-dark-muted">{s.count} designs</span>
          </Link>
          <ul className="mt-0.5 grid gap-0.5 border-l border-line-dark ml-5 pl-2">
            {s.variants.map(v => (
              <li key={v.collectionId}>
                <Link href={`/products?collection=${v.collectionId}`} className={`${itemCls} !py-1.5`}>
                  <span className="t-label text-on-dark/90">{v.label}</span>
                  <span className="t-label text-xs text-on-dark-muted tabular-nums">{v.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link href="/#sizes" className="t-label mt-2 inline-flex items-center gap-2 px-3 text-gold">
        Compare formats <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}
