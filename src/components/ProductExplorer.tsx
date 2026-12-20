"use client";

import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { COLLECTION_GROUPS, COLLECTIONS, COLOUR_FAMILIES, type CollectionId, type ColourFamily, type Product } from "@/data/site";
import { SORTS, sortProducts, type Sort } from "@/lib/filters";
import QuickView from "./QuickView";
import CollectionOverview from "./collections/CollectionOverview";
import CollectionBreadcrumb from "./collections/CollectionBreadcrumb";
import SelectedCollectionHero from "./collections/SelectedCollectionHero";
import ProductGrid, { type ColourKey } from "./collections/ProductGrid";
import CollectionRail from "./collections/CollectionRail";
import { viewFromParams, viewKey, viewParams, viewScope, type View } from "./collections/shared";

const CLOSE_MS = 260;
const parseColour = (c: string | null): ColourKey => (c && c in COLOUR_FAMILIES ? (c as ColourFamily) : "all");
const parseSort = (s: string | null): Sort => (s && s in SORTS ? (s as Sort) : "featured");

type Props = {
  /**
   * The dataset this explorer shows — and the only one it ever sees: the published selection
   * (≤ 10 designs per series). Every count derives from it.
   */
  products: Product[];
  /** shown when the dataset is empty (e.g. nothing published yet) */
  emptyText?: string;
  /** off inside the admin preview: selection is then kept locally instead of in the URL */
  syncUrl?: boolean;
  /** shown instead of the explorer when the products could not be loaded */
  error?: string;
  /** "h1" when the explorer opens the page */
  collectionsHeading?: "h1" | "h2";
};

/**
 * Porcelain Tiles explorer with two screens:
 *   1. CollectionOverview — collection cards only (no products)
 *   2. selected collection — CollectionBreadcrumb, SelectedCollectionHero, then ProductGrid with only its designs
 * The URL holds the selection (?collection= / ?group=), so refresh, back and forward work; choosing a
 * collection pushes a history entry, filtering (search, colour, sort) replaces the current one.
 */
export default function ProductExplorer(props: Props) {
  const params = useSearchParams();
  return <ExplorerView {...props} params={params} />;
}

const NO_PARAMS = new URLSearchParams();

/**
 * The explorer's opening screen (all collections) without reading the URL. Reading search params makes Next.js
 * render the explorer only in the browser, so /products uses this as the Suspense fallback: the first HTML that
 * search engines receive then has the H1, the collection cards and their links. The URL-aware explorer replaces
 * it on load (identical markup when the URL has no ?collection=).
 */
export function ProductExplorerDefault(props: Props) {
  return <ExplorerView {...props} syncUrl={false} params={NO_PARAMS} />;
}

