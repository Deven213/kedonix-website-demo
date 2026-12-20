"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { COLLECTIONS, COLOUR_FAMILIES, PRODUCTS, productBySlug, type CollectionId, type ColourFamily, type Product } from "@/data/site";
import { useVisibleProducts } from "./VisibleProducts";
import { FAMILY_ORDER, SORTS, sortProducts, type Sort } from "@/lib/filters";
import type { FeaturedSelection } from "@/lib/curation";

/* ---------- filter model (all options derived from the product data) ---------- */

export type Filters = {
  collection: CollectionId | "all";
  colour: ColourFamily | "all";
  finish: string; // "all" or an actual product finish
  size: string; // "all" or an actual product size
  sort: Sort;
};
const DEFAULTS: Filters = { collection: "all", colour: "all", finish: "all", size: "all", sort: "featured" };

// the curated "featured designs" collections (the Wooden Series has its own showcase)
const COLLECTION_ORDER: CollectionId[] = ["inky-glossy", "matt-decore"];
// options from the collections this curated section covers
const SCOPE = PRODUCTS.filter(p => COLLECTION_ORDER.includes(p.collectionId));
const FINISHES = [...new Set(SCOPE.map(p => p.finish))];
const DIMENSIONS = [...new Set(SCOPE.map(p => p.size))];
const SLOTS = 5; // one featured + four supporting

const matches = (p: Product, f: Filters) =>
  (f.collection === "all" || p.collectionId === f.collection) &&
  (f.colour === "all" || p.family === f.colour) &&
  (f.finish === "all" || p.finish === f.finish) &&
  (f.size === "all" || p.size === f.size);
const countIn = (list: Product[], f: Filters, patch: Partial<Filters>) => list.filter(p => matches(p, { ...f, ...patch })).length;

// Material texture for each collection and colour family — taken from the real tile images
const collectionTexture = (id: CollectionId) => productBySlug(COLLECTIONS[id].cover)!.images.face;
const collectionImage = (id: CollectionId) => productBySlug(COLLECTIONS[id].cover)!.images.room;
const familyTexture = (f: ColourFamily) => productBySlug(COLOUR_FAMILIES[f].rep)?.images.face;

/* ---------- 1 · Collection panels ---------- */

