"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import { COLLECTIONS, COLOUR_FAMILIES, productsIn, type Product } from "@/data/site";
import { facesLabel } from "./ProductCard";

const ID = "wooden-series" as const;
const collection = COLLECTIONS[ID];

// relative luminance of the measured tile colour — orders the planks light → dark
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const DESIGNS: Product[] = [...productsIn(ID)].sort((a, b) => luminance(b.hex) - luminance(a.hex));
const START = Math.max(0, DESIGNS.findIndex(p => p.slug === collection.cover));

/** Wooden Series showcase: the 10 selected designs as side-by-side planks, with the chosen design installed. */
export default function WoodenShowcase() {
  const [selected, setSelected] = useState(START);
  const [preview, setPreview] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const open = preview ?? selected; // the widened plank
  const p = DESIGNS[selected];

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? i + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const j = (next + DESIGNS.length) % DESIGNS.length;
    setSelected(j);
    tabs.current[j]?.focus();
  };

  return (
    <section id="wooden-series" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--kx-warm-white)_0%,#f3ebdf_100%)] py-20 sm:py-24 lg:py-28">
      {/* faint plank joints */}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(110_74_44/0.05)_1px,transparent_1px)] bg-[size:96px_100%]" />
      <div className="wrap relative">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow !text-wood-deep">{collection.name}</p>
            <h2 className="h2 !mb-0 max-w-[18ch]">Wood looks in a 600 × 1200 mm tile</h2>
            <p className="mt-5 max-w-[56ch] text-[1.0625rem] text-body">{collection.text}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <ul className="flex flex-wrap gap-2" aria-label="Collection specifications">
              {[`${DESIGNS.length} selected designs`, collection.size, collection.finish, collection.thickness].filter(Boolean).map(s => (
                <li key={s} className="t-label rounded-full border border-wood/30 bg-surface/70 px-3 py-1.5 text-xs font-semibold text-wood-deep">
                  {s}
                </li>
              ))}
            </ul>
            <Link prefetch={false} href={`/products?collection=${ID}`} className="link !text-wood-deep">
              Explore the {collection.name} <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="reveal mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-8 [&>*]:min-w-0">
          {/* plank strip */}
          <div>
            <div className="flex items-baseline justify-between px-1">
              <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">Choose a design</p>
              <p className="t-label text-xs text-muted">Light → dark · actual tile faces</p>
            </div>
            <div
              role="tablist"
              aria-label="Wooden Series designs"
              onPointerLeave={() => setPreview(null)}
              className="-mx-5 mt-3 flex h-[22rem] snap-x gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:h-[28rem] lg:mx-0 lg:h-[32rem] lg:overflow-visible lg:px-0"
            >
              {DESIGNS.map((d, i) => {
                const isOpen = open === i;
                const isSelected = selected === i;
                return (
                  <button
                    key={d.slug}
                    ref={el => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`wood-tab-${d.slug}`}
                    aria-selected={isSelected}
                    aria-controls="wood-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelected(i)}
                    onKeyDown={e => onKeyDown(e, i)}
                    onPointerEnter={e => e.pointerType === "mouse" && setPreview(i)}
                    className={`group/plank relative shrink-0 cursor-pointer snap-center overflow-hidden rounded-[3px] outline-none transition-[flex-grow,width,box-shadow] duration-700 ease-(--ease-out-soft) focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg lg:w-auto lg:min-w-0 lg:shrink ${
                      isOpen ? "w-[13rem] sm:w-[15rem] lg:flex-[5_1_0%]" : "w-14 sm:w-16 lg:flex-[1_1_0%]"
                    } ${isSelected ? "shadow-[0_0_0_2px_var(--kx-gold),0_24px_40px_-24px_rgb(110_74_44/0.8)]" : "shadow-[0_14px_28px_-22px_rgb(30_46_40/0.7)]"}`}
                  >
                    <Image
                      src={d.images.face}
                      alt={`${d.name} tile face`}
                      fill
                      sizes="(min-width: 1024px) 26vw, 240px"
                      className="object-cover transition-transform duration-[1200ms] ease-(--ease-out-soft) group-hover/plank:scale-[1.04]"
                    />
                    {/* plank edge light */}
                    <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-white/35" />
                    <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_46_40/0.85),rgb(30_46_40/0.15)_45%,transparent_70%)]" />
                    {/* collapsed: vertical name */}
                    <span
                      aria-hidden
                      className={`t-overline absolute bottom-4 left-1/2 origin-center -translate-x-1/2 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 ${
                        isOpen ? "opacity-0" : "opacity-90"
                      }`}
                    >
                      {d.name}
                    </span>
                    {/* open: name + family */}
                    <span
                      className={`absolute inset-x-0 bottom-0 p-4 text-left transition duration-500 ease-(--ease-out-soft) sm:p-5 ${
                        isOpen ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-2 opacity-0"
                      }`}
                    >
                      <span className="t-overline block text-[0.6875rem] tracking-[0.16em] text-gold uppercase">{String(i + 1).padStart(2, "0")} / {DESIGNS.length}</span>
                      <span className="t-h3 mt-1 block whitespace-nowrap text-white">{d.name}</span>
                      <span className="t-label mt-1 flex items-center gap-2 text-xs whitespace-nowrap text-white/75">
                        <span className="size-2.5 rounded-full ring-1 ring-white/40" style={{ background: d.hex }} aria-hidden />
                        {COLOUR_FAMILIES[d.family].label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* selected design, installed */}
          <div
            id="wood-panel"
            role="tabpanel"
            aria-labelledby={`wood-tab-${p.slug}`}
            className="flex flex-col overflow-hidden rounded-[6px] bg-surface shadow-[0_30px_60px_-40px_rgb(30_46_40/0.55)] ring-1 ring-black/5"
          >
            <Link prefetch={false} href={`/products/${p.slug}`} className="group/room relative block aspect-[3/2] overflow-hidden bg-well">
              <Image
                key={p.slug}
                src={p.images.room}
                alt={`${p.name} installed — ${p.shown ? `${p.shown.space.toLowerCase()} ${p.shown.surface}` : "catalogue interior"}`}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-(--ease-out-soft) animate-[sceneIn_800ms_var(--ease-out-soft)_both] group-hover/room:scale-[1.03]"
              />
              {p.shown && (
                <span className="t-label absolute top-3 left-3 rounded-[2px] bg-dark/80 px-2.5 py-1 text-xs text-on-dark backdrop-blur">
                  Installed · {p.shown.space} {p.shown.surface === "wall" ? "feature wall" : "floor"}
                </span>
              )}
              <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-gold text-ink opacity-0 transition duration-300 group-hover/room:opacity-100" aria-hidden>
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
            <div key={p.slug} className="flex flex-1 flex-col p-5 animate-[stageText_500ms_var(--ease-out-soft)_both] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="t-overline text-xs tracking-[0.16em] text-wood-deep uppercase">{collection.name}</p>
                  <h3 className="t-h3 mt-1 text-ink">{p.name}</h3>
                </div>
                <span className="relative mt-1 h-16 w-8 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10" aria-hidden>
                  <Image src={p.images.face} alt="" fill sizes="32px" className="object-cover" />
                </span>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-4">
                {[
                  ["Size", p.size],
                  ["Finish", p.finish],
                  ["Thickness", p.thickness ?? "—"],
                  ["Faces", facesLabel(p) ?? "—"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-surface px-3 py-2.5">
                    <dt className="t-overline text-[0.6875rem] tracking-[0.16em] text-muted uppercase">{k}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Link prefetch={false} href={`/products/${p.slug}`} className="btn flex-1 whitespace-nowrap">
                  View product <ArrowRight />
                </Link>
                <Link prefetch={false} href={`/products/${p.slug}#enquiry`} className="btn btn-outline flex-1 whitespace-nowrap">
                  <MessageSquareQuote /> Request a quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
