"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquareQuote, X } from "lucide-react";
import { SANITARY_CATEGORIES, finishOf, formatDims, type SanitaryProduct } from "@/data/sanitaryware";

type Props = {
  product: SanitaryProduct;
  closing: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  position?: string;
};

/** Sanitaryware quick preview: right-hand drawer on tablet/desktop, bottom sheet on mobile (modal <dialog>) */
export default function SanitaryQuickView({ product: p, closing, onClose, onPrev, onNext, position }: Props) {
  const views = [
    { key: "product", label: "Product", src: p.image },
    ...(p.drawing ? [{ key: "drawing", label: "Technical drawing", src: p.drawing }] : []),
    ...(p.colourImage ? [{ key: "colour", label: "Colour version", src: p.colourImage }] : []),
  ];
  const [viewKey, setViewKey] = useState("product");
  const [shownFor, setShownFor] = useState(p.id);
  if (shownFor !== p.id) {
    setShownFor(p.id);
    setViewKey("product");
  }
  const view = views.find(v => v.key === viewKey) ?? views[0];

  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  const finish = finishOf(p);
  const specs: [string, string][] = [
    ["Model code", p.code],
    ["Category", SANITARY_CATEGORIES[p.category].name],
    ...(p.dimensions ? [["Dimensions", formatDims(p.dimensions)!] as [string, string]] : []),
    ...(p.flushing ? [["Flushing", p.flushing] as [string, string]] : []),
    ...(p.trap ? [["Trap", p.trap] as [string, string]] : []),
    ...(finish ? [["Finish", finish] as [string, string]] : []),
    ...(p.features.length ? [["Features", p.features.join(" · ")] as [string, string]] : []),
  ];

  return (
    <dialog
      ref={el => {
        if (el && !el.open) {
          el.showModal();
          el.querySelector<HTMLElement>("[data-autofocus]")?.focus();
        }
      }}
      aria-labelledby="sqv-title"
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
        className={`absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[10px] border-t-2 border-gold bg-bg shadow-2xl md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:w-[min(600px,92vw)] md:rounded-none md:border-t-0 md:border-l-2 ${
          closing
            ? "animate-[sheetOut_260ms_ease-in_both] md:animate-[drawerOut_260ms_ease-in_both]"
            : "animate-[sheetIn_420ms_var(--ease-out-soft)_both] md:animate-[drawerIn_480ms_var(--ease-out-soft)_both]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-7">
          <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">
            Quick preview {position && <span className="text-mineral">· {position}</span>}
          </p>
          <div className="flex items-center gap-1">
            {onPrev && (
              <button type="button" onClick={onPrev} aria-label="Previous product" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-well">
                <ChevronLeft className="size-4" />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label="Next product" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-well">
                <ChevronRight className="size-4" />
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close preview" data-autofocus className="ml-1 grid size-9 cursor-pointer place-items-center rounded-full bg-well text-ink transition hover:bg-gold">
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div key={p.id} className="flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-6 sm:px-7 animate-[stageText_400ms_var(--ease-out-soft)_both]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-line bg-white">
            {views.map(v => (
              <Image
                key={v.key}
                src={v.src}
                alt={v.key === "product" ? `${p.name} ${p.code}` : `${p.name} — ${v.label.toLowerCase()}`}
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className={`object-contain p-[7%] transition-opacity duration-500 ${v.key === view.key ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          {views.length > 1 && (
            <div role="tablist" aria-label="Preview images" className="mt-3 flex gap-2">
              {views.map(v => (
                <button
                  key={v.key}
                  type="button"
                  role="tab"
                  aria-selected={v.key === view.key}
                  onClick={() => setViewKey(v.key)}
                  className={`relative h-16 w-20 cursor-pointer overflow-hidden rounded-[3px] border bg-white transition ${
                    v.key === view.key ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink/40"
                  }`}
                >
                  <Image src={v.src} alt="" fill sizes="80px" className="object-contain p-1.5" />
                  <span className="sr-only">{v.label}</span>
                </button>
              ))}
              <span className="t-label ml-1 self-center text-xs text-muted">{view.label}</span>
            </div>
          )}

          <p className="t-overline mt-6 text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{SANITARY_CATEGORIES[p.category].name}</p>
          <h2 id="sqv-title" className="t-h2 mt-1 text-ink">{p.name}</h2>
          <p className="t-label mt-1 text-muted">Model {p.code}</p>

          <dl className="mt-6 grid grid-cols-2 border-t border-ink">
            {specs.map(([k, v], i) => (
              <div key={k} className={`border-b border-line py-3 ${i % 2 ? "pl-4" : "pr-4"}`}>
                <dt className="t-overline text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
                <dd className="t-dim mt-0.5 text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {p.colours && (
            <div className="mt-6">
              <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">{p.colours.length > 1 ? `Colour options · ${p.colours.length}` : "Colour"}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                {p.colours.map(c => (
                  <li key={c.name + c.finish} className="t-label flex items-center gap-2 text-xs">
                    <span className="size-4 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} aria-hidden />
                    <span>
                      {c.name} <span className="text-muted">{c.finish}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 border-t border-line bg-surface px-5 py-4 sm:px-7">
          <Link href={`/sanitaryware/${p.id}#enquiry`} className="btn flex-1 whitespace-nowrap max-sm:!px-4">
            <MessageSquareQuote /> Request a quote
          </Link>
          <Link href={`/sanitaryware/${p.id}`} className="btn btn-outline flex-1 whitespace-nowrap max-sm:!px-4">
            Full details <ArrowRight />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