function CollectionPanel({
  number,
  name,
  meta,
  total,
  inColour,
  textures,
  active,
  onSelect,
  className = "",
}: {
  number: string;
  name: string;
  meta: string;
  total: number;
  inColour: string | null;
  textures: string[];
  active: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onSelect}
      className={`group/panel relative h-32 shrink-0 cursor-pointer snap-start overflow-hidden rounded-[4px] text-left outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg lg:h-36 ${className}`}
    >
      <span className="absolute inset-0 flex" aria-hidden>
        {textures.map(src => (
          <span key={src} className="relative flex-1 overflow-hidden">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 34vw, 80vw"
              className={`object-cover transition-[transform,filter] duration-[1200ms] ease-(--ease-out-soft) group-hover/panel:scale-110 ${
                active ? "saturate-100" : "saturate-[0.65]"
              }`}
            />
          </span>
        ))}
      </span>
      <span
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-700 ease-(--ease-out-soft) bg-[linear-gradient(100deg,rgb(30_46_40/0.92)_0%,rgb(30_46_40/0.55)_45%,rgb(30_46_40/0.05)_100%)] ${
          active ? "opacity-85" : "opacity-100"
        }`}
      />
      {/* animated active border — drawn around the panel */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <rect
          x="1"
          y="1"
          rx="3"
          pathLength={1}
          className={`fill-none stroke-gold stroke-2 transition-[stroke-dashoffset] duration-[900ms] ease-(--ease-out-soft) [height:calc(100%_-_2px)] [stroke-dasharray:1] [width:calc(100%_-_2px)] ${
            active ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]"
          }`}
        />
      </svg>
      <span className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <span className="flex items-center gap-2.5">
          <span className="font-serif text-sm text-gold tabular-nums">{number}</span>
          <span aria-hidden className={`h-px bg-gold/70 transition-[width] duration-700 ease-(--ease-out-soft) ${active ? "w-10" : "w-5 group-hover/panel:w-8"}`} />
          {active && <span className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase animate-[stageText_400ms_var(--ease-out-soft)_both]">Selected</span>}
        </span>
        <span>
          <span className="t-h3 block truncate text-on-dark">{name}</span>
          <span className="t-label mt-1 block truncate text-xs text-on-dark-muted">
            <span className="font-semibold text-on-dark">{total} curated designs</span> · {inColour ?? meta}
          </span>
        </span>
      </span>
    </button>
  );
}

/* ---------- 2 · Material spectrum ---------- */

function SpectrumSegment({
  family,
  index,
  count,
  active,
  onSelect,
}: {
  family: ColourFamily;
  index: number;
  count: number;
  active: boolean;
  onSelect: () => void;
}) {
  const fam = COLOUR_FAMILIES[family];
  const texture = familyTexture(family);
  const empty = count === 0 && !active;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      aria-disabled={empty || undefined}
      aria-label={`${fam.label}, ${count} design${count === 1 ? "" : "s"}`}
      onClick={() => !empty && onSelect()}
      className={`group/seg relative min-w-0 flex-1 outline-none first:rounded-l-[3px] last:rounded-r-[3px] focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-ink ${
        empty ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <span
        className={`absolute inset-0 overflow-hidden transition-transform duration-500 ease-(--ease-out-soft) group-first/seg:rounded-l-[3px] group-last/seg:rounded-r-[3px] ${
          empty ? "" : "group-hover/seg:z-10 group-hover/seg:-translate-y-1 group-hover/seg:shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)]"
        }`}
        style={{ background: fam.swatch }}
      >
        {texture && <Image src={texture} alt="" fill sizes="140px" className="object-cover" />}
        {/* light from above, so the bar reads as a set of tile samples */}
        <span className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.22),transparent_40%,rgb(0_0_0/0.12))]" />
        {empty && <span className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgb(247_246_242/0.75)_0_2px,rgb(247_246_242/0.35)_2px_7px)]" />}
      </span>
      {/* hover label */}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 -translate-x-1/2 translate-y-1 rounded-[3px] bg-dark px-3 py-2 text-center whitespace-nowrap opacity-0 shadow-lg transition duration-300 ease-(--ease-out-soft) group-hover/seg:translate-y-0 group-hover/seg:opacity-100 [@media(hover:none)]:hidden">
        <span className="block font-serif text-[0.9375rem] leading-tight text-on-dark">{fam.label}</span>
        <span className="t-label text-xs text-gold">{empty ? "None in this selection" : `${count} design${count === 1 ? "" : "s"}`}</span>
        <span aria-hidden className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-dark" />
      </span>
      {/* index / short name under the bar */}
      <span
        aria-hidden
        className={`t-label absolute top-full left-0 mt-3 w-full text-center text-xs transition-colors duration-300 ${active ? "font-semibold text-ink" : "text-muted group-hover/seg:text-ink"}`}
      >
        <span className="tabular-nums [@media(hover:none)]:hidden">{String(index + 1).padStart(2, "0")}</span>
        <span className="hidden [@media(hover:none)]:inline">{fam.short}</span>
      </span>
    </button>
  );
}

/* ---------- 3 · Editorial composition ---------- */

// Keeps the outgoing product underneath while the incoming one fades in (crossfade without layout shift)
function useCrossfade(product: Product) {
  const [state, setState] = useState<{ cur: Product; prev: Product | null; n: number }>({ cur: product, prev: null, n: 0 });
  if (state.cur.slug !== product.slug) setState({ cur: product, prev: state.cur, n: state.n + 1 });
  return state;
}

