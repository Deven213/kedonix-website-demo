import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Eye } from "lucide-react";
import { COLLECTIONS, COLOUR_FAMILIES, type Product } from "@/data/site";

// collection badge colour: gold (Matt Decore), mineral (Inky Glossy), wood (Wooden Series)
const CHIP = { bronze: "", mineral: "chip-mineral", wood: "chip-wood", stone: "chip-stone", polish: "chip-polish", slab: "chip-slab", gloss: "chip-gloss", matte: "chip-matte" } as const;

export function CollectionBadge({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`chip ${CHIP[COLLECTIONS[product.collectionId].accent]} ${className}`}>
      {product.collection}
    </span>
  );
}

/** "4 random faces" (Inky, Wooden Series) / "3 plain faces" (Matt Decore) / "4 faces" (Matt), as each catalogue describes them */
export const facesLabel = (p: Product): string | null => {
  const kind = COLLECTIONS[p.collectionId].facesKind;
  if (kind === "unstated") return null;
  return `${p.faces} ${kind === "stated" ? "" : `${kind} `}face${p.faces === 1 ? "" : "s"}`;
};

/** alt text for the primary image: an installation photo, or (3D Collection) the tile itself */
export const primaryAlt = (p: Product) =>
  p.images.installed === false ? `${p.name} ${p.size} tile` : `${p.name} installed in an interior`;

type Props = {
  product: Product;
  priority?: boolean;
  /** when given, a quick-view button is shown over the image */
  onQuickView?: (p: Product) => void;
  style?: CSSProperties;
  className?: string;
  /** "catalogue": a white card listing collection, finish, size and thickness with a View details button */
  variant?: "default" | "catalogue";
};

export default function ProductCard({ product, priority = false, onQuickView, style, className = "", variant = "default" }: Props) {
  const family = COLOUR_FAMILIES[product.family];
  if (variant === "catalogue") return <CatalogueCard product={product} priority={priority} onQuickView={onQuickView} style={style} className={className} />;
  return (
    <article className={`group relative flex min-w-0 flex-col ${className}`} style={style}>
      <Link prefetch={false} href={`/products/${product.slug}`} className="flex flex-col rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-bg">
        <div className="well relative aspect-[4/3] overflow-hidden rounded-[4px]">
          <Image
            src={product.images.room}
            alt={primaryAlt(product)}
            fill
            preload={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 560px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-[1.06]"
          />
          {/* Information overlay — revealed on hover / keyboard focus (pointer devices only) */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(30_46_40/0.92),rgb(30_46_40/0.35)_45%,transparent_75%)] opacity-0 transition-opacity duration-500 ease-(--ease-out-soft) group-hover:opacity-100 group-has-focus-visible:opacity-100 [@media(hover:none)]:hidden" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-4 p-4 opacity-0 transition duration-500 ease-(--ease-out-soft) group-hover:translate-y-0 group-hover:opacity-100 group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 sm:p-5 [@media(hover:none)]:hidden">
            <dl className="t-label grid gap-0.5 text-xs text-on-dark">
              <div className="flex gap-2">
                <dt className="sr-only">Size</dt>
                <dd>{product.size}</dd>
                <dt className="sr-only">Finish</dt>
                <dd className="text-on-dark-muted">· {product.finish}</dd>
                {product.thickness && (
                  <>
                    <dt className="sr-only">Thickness</dt>
                    <dd className="text-on-dark-muted">· {product.thickness}</dd>
                  </>
                )}
              </div>
              {facesLabel(product) && (
                <div>
                  <dt className="sr-only">Faces</dt>
                  <dd className="text-on-dark-muted">{facesLabel(product)}</dd>
                </div>
              )}
            </dl>
            <span className="t-label flex shrink-0 items-center gap-1.5 text-xs font-semibold text-gold">
              View details <ArrowRight className="size-3.5 -translate-x-1 transition-transform duration-500 group-hover:translate-x-0" />
            </span>
          </div>
          {/* Champagne gold accent line */}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-x-100" />
          <CollectionBadge product={product} className="absolute top-3 left-3 shadow-sm" />
        </div>
        <div className="flex items-start justify-between gap-4 pt-4 pb-1">
          <div className="min-w-0">
            <h3 className="t-h4 truncate transition-colors duration-300 group-hover:text-mineral">{product.name}</h3>
            <p className="t-dim mt-1 text-muted">
              {product.size} · {product.finish}
            </p>
          </div>
          <span className="t-label mt-1 flex shrink-0 items-center gap-2 text-xs text-muted">
            <span className="size-3.5 rounded-full ring-1 ring-black/10" style={{ background: product.hex }} aria-hidden />
            {family.short}
            <span className="sr-only"> ({family.label})</span>
          </span>
        </div>
      </Link>
      {onQuickView && (
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view: ${product.name}`}
          className="t-label absolute top-3 right-3 z-10 flex cursor-pointer items-center gap-1.5 rounded-full bg-surface/90 px-3 py-2 text-xs font-semibold text-ink shadow-sm backdrop-blur transition duration-300 ease-(--ease-out-soft) hover:bg-gold focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-gold [@media(hover:hover)]:-translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:translate-y-0"
        >
          <Eye className="size-3.5" />
          <span className="max-sm:sr-only">Quick view</span>
        </button>
      )}
    </article>
  );
}

function CatalogueCard({ product, priority = false, onQuickView, style, className = "" }: Omit<Props, "variant">) {
  const family = COLOUR_FAMILIES[product.family];
  const specs: [string, string][] = [
    ["Collection", product.collection],
    ["Finish", product.finish],
    ["Size", product.size],
    ...(product.thickness ? ([["Thickness", product.thickness]] as [string, string][]) : []),
  ];
  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_14px_30px_-28px_rgb(29_48_41/0.8)] transition-[box-shadow,border-color,translate] duration-500 ease-(--ease-out-soft) hover:border-gold/70 hover:shadow-[0_24px_44px_-30px_rgb(29_48_41/0.9)] motion-safe:hover:-translate-y-1 ${className}`}
      style={style}
    >
      <Link prefetch={false}
        href={`/products/${product.slug}`}
        className="flex flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
      >
        <div className="well relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.images.room}
            alt={primaryAlt(product)}
            fill
            preload={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 560px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-[1.05]"
          />
          <CollectionBadge product={product} className="absolute top-3 left-3 shadow-sm" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <div className="flex flex-col gap-1">
            <h3 className="t-h4 line-clamp-2 min-h-[2lh] min-w-0 transition-colors duration-300 group-hover:text-mineral">{product.name}</h3>
            <span className="t-label flex items-center gap-1.5 text-xs text-muted" title={family.label}>
              <span className="size-3 rounded-full ring-1 ring-black/10" style={{ background: product.hex }} aria-hidden />
              {family.short}
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-3">
            {specs.map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="t-overline text-[0.6875rem] tracking-[0.16em] text-muted uppercase">{k}</dt>
                <dd className="truncate text-[0.8125rem] leading-snug text-ink" title={v}>{v}</dd>
              </div>
            ))}
          </dl>
          <span className="btn btn-outline btn-sm mt-auto w-full justify-center transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            View details <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
      {onQuickView && (
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view: ${product.name}`}
          className="t-label absolute top-3 right-3 z-10 flex cursor-pointer items-center gap-1.5 rounded-full bg-surface/90 px-3 py-2 text-xs font-semibold text-ink shadow-sm backdrop-blur transition duration-300 ease-(--ease-out-soft) hover:bg-gold focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-gold [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
        >
          <Eye className="size-3.5" />
          <span className="max-sm:sr-only">Quick view</span>
        </button>
      )}
    </article>
  );
}
