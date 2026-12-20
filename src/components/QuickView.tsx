"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquareQuote, X } from "lucide-react";
import { COLOUR_FAMILIES, type Product } from "@/data/site";
import { CollectionBadge, facesLabel, primaryAlt } from "./ProductCard";

type Props = {
  product: Product;
  closing: boolean;
  onClose: () => void;
  /** neighbours in the current filtered list */
  onPrev?: () => void;
  onNext?: () => void;
  position?: string;
};

function Gallery({ product }: { product: Product }) {
  const views = [
    ...(product.images.installed === false
      ? [{ key: "face", label: "Tile", src: product.images.face, fit: "object-contain" }]
      : [{ key: "room", label: "Installed", src: product.images.room, fit: "object-cover" }]),
    ...(product.images.decor ? [{ key: "decor", label: "Decor", src: product.images.decor, fit: "object-cover" }] : []),
    { key: "faces", label: product.images.installed === false ? "2×2 layout" : "All faces", src: product.images.faces, fit: "object-contain" },
  ];
  const [view, setView] = useState(0);
  const current = views[view];
  return (
    <div>
      <div className="well relative aspect-[4/3] overflow-hidden rounded-[3px]">
        {views.map((v, i) => (
          <Image
            key={v.key}
            src={v.src}
            alt={i === 0 ? primaryAlt(product) : `${product.name} — ${v.label.toLowerCase()}`}
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            preload={i === 0}
            className={`${v.fit} transition-opacity duration-500 ease-(--ease-out-soft) ${i === view ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="sr-only" aria-live="polite">Showing {current.label} image</span>
      </div>
      <div role="group" aria-label="Product images" className="mt-3 flex gap-2">
        {views.map((v, i) => (
          <button
            key={v.key}
            type="button"
            aria-pressed={i === view}
            onClick={() => setView(i)}
            className={`group/thumb relative h-14 w-20 cursor-pointer overflow-hidden rounded-[2px] ring-offset-2 ring-offset-bg transition ${
              i === view ? "ring-2 ring-gold" : "opacity-70 ring-1 ring-line hover:opacity-100"
            }`}
          >
            <Image src={v.src} alt="" fill sizes="80px" className="object-cover" />
            <span className="sr-only">{v.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Product quick view: right-hand drawer on tablet/desktop, bottom sheet on mobile. Uses a modal <dialog>. */
export default function QuickView({ product, closing, onClose, onPrev, onNext, position }: Props) {
  const family = COLOUR_FAMILIES[product.family];

  // lock page scroll while open
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  const specs: [string, string][] = [
    ["Collection", product.collection],
    ["Colour family", family.label],
    ["Size", product.size],
    ["Finish", product.finish],
    ...(product.thickness ? [["Thickness", product.thickness] as [string, string]] : []),
    ...(facesLabel(product) ? [["Faces", facesLabel(product)!] as [string, string]] : []),
  ];

  return (
    <dialog
      ref={el => {
        if (el && !el.open) {
          el.showModal();
          el.querySelector<HTMLElement>("[data-autofocus]")?.focus();
        }
      }}
      aria-labelledby="qv-title"
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={e => {
        if (e.target instanceof HTMLElement && e.target.closest("input,select,textarea")) return;
        if (e.key === "ArrowLeft" && onPrev) onPrev();
        if (e.key === "ArrowRight" && onNext) onNext();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-body backdrop:bg-transparent"
    >
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-night/60 backdrop-blur-[2px] ${closing ? "animate-[fadeOut_260ms_ease-in_both]" : "animate-[fadeIn_300ms_ease-out_both]"}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[10px] border-t-2 border-gold bg-bg shadow-2xl md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:w-[min(580px,92vw)] md:rounded-none md:border-t-0 md:border-l-2 ${
          closing
            ? "animate-[sheetOut_260ms_ease-in_both] md:animate-[drawerOut_260ms_ease-in_both]"
            : "animate-[sheetIn_420ms_var(--ease-out-soft)_both] md:animate-[drawerIn_480ms_var(--ease-out-soft)_both]"
        }`}
      >
        {/* top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-7">
          <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">Quick view {position && <span className="text-mineral">· {position}</span>}</p>
          <div className="flex items-center gap-1">
            {onPrev && (
              <button type="button" onClick={onPrev} aria-label="Previous design" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-well">
                <ChevronLeft className="size-4" />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Next design" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-well">
                <ChevronRight className="size-4" />
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close quick view" data-autofocus className="ml-1 grid size-9 cursor-pointer place-items-center rounded-full bg-well text-ink transition hover:bg-gold">
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div key={product.slug} className="flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-6 sm:px-7 animate-[stageText_400ms_var(--ease-out-soft)_both]">
          <Gallery product={product} />

          <div className="mt-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <CollectionBadge product={product} />
              <h2 id="qv-title" className="t-h2 mt-3 text-ink">
                {product.name}
              </h2>
            </div>
            <span className="t-label mt-2 flex shrink-0 items-center gap-2 text-xs text-muted">
              <span className="size-4 rounded-full ring-1 ring-black/10" style={{ background: product.hex }} aria-hidden />
              {family.label}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[0.9375rem] text-body">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 border-t border-ink">
            {specs.map(([k, v], i) => (
              <div key={k} className={`border-b border-line py-3 ${i % 2 ? "pl-4" : "pr-4"}`}>
                <dt className="t-overline text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
                <dd className="t-dim mt-0.5 text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {product.application.length > 0 && (
            <div className="mt-5">
              <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">Application</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {product.application.map(a => (
                  <li key={a} className="t-label rounded-[2px] border border-line px-2 py-1 text-xs text-body">{a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 border-t border-line bg-surface px-5 py-4 sm:px-7">
          <Link href={`/products/${product.slug}`} className="btn flex-1 whitespace-nowrap max-sm:!px-4">
            View <span className="max-sm:hidden">full</span> details <ArrowRight />
          </Link>
          <Link href={`/products/${product.slug}#enquiry`} className="btn btn-outline flex-1 whitespace-nowrap max-sm:!px-4">
            <MessageSquareQuote /> <span className="max-sm:hidden">Request a</span> quote
          </Link>
        </div>
      </div>
    </dialog>
  );
}
