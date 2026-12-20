"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, LayoutGrid, MessageSquareQuote, Search, X } from "lucide-react";
import {
  SANITARY_CATEGORIES,
  SANITARY_CATEGORY_ORDER,
  formatDims,
  isSanitaryCategory,
  sanitaryById,
  sanitaryIn,
  type SanitaryCategoryId,
  type SanitaryProduct,
} from "@/data/sanitaryware";
import SanitaryQuickView from "./SanitaryQuickView";

type Sort = "featured" | "name" | "code";
const SORTS: { key: Sort; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "name", label: "Name (A–Z)" },
  { key: "code", label: "Model code" },
];

// features the catalogue states per product; a filter is offered only when it splits the current category
const FEATURES: { key: string; label: string; test: (p: SanitaryProduct) => boolean }[] = [
  { key: "rimless", label: "Rimless", test: p => p.features.includes("Rimless") },
  { key: "jet", label: "Integrated jet spray", test: p => p.features.includes("Integrated jet spray") },
  { key: "siphonic", label: "Siphonic flushing", test: p => /siphonic/i.test(p.flushing ?? "") },
  { key: "washdown", label: "Washdown flushing", test: p => /washdown/i.test(p.flushing ?? "") },
];


/**
 * Sanitaryware discovery: an overview of the 10 categories as visual cards; choosing one opens its own browsing
 * area (banner, toolbar with search / feature filters / sort, product grid) and a quick-preview drawer.
 * Category and search are kept in the URL (?category=…&q=…), so header and page links open the right view.
 */