function ExplorerView({ products, emptyText, syncUrl = true, error, collectionsHeading = "h2", params }: Props & { params: URLSearchParams }) {
  const [localView, setLocalView] = useState<View>({ kind: "overview" });
  const view: View = syncUrl ? viewFromParams(params) : localView;

  const [query, setQuery] = useState(() => (syncUrl ? (params.get("q") ?? "") : ""));
  const [colour, setColour] = useState<ColourKey>(() => (syncUrl ? parseColour(params.get("colour")) : "all"));
  const [sort, setSort] = useState<Sort>(() => (syncUrl ? parseSort(params.get("sort")) : "featured"));
  const [quick, setQuick] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);

  // a different collection (chosen here, or via back / forward): take the filters from its URL
  const key = viewKey(view);
  const [seenKey, setSeenKey] = useState(key);
  if (key !== seenKey) {
    setSeenKey(key);
    setQuery(syncUrl ? (params.get("q") ?? "") : "");
    setColour(syncUrl ? parseColour(params.get("colour")) : "all");
    setQuick(null);
  }

  // filters live in the current history entry (replace, not push)
  useEffect(() => {
    if (!syncUrl) return;
    const current = new URLSearchParams(window.location.search);
    const q = viewParams(viewFromParams(current));
    if (colour !== "all") q.set("colour", colour);
    if (query.trim()) q.set("q", query.trim());
    if (sort !== "featured") q.set("sort", sort);
    const s = q.toString();
    const next = `${window.location.pathname}${s ? `?${s}` : ""}`;
    if (next !== window.location.pathname + window.location.search) window.history.replaceState(window.history.state, "", next);
  }, [colour, query, sort, syncUrl]);

  /** open a screen: a new history entry, then bring the top of the explorer into view */
  const go = (v: View) => {
    if (syncUrl) {
      const q = viewParams(v);
      if (sort !== "featured") q.set("sort", sort);
      const s = q.toString();
      window.history.pushState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}`);
    } else {
      setLocalView(v);
    }
    window.setTimeout(() => {
      const el = document.getElementById("kx-explorer");
      if (el && el.getBoundingClientRect().top < 0)
        el.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 30);
  };

  const countOf = (id: CollectionId) => products.filter(p => p.collectionId === id).length;
  const scope = viewScope(view);
  const scopeKey = scope === null ? "all" : scope.join(",");
  const inScope = useMemo(
    () => (scopeKey === "all" ? products : products.filter(p => scopeKey.split(",").includes(p.collectionId))),
    [products, scopeKey],
  );
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = inScope.filter(
      p =>
        (colour === "all" || p.family === colour) &&
        (!q || [p.name, p.slug, p.collection, p.finish, p.size, p.style ?? "", COLOUR_FAMILIES[p.family].label].some(v => v.toLowerCase().includes(q))),
    );
    return sortProducts(list, sort);
  }, [inScope, colour, query, sort]);
  // the grid renders a deferred copy so typing and switching stay responsive
  const shown = useDeferredValue(results);
  const pending = shown !== results;

  // quick view
  const quickIndex = quick ? results.findIndex(p => p.slug === quick) : -1;
  const quickProduct = quick ? products.find(p => p.slug === quick) : undefined;
  const closeQuick = () => {
    setClosing(true);
    window.setTimeout(() => {
      setQuick(null);
      setClosing(false);
    }, CLOSE_MS);
  };

  if (error)
    return (
      <div role="alert" className="grid place-items-center gap-3 rounded-[10px] border border-error/30 bg-error-soft px-6 py-16 text-center">
        <p className="t-sub text-ink">We couldn&apos;t load the collections</p>
        <p className="max-w-[48ch] text-muted">{error}</p>
        <button type="button" className="btn mt-2" onClick={() => window.location.reload()}>
          Try again <ArrowRight />
        </button>
      </div>
    );

  if (products.length === 0)
    return (
      <div className="grid place-items-center gap-3 rounded-[10px] border border-line bg-surface px-6 py-16 text-center">
        <p className="t-sub">{emptyText ?? "No designs to show yet"}</p>
      </div>
    );

  const scopeName =
    view.kind === "collection" ? COLLECTIONS[view.id].name : view.kind === "group" ? COLLECTION_GROUPS[view.id].name : "All designs";

  return (
    <div id="kx-explorer">
      {view.kind === "overview" ? (
        <CollectionOverview
          headingAs={collectionsHeading}
          countOf={countOf}
          total={products.length}
          onOpenGroup={id => go({ kind: "group", id })}
          onOpenCollection={id => go({ kind: "collection", id })}
          onOpenAll={() => go({ kind: "all" })}
        />
      ) : (
        <>
          <CollectionBreadcrumb view={view} onNavigate={go} />
          <SelectedCollectionHero view={view} countOf={countOf} total={inScope.length} onNavigate={go} />
          <CollectionRail view={view} countOf={countOf} onNavigate={go} />
          <ProductGrid
            scopeName={scopeName}
            inScope={inScope}
            results={shown}
            pending={pending}
            query={query}
            onQuery={setQuery}
            sort={sort}
            onSort={setSort}
            colour={colour}
            onColour={setColour}
            onClear={() => {
              setQuery("");
              setColour("all");
            }}
            onQuickView={p => setQuick(p.slug)}
            gridKey={`${key}|${colour}|${sort}`}
          />
        </>
      )}

      {quickProduct && (
        <QuickView
          product={quickProduct}
          closing={closing}
          onClose={closeQuick}
          position={quickIndex >= 0 ? `${quickIndex + 1} of ${results.length}` : undefined}
          onPrev={quickIndex > 0 ? () => setQuick(results[quickIndex - 1].slug) : undefined}
          onNext={quickIndex >= 0 && quickIndex < results.length - 1 ? () => setQuick(results[quickIndex + 1].slug) : undefined}
        />
      )}
    </div>
  );
}
