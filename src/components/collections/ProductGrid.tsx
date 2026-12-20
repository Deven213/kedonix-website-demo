"use client";

import { ChevronDown, Search, X } from "lucide-react";
import { COLOUR_FAMILIES, type ColourFamily, type Product } from "@/data/site";
import { SORTS, type Sort } from "@/lib/filters";
import ProductCard from "../ProductCard";

const FAMILY_KEYS = Object.keys(COLOUR_FAMILIES) as ColourFamily[];
const ALL_SWATCH = `conic-gradient(${FAMILY_KEYS.map(f => COLOUR_FAMILIES[f].swatch).join(",")},${COLOUR_FAMILIES.white.swatch})`;

export type ColourKey = ColourFamily | "all";

/** Screen 2, below the banner — only the selected collection's designs, with search, sort and colour */
export default function ProductGrid({
  scopeName,
  inScope,
  results,
  pending,
  query,
  onQuery,
  sort,
  onSort,
  colour,
  onColour,
  onClear,
  onQuickView,
  gridKey,
}: {
  scopeName: string;
  /** every design of the selected collection (before search / colour) */
  inScope: Product[];
  /** what the grid shows (deferred copy of the filtered, sorted list) */
  results: Product[];
  pending: boolean;
  query: string;
  onQuery: (q: string) => void;
  sort: Sort;
  onSort: (s: Sort) => void;
  colour: ColourKey;
  onColour: (c: ColourKey) => void;
  onClear: () => void;
  onQuickView: (p: Product) => void;
  gridKey: string;
}) {
  const families = FAMILY_KEYS.map(f => ({ f, n: inScope.filter(p => p.family === f).length })).filter(x => x.n > 0 || colour === x.f);
  const filtered = colour !== "all" || query.trim() !== "";

  return (
    <section aria-labelledby="kx-products-h" className="mt-14 sm:mt-16">
      <div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">{scopeName}</p>
          <h2 id="kx-products-h" className="t-h2 text-ink">
            Explore Our Products
          </h2>
        </div>
        <p className="t-label text-sm text-muted" aria-live="polite">
          Showing <span className="font-serif text-xl font-medium text-ink">{results.length}</span> of {inScope.length}{" "}
          {inScope.length === 1 ? "design" : "designs"}
          {pending && (
            <span role="status" className="ml-2 inline-flex items-center gap-1.5 text-xs">
              <span aria-hidden className="size-3 animate-spin rounded-full border-2 border-gold border-t-transparent" /> Updating…
            </span>
          )}
        </p>
      </div>

      {/* toolbar */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search by design name or model code</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input type="search" value={query} onChange={e => onQuery(e.target.value)} placeholder="Search by design name" className="field !py-2.5 !pl-10" />
        </label>
        <div className="flex gap-3">
          <label className="relative block min-w-0 flex-1 lg:flex-none">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={e => onSort(e.target.value as Sort)} className="field w-full cursor-pointer appearance-none !py-2.5 !pr-9 !pl-3.5 lg:w-48">
              {(Object.keys(SORTS) as Sort[]).map(s => (
                <option key={s} value={s}>
                  {SORTS[s]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
          </label>
          <button type="button" onClick={onClear} disabled={!filtered} className="btn btn-outline btn-sm shrink-0 !py-2.5 disabled:cursor-not-allowed disabled:opacity-40">
            <X className="size-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* colour families present in this collection */}
      {families.length > 1 && (
        <div role="radiogroup" aria-label="Colour family" className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:thin] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Chip label="All colours" background={ALL_SWATCH} count={inScope.length} active={colour === "all"} onSelect={() => onColour("all")} />
          {families.map(({ f, n }) => (
            <Chip key={f} label={COLOUR_FAMILIES[f].label} background={COLOUR_FAMILIES[f].swatch} count={n} active={colour === f} onSelect={() => onColour(colour === f ? "all" : f)} />
          ))}
        </div>
      )}

      {results.length > 0 ? (
        <div
          key={gridKey}
          aria-busy={pending}
          className={`mt-7 grid grid-cols-1 gap-5 transition-opacity duration-300 min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${pending ? "opacity-60" : ""}`}
        >
          {results.map((p, i) => (
            <ProductCard
              key={p.slug}
              product={p}
              variant="catalogue"
              priority={i < 4}
              onQuickView={onQuickView}
              className="motion-safe:animate-[tileIn_560ms_var(--ease-out-soft)_both]"
              style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 grid place-items-center gap-3 rounded-[10px] border border-line bg-surface px-6 py-16 text-center">
          <p className="t-sub">No designs match</p>
          <p className="max-w-[44ch] text-muted">
            {colour !== "all" ? `${scopeName} has no ${COLOUR_FAMILIES[colour].label} designs matching this search.` : "Try another name or clear the search."}
          </p>
          <button type="button" className="btn mt-2" onClick={onClear}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

function Chip({ label, background, count, active, onSelect }: { label: string; background: string; count: number; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      aria-label={`${label}, ${count} design${count === 1 ? "" : "s"}`}
      onClick={onSelect}
      className={`t-label flex shrink-0 cursor-pointer items-center gap-2 rounded-full py-1.5 pr-2 pl-1.5 text-xs whitespace-nowrap transition ${
        active ? "bg-dark font-semibold text-on-dark ring-1 ring-dark" : "bg-surface text-ink ring-1 ring-line hover:ring-gold"
      }`}
    >
      <span aria-hidden className="size-5 rounded-full ring-1 ring-black/10" style={{ background }} />
      {label}
      <span className={`rounded-full px-1.5 text-xs leading-4 font-semibold tabular-nums ${active ? "bg-gold text-ink" : "bg-well text-muted"}`}>{count}</span>
    </button>
  );
}