export default function SanitaryExplorer() {
  const params = useSearchParams();
  const urlCategory = params.get("category");
  const [category, setCategory] = useState<SanitaryCategoryId | null>(isSanitaryCategory(urlCategory) ? urlCategory : null);
  const [lastCategory, setLastCategory] = useState<SanitaryCategoryId | null>(null);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [features, setFeatures] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("featured");
  const [preview, setPreview] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // follow category links elsewhere on the page / in the header (they change ?category=)
  const [seenUrl, setSeenUrl] = useState(urlCategory);
  if (urlCategory !== seenUrl) {
    setSeenUrl(urlCategory);
    if (isSanitaryCategory(urlCategory)) setCategory(urlCategory);
  }

  useEffect(() => {
    const q = new URLSearchParams();
    if (category) q.set("category", category);
    if (category && query.trim()) q.set("q", query.trim());
    const s = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [category, query]);

  const choose = (c: SanitaryCategoryId | null) => {
    if (category) setLastCategory(category);
    setCategory(c);
    setQuery("");
    setFeatures([]);
    setSort("featured");
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // ---- category view data (everything derives from the curated catalogue products) ----
  const inCategory = category ? sanitaryIn(category) : [];
  const featureOptions = FEATURES.filter(f => {
    const n = inCategory.filter(f.test).length;
    return n > 0 && n < inCategory.length;
  });
  const activeFeatures = features.filter(k => featureOptions.some(f => f.key === k));
  const t = query.trim().toLowerCase();
  const results = inCategory
    .filter(p => activeFeatures.every(k => FEATURES.find(f => f.key === k)!.test(p)))
    .filter(p => !t || [p.name, p.code, formatDims(p.dimensions), p.flushing].filter(Boolean).some(v => v!.toLowerCase().includes(t)))
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : sort === "code" ? a.code.localeCompare(b.code, undefined, { numeric: true }) : a.order - b.order));
  const filtered = !!(t || activeFeatures.length);
  const clear = () => {
    setQuery("");
    setFeatures([]);
  };

  const open = (id: string) => {
    setClosing(false);
    setPreview(id);
  };
  const close = () => {
    setClosing(true);
    window.setTimeout(() => {
      setPreview(null);
      setClosing(false);
    }, 260);
  };
  const previewProduct = preview ? sanitaryById(preview) : undefined;
  const idx = previewProduct ? results.findIndex(p => p.id === preview) : -1;

  return (
    <div ref={top} className="scroll-mt-[calc(var(--header-h)+16px)]">
      {!category ? (
        /* ---------- overview: 10 visual category cards ---------- */
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {SANITARY_CATEGORY_ORDER.map((id, i) => (
            <li key={id} className="animate-[fadeIn_600ms_var(--ease-out-soft)_both]" style={{ animationDelay: `${i * 45}ms` }}>
              <CategoryCard id={id} index={i} selected={lastCategory === id} onSelect={() => choose(id)} />
            </li>
          ))}
        </ul>
      ) : (
        /* ---------- category view ---------- */
        <div key={category} className="animate-[fadeIn_450ms_var(--ease-out-soft)_both]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Sanitaryware categories" className="t-label flex items-center gap-2 text-sm text-muted">
              <button type="button" onClick={() => choose(null)} className="inline-flex cursor-pointer items-center gap-1.5 text-mineral transition hover:text-ink">
                <ArrowLeft className="size-4" /> All categories
              </button>
              <span aria-hidden>/</span>
              <span className="text-ink" aria-current="page">{SANITARY_CATEGORIES[category].name}</span>
            </nav>
            <CategorySwitcher current={category} onSelect={choose} />
          </div>

          <CategoryBanner id={category} />

          {/* toolbar */}
          <div className="mt-8 grid gap-4 border-y border-line py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <label className="relative block w-full sm:w-72">
                <span className="sr-only">Search by product name or model code</span>
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search name or model code"
                  className="w-full rounded-[3px] border border-line bg-surface py-2.5 pr-3 pl-9 text-[0.9375rem] outline-none transition focus:border-mineral"
                />
              </label>

              {featureOptions.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {featureOptions.map(f => {
                    const on = activeFeatures.includes(f.key);
                    return (
                      <label key={f.key} className="t-label font-semibold flex cursor-pointer items-center gap-2 text-[0.8125rem] text-ink select-none">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => setFeatures(fs => (on ? fs.filter(x => x !== f.key) : [...fs, f.key]))}
                          className="size-4 cursor-pointer accent-[var(--color-mineral)]"
                        />
                        {f.label}
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <label className="t-label flex items-center gap-2 text-xs text-muted">
                <span className="tracking-[0.16em] uppercase">Sort</span>
                <span className="relative">
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value as Sort)}
                    className="cursor-pointer appearance-none rounded-[3px] border border-line bg-surface py-2 pr-8 pl-3 text-[0.8125rem] text-ink outline-none focus:border-mineral"
                  >
                    {SORTS.map(s => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted" aria-hidden />
                </span>
              </label>
            </div>
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-4">
            <p className="t-label text-muted" aria-live="polite">
              <span className="text-ink tabular-nums">{results.length}</span> of {inCategory.length} {inCategory.length === 1 ? "product" : "products"}
            </p>
            {filtered && (
              <button type="button" onClick={clear} className="t-label font-semibold inline-flex cursor-pointer items-center gap-1 text-xs text-mineral hover:text-ink">
                <X className="size-3.5" /> Clear filters
              </button>
            )}
          </div>

          {results.length ? (
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 min-[440px]:grid-cols-2 lg:grid-cols-4">
              {results.map((p, i) => (
                <li key={p.id} className="animate-[fadeIn_450ms_var(--ease-out-soft)_both]" style={{ animationDelay: `${Math.min(i, 8) * 35}ms` }}>
                  <ProductTile product={p} onPreview={() => open(p.id)} priority={i < 4} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 border border-dashed border-line p-10 text-center">
              <p className="t-h3">No products match these filters</p>
              <button type="button" onClick={clear} className="link mt-3">Clear filters</button>
            </div>
          )}
        </div>
      )}

      {previewProduct && (
        <SanitaryQuickView
          product={previewProduct}
          closing={closing}
          onClose={close}
          position={idx >= 0 ? `${idx + 1} of ${results.length}` : undefined}
          onPrev={idx > 0 ? () => setPreview(results[idx - 1].id) : undefined}
          onNext={idx >= 0 && idx < results.length - 1 ? () => setPreview(results[idx + 1].id) : undefined}
        />
      )}
    </div>
  );
}

function CategoryCard({ id, index, selected, onSelect }: { id: SanitaryCategoryId; index: number; selected: boolean; onSelect: () => void }) {
  const c = SANITARY_CATEGORIES[id];
  const cover = sanitaryById(c.cover);
  const count = sanitaryIn(id).length;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${c.name}: ${count} products — explore collection`}
      className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[4px] border bg-white text-left transition duration-500 ease-(--ease-out-soft) hover:-translate-y-1 hover:shadow-[0_30px_55px_-32px_rgb(30_46_40/0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        selected ? "border-ink ring-1 ring-ink" : "border-line hover:border-gold/60"
      }`}
    >
      <div className="relative aspect-[4/5] w-full bg-white">
        {cover && (
          <Image
            src={cover.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-contain p-[14%] transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.07]"
          />
        )}
        <span className="absolute top-3 left-3.5 font-serif text-sm text-gold-deep tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        {selected && <span className="t-overline absolute top-3 right-3 bg-ink px-2 py-0.5 text-[0.6875rem] tracking-[0.16em] text-on-dark uppercase">Last viewed</span>}
      </div>
      <span className="flex flex-1 flex-col justify-between gap-3 border-t border-line px-4 pt-3.5 pb-4">
        <span>
          <span className="t-h4 block text-ink">{c.name}</span>
          <span className="t-label mt-1 block text-xs text-muted tabular-nums">
            {count} {count === 1 ? "product" : "products"}
          </span>
        </span>
        <span className="t-label inline-flex items-center gap-1.5 text-xs font-semibold text-mineral">
          Explore collection <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
}

function CategoryBanner({ id }: { id: SanitaryCategoryId }) {
  const c = SANITARY_CATEGORIES[id];
  const items = sanitaryIn(id);
  const lead = sanitaryById(c.cover) ?? items[0];
  const others = items.filter(p => p.id !== lead.id).slice(0, 2);
  return (
    <section aria-labelledby="sw-cat-title" className="surface-dark mt-5 grid overflow-hidden rounded-[4px] md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10">
        <p className="eyebrow !text-brass">Sanitaryware collection</p>
        <h3 id="sw-cat-title" className="t-h2">{c.name}</h3>
        <p className="mt-3 max-w-[48ch] text-on-dark-muted">{c.text}</p>
        <p className="t-label mt-6 flex items-baseline gap-2 text-on-dark">
          <span className="font-serif text-3xl text-gold tabular-nums">{items.length}</span>
          <span className="text-xs tracking-[0.16em] text-on-dark-muted uppercase">{items.length === 1 ? "product" : "products"} available</span>
        </p>
      </div>
      <div className="relative grid min-h-[220px] grid-cols-3 grid-rows-2 gap-2 bg-white/[0.03] p-4 sm:min-h-[280px] sm:gap-3 sm:p-6">
        <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[3px] bg-white">
          <Image src={lead.image} alt={`${lead.name} — ${c.name}`} fill sizes="(min-width: 768px) 30vw, 66vw" className="object-contain p-[10%] animate-[heroIn_700ms_var(--ease-out-soft)_both]" />
        </div>
        {others.map((p, i) => (
          <div key={p.id} className={`relative overflow-hidden rounded-[3px] bg-white ${others.length === 1 ? "row-span-2" : ""}`} style={{ animationDelay: `${120 + i * 80}ms` }}>
            <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 15vw, 33vw" className="object-contain p-[12%] animate-[fadeIn_600ms_var(--ease-out-soft)_both]" />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Compact category switcher (popover) used once a category is open */
function CategorySwitcher({ current, onSelect }: { current: SanitaryCategoryId; onSelect: (c: SanitaryCategoryId) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(o => !o)}
        className="t-label font-semibold inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-line bg-surface px-3.5 py-2 text-[0.8125rem] text-ink transition hover:border-ink/40"
      >
        <LayoutGrid className="size-4 text-mineral" /> Switch category
        <ChevronDown className={`size-3.5 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute left-0 z-30 mt-2 grid w-[min(calc(100vw-40px),420px)] grid-cols-2 sm:right-0 sm:left-auto gap-1 rounded-[4px] border border-line bg-surface p-2 shadow-[0_24px_48px_-24px_rgb(30_46_40/0.45)] animate-[fadeIn_200ms_ease-out_both]">
          {SANITARY_CATEGORY_ORDER.map(id => {
            const cover = sanitaryById(SANITARY_CATEGORIES[id].cover);
            const on = id === current;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-current={on ? "true" : undefined}
                  onClick={() => {
                    setOpen(false);
                    onSelect(id);
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[3px] p-1.5 text-left transition ${on ? "bg-ink text-on-dark" : "hover:bg-bg-alt"}`}
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-[2px] bg-white">
                    {cover && <Image src={cover.image} alt="" fill sizes="40px" className="object-contain p-1" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.8125rem] font-semibold">{SANITARY_CATEGORIES[id].name}</span>
                    <span className={`block text-xs ${on ? "text-on-dark-muted" : "text-muted"}`}>{sanitaryIn(id).length} products</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ProductTile({ product: p, onPreview, priority }: { product: SanitaryProduct; onPreview: () => void; priority: boolean }) {
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Preview ${p.name} ${p.code}`}
        className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[4px] border border-line bg-white transition duration-500 ease-(--ease-out-soft) group-hover:border-gold/60 group-hover:shadow-[0_26px_48px_-30px_rgb(30_46_40/0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <Image
          src={p.image}
          alt={`${p.name} ${p.code}`}
          fill
          preload={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 440px) 50vw, 100vw"
          className={`object-contain p-[10%] transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.04] ${p.drawing ? "[@media(hover:hover)]:group-hover:opacity-0" : ""}`}
        />
        {p.drawing && (
          <Image
            src={p.drawing}
            alt=""
            aria-hidden
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 440px) 50vw, 100vw"
            className="object-contain p-[10%] opacity-0 transition duration-700 ease-(--ease-out-soft) [@media(hover:hover)]:group-hover:opacity-100"
          />
        )}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      </button>
      <div className="flex flex-1 flex-col pt-4">
        <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{SANITARY_CATEGORIES[p.category].name}</p>
        <h4 className="t-h4 mt-1 text-ink">{p.name}</h4>
        <dl className="t-dim mt-1.5 grid gap-0.5 text-muted">
          <div className="flex gap-1.5">
            <dt>Model</dt>
            <dd className="text-ink tabular-nums">{p.code}</dd>
          </div>
          {p.dimensions && (
            <div className="flex gap-1.5">
              <dt className="sr-only">Dimensions</dt>
              <dd className="tabular-nums">{formatDims(p.dimensions)}</dd>
            </div>
          )}
        </dl>
        <div className="mt-auto flex items-center gap-5 pt-4">
          <button type="button" onClick={onPreview} className="t-label inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-ink transition hover:text-mineral">
            View details <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
          <Link href={`/sanitaryware/${p.id}#enquiry`} className="t-label inline-flex items-center gap-1.5 text-xs font-semibold text-mineral transition hover:text-ink">
            <MessageSquareQuote className="size-3.5" /> Request quote
          </Link>
        </div>
      </div>
    </article>
  );
}
