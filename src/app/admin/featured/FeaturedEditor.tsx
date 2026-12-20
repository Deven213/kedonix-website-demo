"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState, useTransition, type DragEvent } from "react";
import { ArrowDown, ArrowUp, Eye, GripVertical, LogOut, PencilLine, Plus, Repeat2, RotateCcw, Search, Send, Save, X } from "lucide-react";
import MaterialDiscovery from "@/components/MaterialDiscovery";
import ProductExplorer from "@/components/ProductExplorer";
import type { CollectionId } from "@/data/site";
import { curatedProducts, type FeaturedSelection } from "@/lib/curation";
import { discardAction, logoutAction, publishAction, saveDraftAction, type ActionResult, type FeaturedState } from "../actions";

export type CatalogueItem = { slug: string; name: string; image: string; face: string; family: string; hex: string; finish: string; size: string };

type Props = {
  initial: FeaturedState;
  catalogue: Record<CollectionId, CatalogueItem[]>;
  names: Record<CollectionId, string>;
  max: number;
};

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const fmtTime = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "never";

export default function FeaturedEditor({ initial, catalogue, names, max }: Props) {
  const ids = Object.keys(catalogue) as CollectionId[];
  const [server, setServer] = useState<FeaturedState>(initial);
  const [selection, setSelection] = useState<FeaturedSelection>(initial.draft);
  const [tab, setTab] = useState<CollectionId>(ids[0]);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [query, setQuery] = useState("");
  const [replacing, setReplacing] = useState<number | null>(null);
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = !same(selection, server.draft); // not yet saved as draft
  const unpublished = !same(selection, server.published); // differs from the live site
  const list = selection[tab];
  const bySlug = useMemo(() => new Map(ids.flatMap(id => catalogue[id].map(p => [p.slug, p] as const))), [catalogue, ids]);

  // warn before leaving with unsaved edits
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const update = (next: string[]) => setSelection(s => ({ ...s, [tab]: next }));
  const run = (fn: () => Promise<ActionResult>, success: string) =>
    startTransition(async () => {
      const r = await fn();
      if (r.ok) {
        setServer(r.state);
        setSelection(r.state.draft);
        setMessage({ tone: "ok", text: success });
      } else setMessage({ tone: "error", text: r.error });
    });

  const add = (slug: string) => {
    if (replacing !== null) {
      update(list.map((s, i) => (i === replacing ? slug : s)));
      setReplacing(null);
    } else if (list.length < max) update([...list, slug]);
  };
  const remove = (i: number) => {
    update(list.filter((_, j) => j !== i));
    setReplacing(null);
  };
  const move = (from: number, to: number) => {
    if (to < 0 || to >= list.length || from === to) return;
    const next = [...list];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    update(next);
  };

  const onDragStart = (e: DragEvent, i: number) => {
    setDragFrom(i);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(i));
  };
  const onDrop = (e: DragEvent, i: number) => {
    e.preventDefault();
    if (dragFrom !== null) move(dragFrom, i);
    setDragFrom(null);
    setDragOver(null);
  };

  const q = query.trim().toLowerCase();
  const available = catalogue[tab].filter(p => !q || p.name.toLowerCase().includes(q) || p.family.toLowerCase().includes(q));
  const full = list.length >= max && replacing === null;

  return (
    <div className="wrap py-8 sm:py-10">
      {/* header */}
      <div className="flex flex-col gap-5 rounded-[6px] bg-dark p-5 text-on-dark sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="t-overline text-xs tracking-[0.16em] text-gold uppercase">Admin · Homepage</p>
          <h1 className="t-h2 text-on-dark">Featured products</h1>
          <p className="t-label mt-1 text-xs text-on-dark-muted">
            Up to {max} designs per collection, shown in this order in the Collection Explorer and on the homepage. Published {fmtTime(server.publishedAt)}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`t-label rounded-full px-3 py-1.5 text-xs font-semibold ${
              dirty ? "bg-gold text-ink" : unpublished ? "bg-mineral-light text-ink" : "bg-white/10 text-on-dark"
            }`}
            aria-live="polite"
          >
            {dirty ? "Unsaved changes" : unpublished ? "Draft saved · not published" : "Live on site"}
          </span>
          <button
            type="button"
            onClick={() => setView(v => (v === "edit" ? "preview" : "edit"))}
            className="btn btn-ghost !px-4 !py-2.5"
          >
            {view === "edit" ? (
              <>
                <Eye /> Preview
              </>
            ) : (
              <>
                <PencilLine /> Back to editing
              </>
            )}
          </button>
          <button type="button" disabled={pending || !dirty} onClick={() => run(() => saveDraftAction(selection), "Draft saved.")} className="btn btn-ghost !px-4 !py-2.5">
            <Save /> Save draft
          </button>
          <button
            type="button"
            disabled={pending || (!unpublished && !dirty)}
            onClick={() => run(() => publishAction(selection), "Published — the Collection Explorer and homepage now show this selection.")}
            className="btn !px-4 !py-2.5"
          >
            <Send /> Publish
          </button>
          <form action={logoutAction}>
            <button className="grid size-10 cursor-pointer place-items-center rounded-full text-on-dark-muted transition hover:bg-white/10 hover:text-on-dark" aria-label="Sign out">
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
      </div>

      {message && (
        <div
          role={message.tone === "error" ? "alert" : "status"}
          className={`mt-4 flex items-start justify-between gap-3 rounded-[4px] border px-4 py-3 text-sm ${
            message.tone === "error" ? "border-error/40 bg-error/5 text-error" : "border-mineral/30 bg-mineral-soft text-ink"
          }`}
        >
          {message.text}
          <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss message" className="cursor-pointer opacity-70 hover:opacity-100">
            <X className="size-4" />
          </button>
        </div>
      )}

      {view === "preview" ? (
        <div className="mt-6 grid gap-6">
          <div className="rounded-[6px] border-2 border-dashed border-gold/60 bg-bg p-4 sm:p-6">
            <p className="t-overline flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
              <Eye className="size-4" /> Preview · Collection Explorer (/products) · {unpublished ? "not yet published" : "matches the live site"}
            </p>
            <div className="mt-5">
              <Suspense>
                <ProductExplorer products={curatedProducts(selection)} syncUrl={false} />
              </Suspense>
            </div>
          </div>
          <div className="rounded-[6px] border-2 border-dashed border-gold/60 bg-bg p-4 sm:p-6">
            <p className="t-overline flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
              <Eye className="size-4" /> Preview · Homepage featured designs (Inky Glossy + Matt Decore)
            </p>
            <MaterialDiscovery featured={selection} />
          </div>
        </div>
      ) : (
        <>
          {/* collection tabs */}
          <div role="tablist" aria-label="Collection" className="mt-6 flex gap-2 border-b border-line">
            {ids.map(id => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => {
                  setTab(id);
                  setReplacing(null);
                  setQuery("");
                }}
                className={`t-nav -mb-px flex cursor-pointer items-center gap-2 border-b-2 px-3 pb-3 transition ${
                  tab === id ? "border-gold text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {names[id]}
                <span className={`t-label rounded-full px-2 py-0.5 text-xs font-semibold ${selection[id].length === max ? "bg-gold text-ink" : "bg-well text-muted"}`}>
                  {selection[id].length}/{max}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-8">
            {/* featured order */}
            <section aria-labelledby="order-title">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="order-title" className="t-sub">
                  Featured order
                </h2>
                <p className="t-label text-xs text-muted">Drag to reorder · {list.length} of {max}</p>
              </div>
              {list.length === 0 ? (
                <p className="mt-3 rounded-[4px] border border-dashed border-line-strong bg-surface p-6 text-center text-muted">
                  No {names[tab]} designs featured yet. Add up to {max} from the catalogue.
                </p>
              ) : (
                <ol className="mt-3 grid gap-2">
                  {list.map((slug, i) => {
                    const p = bySlug.get(slug);
                    if (!p) return null;
                    return (
                      <li
                        key={slug}
                        draggable
                        onDragStart={e => onDragStart(e, i)}
                        onDragOver={e => {
                          e.preventDefault();
                          setDragOver(i);
                        }}
                        onDragLeave={() => setDragOver(o => (o === i ? null : o))}
                        onDrop={e => onDrop(e, i)}
                        onDragEnd={() => {
                          setDragFrom(null);
                          setDragOver(null);
                        }}
                        className={`flex items-center gap-3 rounded-[4px] border bg-surface p-2 pr-2.5 transition ${
                          replacing === i ? "border-gold ring-2 ring-gold/40" : dragOver === i && dragFrom !== i ? "border-mineral ring-2 ring-mineral/25" : "border-line"
                        } ${dragFrom === i ? "opacity-40" : ""}`}
                      >
                        <GripVertical className="size-4 shrink-0 cursor-grab text-muted active:cursor-grabbing" aria-hidden />
                        <span className="w-5 shrink-0 text-center font-serif text-ink tabular-nums">{i + 1}</span>
                        <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-[2px] bg-well">
                          <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-ink">{p.name}</span>
                          <span className="t-label flex items-center gap-1.5 text-xs text-muted">
                            <span className="size-2.5 rounded-full ring-1 ring-black/10" style={{ background: p.hex }} />
                            {p.family}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center">
                          <IconButton label={`Move ${p.name} up`} disabled={i === 0} onClick={() => move(i, i - 1)}>
                            <ArrowUp />
                          </IconButton>
                          <IconButton label={`Move ${p.name} down`} disabled={i === list.length - 1} onClick={() => move(i, i + 1)}>
                            <ArrowDown />
                          </IconButton>
                          <IconButton label={replacing === i ? "Cancel replace" : `Replace ${p.name}`} active={replacing === i} onClick={() => setReplacing(r => (r === i ? null : i))}>
                            <Repeat2 />
                          </IconButton>
                          <IconButton label={`Remove ${p.name}`} onClick={() => remove(i)}>
                            <X />
                          </IconButton>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {unpublished && (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => run(discardAction, "Draft discarded — restored the published selection.")}
                    className="t-label flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-mineral hover:underline disabled:opacity-50"
                  >
                    <RotateCcw className="size-3.5" /> Discard changes
                  </button>
                )}
                <Link href="/#products" target="_blank" className="t-label text-xs font-semibold text-mineral hover:underline">
                  Open live homepage ↗
                </Link>
              </div>
            </section>

            {/* catalogue picker */}
            <section aria-labelledby="catalogue-title">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id="catalogue-title" className="t-sub">
                  All {names[tab]} designs <span className="t-label text-sm text-muted">({catalogue[tab].length})</span>
                </h2>
                {replacing !== null && (
                  <p className="t-label rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-deep">
                    Choose a replacement for #{replacing + 1}
                  </p>
                )}
                {full && <p className="t-label text-xs text-muted">Limit of {max} reached — remove or replace one first.</p>}
              </div>
              <label className="relative mt-3 block">
                <span className="sr-only">Search {names[tab]} designs</span>
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
                <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or colour" className="field !py-2.5 !pl-10" />
              </label>
              <ul className="mt-3 grid max-h-[34rem] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                {available.map(p => {
                  const position = list.indexOf(p.slug);
                  const chosen = position >= 0;
                  const disabled = chosen || full;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => add(p.slug)}
                        aria-label={chosen ? `${p.name}, featured #${position + 1}` : `${replacing !== null ? "Use" : "Add"} ${p.name}`}
                        className={`group/pick relative block w-full overflow-hidden rounded-[4px] border text-left transition ${
                          chosen ? "cursor-default border-gold" : disabled ? "cursor-not-allowed border-line opacity-50" : "cursor-pointer border-line hover:border-mineral"
                        }`}
                      >
                        <span className="relative block aspect-[4/3] bg-well">
                          <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 14vw, 45vw" className="object-cover" />
                          {chosen ? (
                            <span className="t-label absolute top-1.5 left-1.5 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-ink">#{position + 1}</span>
                          ) : (
                            !disabled && (
                              <span className="absolute inset-0 grid place-items-center bg-dark/0 opacity-0 transition group-hover/pick:bg-dark/45 group-hover/pick:opacity-100">
                                <span className="t-label flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-semibold text-ink">
                                  {replacing !== null ? <Repeat2 className="size-3.5" /> : <Plus className="size-3.5" />}
                                  {replacing !== null ? "Use" : "Add"}
                                </span>
                              </span>
                            )
                          )}
                        </span>
                        <span className="block px-2 py-1.5">
                          <span className="block truncate text-sm font-medium text-ink">{p.name}</span>
                          <span className="t-label block truncate text-xs text-muted">{p.family}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
                {available.length === 0 && <li className="col-span-full p-6 text-center text-muted">No designs match “{query}”.</li>}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid size-8 cursor-pointer place-items-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-30 [&>svg]:size-4 ${
        active ? "bg-gold text-ink" : "text-muted hover:bg-well hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