function Slot({
  product,
  index,
  featured = false,
  onImageError,
  className = "",
}: {
  product: Product;
  index: number;
  featured?: boolean;
  /** the photo could not be loaded: the grid drops this design and re-flows */
  onImageError: (slug: string) => void;
  className?: string;
}) {
  const { cur, prev, n } = useCrossfade(product);
  const delay = { animationDelay: `${index * 70}ms` } as CSSProperties;
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!featured || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const imgStyle: CSSProperties | undefined = featured
    ? { transform: "translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -8px), 0) scale(1.05)" }
    : undefined;
  const sizes = featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

  return (
    <div
      className={`group/slot relative overflow-hidden rounded-[4px] bg-well ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={e => {
        e.currentTarget.style.setProperty("--px", "0");
        e.currentTarget.style.setProperty("--py", "0");
      }}
    >
      {/* image layers */}
      <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-out-soft)" style={imgStyle}>
        {prev && (
          <Image key={`p-${prev.slug}`} src={prev.images.room} alt="" aria-hidden fill sizes={sizes} className="object-cover" />
        )}
        <Image
          key={`c-${cur.slug}-${n}`}
          src={cur.images.room}
          alt={`${cur.name} installed in an interior`}
          fill
          sizes={sizes}
          preload={featured && n === 0}
          onError={() => onImageError(cur.slug)}
          className="object-cover transition-transform duration-[1200ms] ease-(--ease-out-soft) group-hover/slot:scale-[1.05] animate-[sceneIn_900ms_var(--ease-out-soft)_both]"
          style={delay}
        />
      </div>

      <Link prefetch={false}
          href={`/products/${cur.slug}`}
          className="absolute inset-0 flex flex-col justify-end outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
        >
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_46_40/0.9),rgb(30_46_40/0.3)_42%,transparent_70%)]" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-out-soft) group-hover/slot:scale-x-100" />
          <span key={`t-${cur.slug}-${n}`} className={`relative flex items-end justify-between gap-3 animate-[stageText_600ms_var(--ease-out-soft)_both] ${featured ? "p-5 sm:p-7" : "p-3.5 sm:p-4"}`} style={delay}>
            <span className="min-w-0">
              {featured && (
                <span className="t-overline mb-2 flex items-center gap-2 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">
                  <span aria-hidden className="h-px w-6 bg-gold" /> Featured material
                </span>
              )}
              <span className={`block truncate text-on-dark ${featured ? "t-h2" : "t-h4"}`}>
                {cur.name}
              </span>
              <span className={`t-label mt-1 flex flex-wrap items-center gap-x-2 text-on-dark-muted ${featured ? "text-sm" : "text-xs"}`}>
                <span className="size-2.5 shrink-0 rounded-full ring-1 ring-white/30" style={{ background: cur.hex }} aria-hidden />
                {cur.size} · {cur.finish}
                {featured && (
                  <>
                    {cur.thickness && <> · {cur.thickness}</>} · {cur.collection} · {COLOUR_FAMILIES[cur.family].label}
                  </>
                )}
              </span>
            </span>
            <span
              aria-hidden
              className={`grid shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition duration-500 ease-(--ease-out-soft) group-hover/slot:border-gold group-hover/slot:bg-gold group-hover/slot:text-ink ${
                featured ? "size-11" : "size-8 max-sm:hidden"
              }`}
            >
              <ArrowUpRight className={featured ? "size-5" : "size-4"} />
            </span>
          </span>
      </Link>
    </div>
  );
}

/* ---------- 4 · Refine drawer ---------- */

function Option({
  label,
  count,
  checked,
  onSelect,
  texture,
  swatch,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onSelect: () => void;
  texture?: string;
  swatch?: string;
}) {
  const disabled = count === 0 && !checked;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && onSelect()}
      className={`flex min-h-12 w-full items-center gap-3 rounded-[3px] border px-3 py-2 text-left transition duration-300 ease-(--ease-out-soft) ${
        checked ? "border-gold bg-gold-soft text-ink" : disabled ? "cursor-not-allowed border-line text-muted opacity-50" : "cursor-pointer border-line bg-surface text-body hover:border-mineral/60"
      }`}
    >
      {(texture || swatch) && (
        <span className="relative size-7 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10" style={{ background: swatch }} aria-hidden>
          {texture && <Image src={texture} alt="" fill sizes="28px" className="object-cover" />}
        </span>
      )}
      <span className="t-label min-w-0 flex-1 text-[0.8125rem] leading-tight">{label}</span>
      {count !== undefined && <span className={`t-label text-xs tabular-nums ${checked ? "font-semibold text-gold-deep" : "text-muted"}`}>{count}</span>}
    </button>
  );
}

function DrawerSection({ title, children, cols = 1 }: { title: string; children: React.ReactNode; cols?: 1 | 2 }) {
  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="t-overline float-left mb-3 w-full text-xs tracking-[0.16em] text-muted uppercase">{title}</legend>
      <div role="radiogroup" aria-label={title} className={`clear-both grid gap-2 ${cols === 2 ? "grid-cols-2" : ""}`}>
        {children}
      </div>
    </fieldset>
  );
}

function RefineDrawer({
  universe,
  initial,
  closing,
  onApply,
  onClose,
}: {
  universe: Product[];
  initial: Filters;
  closing: boolean;
  onApply: (f: Filters) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<Filters>(initial);
  const set = (patch: Partial<Filters>) => setDraft(d => ({ ...d, ...patch }));
  const countWith = (d: Filters, patch: Partial<Filters>) => countIn(universe, d, patch);
  const total = countWith(draft, {});

  // lock page scroll while the drawer is open
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  return (
    <dialog
      ref={el => {
        if (el && !el.open) {
          el.showModal();
          el.querySelector<HTMLElement>("[data-autofocus]")?.focus();
        }
      }}
      aria-labelledby="refine-title"
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-body backdrop:bg-transparent"
    >
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-night/55 backdrop-blur-[2px] ${closing ? "animate-[fadeOut_260ms_ease-in_both]" : "animate-[fadeIn_300ms_ease-out_both]"}`}
      />
      <div
        className={`absolute inset-y-0 right-0 flex w-full flex-col border-l-2 border-gold bg-bg shadow-2xl sm:w-[min(440px,92vw)] ${
          closing ? "animate-[drawerOut_260ms_ease-in_both]" : "animate-[drawerIn_480ms_var(--ease-out-soft)_both]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-mineral uppercase">Material discovery</p>
            <h2 id="refine-title" className="t-h3 text-ink">Refine designs</h2>
          </div>
          <button type="button" data-autofocus onClick={onClose} aria-label="Close refine designs" className="grid size-10 cursor-pointer place-items-center rounded-full bg-well text-ink transition hover:bg-gold">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          <DrawerSection title="Collection">
            <Option label="All collections" count={countWith(draft, { collection: "all" })} checked={draft.collection === "all"} onSelect={() => set({ collection: "all" })} />
            {COLLECTION_ORDER.map(id => (
              <Option
                key={id}
                label={COLLECTIONS[id].name}
                texture={collectionTexture(id)}
                count={countWith(draft, { collection: id })}
                checked={draft.collection === id}
                onSelect={() => set({ collection: id })}
              />
            ))}
          </DrawerSection>

          <DrawerSection title="Colour" cols={2}>
            <Option label="All colours" count={countWith(draft, { colour: "all" })} checked={draft.colour === "all"} onSelect={() => set({ colour: "all" })} />
            {FAMILY_ORDER.map(f => (
              <Option
                key={f}
                label={COLOUR_FAMILIES[f].label}
                texture={familyTexture(f)}
                swatch={COLOUR_FAMILIES[f].swatch}
                count={countWith(draft, { colour: f })}
                checked={draft.colour === f}
                onSelect={() => set({ colour: f })}
              />
            ))}
          </DrawerSection>

          <DrawerSection title="Finish" cols={2}>
            <Option label="All finishes" count={countWith(draft, { finish: "all" })} checked={draft.finish === "all"} onSelect={() => set({ finish: "all" })} />
            {FINISHES.map(fin => (
              <Option key={fin} label={fin} count={countWith(draft, { finish: fin })} checked={draft.finish === fin} onSelect={() => set({ finish: fin })} />
            ))}
          </DrawerSection>

          <DrawerSection title="Dimensions" cols={2}>
            <Option label="All sizes" count={countWith(draft, { size: "all" })} checked={draft.size === "all"} onSelect={() => set({ size: "all" })} />
            {DIMENSIONS.map(s => (
              <Option key={s} label={s} count={countWith(draft, { size: s })} checked={draft.size === s} onSelect={() => set({ size: s })} />
            ))}
          </DrawerSection>

          <DrawerSection title="Sort by" cols={2}>
            {(Object.keys(SORTS) as Sort[]).map(s => (
              <Option key={s} label={SORTS[s]} checked={draft.sort === s} onSelect={() => set({ sort: s })} />
            ))}
          </DrawerSection>
        </div>

        <div className="flex gap-3 border-t border-line bg-surface px-5 py-4 sm:px-6">
          <button type="button" onClick={() => setDraft(DEFAULTS)} className="btn btn-outline !px-4">
            <RotateCcw /> Reset
          </button>
          <button type="button" onClick={() => onApply(draft)} className="btn flex-1 whitespace-nowrap">
            Apply filters · {total}
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ---------- Material Discovery ---------- */

const CLOSE_MS = 260;

/**
 * The featured composition adapts to the number of designs, so no slot is ever empty:
 *   1 → one large image · 2 → two side by side · 3 → one large + two stacked · 4 → 2 × 2
 *   5+ → one large + four (2 × 2), then the rest in rows of up to four, balanced so the last row is never a lone card.
 */
function DesignGrid({ designs, onImageError }: { designs: Product[]; onImageError: (slug: string) => void }) {
  const n = designs.length;
  const slot = (p: Product, i: number, className: string, featured = false) => (
    <Slot key={i} product={p} index={i} featured={featured} onImageError={onImageError} className={className} />
  );

  if (n === 1) return <div className="mt-6">{slot(designs[0], 0, "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]", true)}</div>;

  if (n === 2 || n === 4)
    return (
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {designs.map((p, i) => slot(p, i, n === 2 ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3] lg:aspect-[16/10]", i === 0))}
      </div>
    );

  // 3 or 5+: one featured design beside a stack of two (3) or a 2 × 2 (5+)
  const side = designs.slice(1, n === 3 ? 3 : SLOTS);
  const rest = designs.slice(1 + side.length);
  // balanced rows of up to four: e.g. 5 → 3 + 2, 6 → 3 + 3, 7 → 4 + 3
  const rows: Product[][] = [];
  if (rest.length) {
    const count = Math.ceil(rest.length / 4);
    const base = Math.floor(rest.length / count);
    let extra = rest.length % count;
    for (let i = 0; i < rest.length; ) {
      const size = base + (extra-- > 0 ? 1 : 0);
      rows.push(rest.slice(i, i + size));
      i += size;
    }
  }
  const SPAN = ["", "lg:col-span-12", "lg:col-span-6", "lg:col-span-4", "lg:col-span-3"];
  const restStart = 1 + side.length;

  return (
    <>
      <div className="mt-6 grid gap-3 sm:gap-4 lg:h-[clamp(520px,44vw,640px)] lg:grid-cols-12">
        {slot(designs[0], 0, "aspect-[4/3] sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto", true)}
        <div className={`grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-5 lg:grid-rows-2 ${side.length === 2 ? "lg:grid-cols-1" : ""}`}>
          {side.map((p, i) => slot(p, i + 1, "aspect-[4/3] lg:aspect-auto"))}
        </div>
      </div>
      {rows.length > 0 && (
        <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {rows.flatMap((row, r) => {
            const before = rows.slice(0, r).reduce((t, x) => t + x.length, 0);
            return row.map((p, i) => {
              const k = restStart + before + i;
              // tablet (2 columns): an odd last card spans the row instead of leaving a gap
              const lone = k === n - 1 && rest.length % 2 === 1 ? "sm:col-span-2" : "";
              return slot(p, k, `aspect-[4/3] ${SPAN[row.length]} ${lone}`);
            });
          })}
        </div>
      )}
    </>
  );
}

export default function MaterialDiscovery({ featured }: { featured: FeaturedSelection }) {
  const [f, setF] = useState<Filters>(DEFAULTS);
  const [drawer, setDrawer] = useState<"open" | "closing" | null>(null);
  const patch = (p: Partial<Filters>) => setF(prev => ({ ...prev, ...p }));

  // Admin-curated products, in the admin's order. "All" interleaves the collections (I1, M1, I2, M2 …).
  const curated = useMemo(() => {
    const by = Object.fromEntries(
      COLLECTION_ORDER.map(id => [id, (featured[id] ?? []).map(productBySlug).filter((p): p is Product => !!p && p.collectionId === id)]),
    ) as Record<CollectionId, Product[]>;
    const all: Product[] = [];
    const longest = Math.max(0, ...COLLECTION_ORDER.map(id => by[id].length));
    for (let i = 0; i < longest; i++) for (const id of COLLECTION_ORDER) if (by[id][i]) all.push(by[id][i]);
    return { by, all };
  }, [featured]);
  // designs whose photo failed to load in this browser are left out — never shown as blank cards
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const markFailed = (slug: string) => setFailed(prev => (prev.has(slug) ? prev : new Set(prev).add(slug)));
  const usable = (p: Product) => Boolean(p.images.room) && !failed.has(p.slug);
  const pool = curated.all.filter(usable);
  const countWith = (ff: Filters, p: Partial<Filters>) => countIn(pool, ff, p);
  const results = sortProducts(pool.filter(p => matches(p, f)), f.sort);
  const visible = useVisibleProducts();
  const catalogueCount = visible.filter(p => matches(p, f)).length; // every website-visible design behind "Browse all"
  const colourIndex = f.colour === "all" ? -1 : FAMILY_ORDER.indexOf(f.colour);
  const advanced = [f.finish !== "all" && f.finish, f.size !== "all" && f.size, f.sort !== "featured" && SORTS[f.sort]].filter(Boolean) as string[];
  const isDefault = JSON.stringify(f) === JSON.stringify(DEFAULTS);

  // Explorer link: same params /products understands. A finish that belongs to exactly one collection maps to it.
  const exploreHref = (() => {
    const q = new URLSearchParams();
    let coll = f.collection;
    if (coll === "all" && f.finish !== "all") {
      const owners = COLLECTION_ORDER.filter(id => visible.some(p => p.collectionId === id && p.finish === f.finish));
      if (owners.length === 1) coll = owners[0];
    }
    q.set("collection", coll); // "all" opens every design
    if (f.colour !== "all") q.set("colour", f.colour);
    if (f.sort !== "featured") q.set("sort", f.sort);
    const s = q.toString();
    return `/products${s ? `?${s}` : ""}`; // "Browse all" opens the Collection Explorer
  })();

  const closeDrawer = () => {
    setDrawer("closing");
    window.setTimeout(() => setDrawer(null), CLOSE_MS);
  };

  const scopeLabel = f.collection === "all" ? "all collections" : COLLECTIONS[f.collection].name;

  return (
    <div className="mt-8">
      {/* 1 · Collection panels */}
      <div
        role="radiogroup"
        aria-label="Collection"
        className="-mx-5 grid snap-x auto-cols-[78%] grid-flow-col gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid-flow-row sm:grid-cols-3 lg:grid-cols-[1fr_1fr_0.72fr] sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {COLLECTION_ORDER.map((id, i) => {
          const c = COLLECTIONS[id];
          return (
            <CollectionPanel
              key={id}
              number={String(i + 1).padStart(2, "0")}
              name={c.name}
              meta={`${c.finish}${c.thickness ? ` · ${c.thickness}` : ""} · ${c.size}`}
              total={curated.by[id].filter(usable).length}
              inColour={f.colour === "all" ? null : `${countWith(f, { collection: id })} in ${COLOUR_FAMILIES[f.colour].label}`}
              textures={[collectionImage(id)]}
              active={f.collection === id}
              onSelect={() => patch({ collection: f.collection === id ? "all" : id })}
            />
          );
        })}
        <CollectionPanel
          number="01 + 02"
          name="All collections"
          meta="Glossy & matt"
          total={pool.length}
          inColour={f.colour === "all" ? null : `${countWith(f, { collection: "all" })} in ${COLOUR_FAMILIES[f.colour].label}`}
          textures={COLLECTION_ORDER.map(collectionImage)}
          active={f.collection === "all"}
          onSelect={() => patch({ collection: "all" })}
          className="order-first sm:order-none"
        />
      </div>

      {/* 2 · Material spectrum + information area */}
      <div className="mt-5 grid gap-5 rounded-[4px] border border-line bg-surface p-4 sm:p-6 lg:grid-cols-[1fr_18rem] lg:gap-8">
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">Material spectrum</p>
            <p className="t-label hidden text-xs text-muted sm:block">Light → dark · 10 measured colour families</p>
          </div>
          <div className="-mx-4 mt-2 overflow-x-auto px-4 pt-3 pb-9 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:overflow-visible md:px-0 md:pt-14 md:-mt-8">
            <div className="relative min-w-[600px]">
              <div role="radiogroup" aria-label="Colour family" className="flex h-14 rounded-[3px] shadow-[0_1px_0_rgb(255_255_255/0.6),0_8px_20px_-14px_rgb(30_46_40/0.5)] ring-1 ring-black/10 sm:h-16">
                {FAMILY_ORDER.map((fam, i) => (
                  <SpectrumSegment
                    key={fam}
                    family={fam}
                    index={i}
                    count={countWith(f, { colour: fam })}
                    active={f.colour === fam}
                    onSelect={() => patch({ colour: f.colour === fam ? "all" : fam })}
                  />
                ))}
              </div>
              {/* active indicator: spans the whole spectrum for "all", glides to the chosen segment */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-1.5 -bottom-1.5 z-20 rounded-[4px] border-2 border-gold shadow-[0_0_0_3px_rgb(201_168_107/0.18)] transition-[left,width] duration-[650ms] ease-(--ease-out-soft)"
                style={{ left: colourIndex < 0 ? "-4px" : `calc(${colourIndex * 10}% - 3px)`, width: colourIndex < 0 ? "calc(100% + 8px)" : "calc(10% + 6px)" }}
              >
                <span
                  className={`absolute top-full left-1/2 mt-1 -translate-x-1/2 border-x-[6px] border-b-[7px] border-x-transparent border-b-gold transition-opacity duration-300 ${
                    colourIndex < 0 ? "opacity-0" : "opacity-100"
                  }`}
                />
              </span>
            </div>
          </div>
        </div>

        {/* information area */}
        <div className="flex flex-col justify-between gap-4 border-t border-line pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div key={`${f.colour}-${f.collection}`} className="flex items-start gap-4 animate-[stageText_450ms_var(--ease-out-soft)_both]" aria-live="polite">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10" aria-hidden>
              {f.colour === "all" ? (
                <span className="absolute inset-0 flex">
                  {FAMILY_ORDER.map(fam => (
                    <span key={fam} className="flex-1" style={{ background: COLOUR_FAMILIES[fam].swatch }} />
                  ))}
                </span>
              ) : (
                <Image src={familyTexture(f.colour) ?? ""} alt="" fill sizes="56px" className="object-cover" />
              )}
            </span>
            <div className="min-w-0">
              <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-mineral uppercase">Selected material</p>
              <p className="t-h3 text-ink">{f.colour === "all" ? "Full spectrum" : COLOUR_FAMILIES[f.colour].label}</p>
              <p className="t-label mt-1 text-xs text-muted">
                <span className="font-semibold text-ink">{results.length}</span> curated design{results.length === 1 ? "" : "s"} in {scopeLabel}
                {advanced.length > 0 && <> · {advanced.join(" · ")}</>}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer("open")}
              aria-haspopup="dialog"
              className="t-label group/ref relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-dark px-4 py-3 text-sm font-semibold text-on-dark transition duration-300 hover:bg-mineral"
            >
              <SlidersHorizontal className="size-4 text-gold transition-transform duration-500 group-hover/ref:rotate-90" />
              Refine designs
              {advanced.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-gold text-xs text-ink">{advanced.length}</span>}
            </button>
            {!isDefault && (
              <button
                type="button"
                onClick={() => setF(DEFAULTS)}
                className="t-label flex cursor-pointer items-center gap-1.5 px-1 text-xs font-semibold text-mineral transition hover:text-ink"
              >
                <RotateCcw className="size-3.5" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3 · Editorial composition — built only from designs with a photo, and shaped by how many there are */}
      {results.length > 0 && <DesignGrid designs={results} onImageError={markFailed} />}

      {results.length === 0 ? (
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="t-sub">{pool.length === 0 ? "Featured designs are being curated" : "No curated designs match this material selection"}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {!isDefault && (
              <button type="button" onClick={() => setF(DEFAULTS)} className="btn btn-outline">
                <RotateCcw /> Reset selection
              </button>
            )}
            <Link prefetch={false} href={exploreHref} className="btn">
              Browse all {catalogueCount} designs <ArrowRight />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
          <p className="t-label text-sm text-muted">
            Showing <span className="font-semibold text-ink">{results.length}</span> curated design{results.length === 1 ? "" : "s"}
          </p>
          <Link prefetch={false} href={exploreHref} className="link">
            Browse all {catalogueCount} designs <ArrowRight />
          </Link>
        </div>
      )}

      {drawer && (
        <RefineDrawer
          universe={pool}
          initial={f}
          closing={drawer === "closing"}
          onClose={closeDrawer}
          onApply={next => {
            setF(next);
            closeDrawer();
          }}
        />
      )}
    </div>
  );
}
