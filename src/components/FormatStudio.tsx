"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Columns2, Layers, Ruler } from "lucide-react";
import { COLLECTION_ORDER, COLLECTIONS, PRODUCTS, SIZES, productBySlug, type CollectionId } from "@/data/site";
import { useVisibleProducts } from "./VisibleProducts";

/* ---------- data: the actual formats, with collections derived from the products ---------- */

type Accent = { name: string; light: string; base: string; deep: string };

// UI accent colours only — never applied to product photographs
const ACCENTS: Record<string, Accent> = {
  "300×300": { name: "Terracotta", light: "#f6e9df", base: "#c4825f", deep: "#6b3a24" },
  "300×600": { name: "Warm Ivory", light: "#f6efe0", base: "#e2d2b0", deep: "#7d6a45" },
  "600×600": { name: "Aqua Teal", light: "#e3f0f0", base: "#86aeb3", deep: "#2f6468" },
  "600×1200": { name: "Champagne Gold", light: "#f6eedd", base: "#c9a86b", deep: "#7a5f2e" },
  "800×800": { name: "Sage Green", light: "#ecefe4", base: "#a2a88c", deep: "#535f45" },
  "800×1600": { name: "Blue Navy", light: "#e5e9f1", base: "#566a8a", deep: "#26385a" },
  "1200×2400": { name: "Charcoal", light: "#e9e9ea", base: "#55575c", deep: "#232427" },
};

// General format characteristics (not product claims)
const NOTES: Record<string, string> = {
  "300×300": "A compact square for floors and walls — plain, patterned and textured ceramic ranges that are easy to handle and lay.",
  "300×600": "A compact rectangle for walls, splashbacks and detailed layouts.",
  "600×600": "The classic square — balanced, versatile and easy to lay.",
  "600×1200": "A large rectangle with fewer joints — the size of most of our collections.",
  "800×800": "A generous square for open floors with fewer grout lines.",
  "800×1600": "A long, oversized plank for uninterrupted runs of floor or wall.",
  "1200×2400": "Slab format for near-jointless walls, floors and feature surfaces.",
};


type Format = { label: string; w: number; h: number; accent: Accent; note: string; collections: { id: CollectionId; count: number }[] };

const FORMATS: Format[] = SIZES.map(([label, wCm, hCm]) => ({
  label,
  w: wCm * 10,
  h: hCm * 10,
  accent: ACCENTS[label],
  note: NOTES[label],
  collections: COLLECTION_ORDER.map(id => ({
    id,
    count: PRODUCTS.filter(p => p.collectionId === id && p.size === `${label} mm`).length,
  })).filter(c => c.count > 0),
}));
const byLabel = (l: string) => FORMATS.find(f => f.label === l)!;

const MAX_MM = Math.max(...FORMATS.map(f => Math.max(f.w, f.h)));
const pretty = (l: string) => l.replace("×", " × ");
const area = (f: Format) => (f.w * f.h) / 1_000_000; // m²
const fmtArea = (m2: number) => `${m2.toLocaleString("en", { maximumFractionDigits: 2 })} m²`;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (f: Format) => `${f.w / gcd(f.w, f.h)}:${f.h / gcd(f.w, f.h)}`;
const perM2 = (f: Format) => (1 / area(f)).toLocaleString("en", { maximumFractionDigits: 2 });
const orientation = (f: Format) => (f.w === f.h ? "Square" : "Rectangle");
const coverFace = (id: CollectionId) => productBySlug(COLLECTIONS[id].cover)!.images.face;

/* ---------- tile illustration ---------- */

function TileArt({
  f,
  width,
  height,
  image,
  className = "",
  style,
  sizes = "120px",
}: {
  f: Format;
  width: string;
  height: string;
  image?: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
}) {
  const a = f.accent;
  return (
    <span
      aria-hidden
      className={`relative block shrink-0 rounded-[2px] ${className}`}
      style={{
        width,
        height,
        background: `linear-gradient(150deg, ${a.light} 0%, ${a.base} 58%, ${a.deep} 130%)`,
        // dimensional edge + soft cast shadow, in the format's accent
        boxShadow: `inset 0 1px 0 rgb(255 255 255 / 0.55), inset 0 -2px 4px rgb(0 0 0 / 0.12), 5px 6px 0 -1px ${a.deep}55, 0 22px 30px -18px ${a.deep}`,
        ...style,
      }}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[2px]">
        {image ? (
          <Image src={image} alt="" fill sizes={sizes} className="object-cover" />
        ) : (
          <span className="texture absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_10%,rgb(255_255_255/0.45),transparent_55%)]" />
        )}
        {/* glaze sheen sweeps across on hover */}
        <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_35%,rgb(255_255_255/0.45)_50%,transparent_65%)] transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover/fmt:translate-x-full" />
      </span>
    </span>
  );
}

// measurement line with end ticks; draws itself when `show` turns on
function Measure({ axis, label, show, color, delay = 0 }: { axis: "x" | "y"; label: string; show: boolean; color: string; delay?: number }) {
  const x = axis === "x";
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute flex items-center justify-center ${x ? "inset-x-0 -bottom-5 h-3" : "inset-y-0 -right-5 w-3 flex-col"}`}
    >
      <span
        className={`absolute ${x ? "inset-x-0 top-1/2 h-px origin-left" : "inset-y-0 left-1/2 w-px origin-top"} transition-transform duration-500 ease-(--ease-out-soft) ${
          show ? (x ? "scale-x-100" : "scale-y-100") : x ? "scale-x-0" : "scale-y-0"
        }`}
        style={{ background: color, transitionDelay: `${delay}ms` }}
      >
        <span className={`absolute ${x ? "left-0 -top-1 h-2.5 w-px" : "top-0 -left-1 h-px w-2.5"}`} style={{ background: color }} />
        <span className={`absolute ${x ? "right-0 -top-1 h-2.5 w-px" : "bottom-0 -left-1 h-px w-2.5"}`} style={{ background: color }} />
      </span>
      <span
        className={`t-label relative rounded-[2px] bg-surface px-1 text-xs font-semibold whitespace-nowrap tabular-nums transition-opacity duration-300 ${x ? "" : "rotate-90"} ${show ? "opacity-100" : "opacity-0"}`}
        style={{ color, transitionDelay: `${delay + 200}ms` }}
      >
        {label}
      </span>
    </span>
  );
}

/* ---------- format card ---------- */

function FormatCard({
  f,
  selected,
  badge,
  onSelect,
}: {
  f: Format;
  selected: boolean;
  badge?: ReactNode;
  onSelect: () => void;
}) {
  const a = f.accent;
  const max = Math.max(f.w, f.h) / MAX_MM;
  const h = 56 + 88 * max; // px — accurate aspect ratio, size hints at the real scale
  const w = (h * f.w) / f.h;
  const available = f.collections.length > 0;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${pretty(f.label)} mm${available ? `, ${f.collections.length} collections` : ", available on request"}`}
      className={`group/fmt relative flex w-[11.25rem] shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-[6px] border-2 p-4 text-left transition-[transform,box-shadow,border-color] duration-500 ease-(--ease-out-soft) outline-none hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:w-auto ${
        selected ? "-translate-y-1 border-gold shadow-[0_22px_40px_-22px_rgb(122_95_46/0.75)]" : "border-transparent shadow-[0_12px_28px_-24px_rgb(30_46_40/0.6)]"
      }`}
      style={{ background: `linear-gradient(165deg, ${a.light} 0%, #ffffff 78%)` }}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${a.base}, ${a.deep})` }} />
      <span className="flex items-center justify-between gap-2">
        <span className="t-overline flex items-center gap-1.5 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase" style={{ color: a.deep }}>
          <span className="size-2 rounded-full" style={{ background: a.base }} />
          {a.name}
        </span>
      </span>

      {/* illustration stage */}
      <span className="relative mt-3 flex h-[12.5rem] items-end justify-center pb-10">
        {badge && <span className="absolute top-0 right-0 z-10">{badge}</span>}
        <span aria-hidden className="absolute bottom-9 left-1/2 h-3 w-24 -translate-x-1/2 rounded-[50%] blur-md" style={{ background: `${a.deep}40` }} />
        <span
          className={`relative transition-transform duration-500 ease-(--ease-out-soft) group-hover/fmt:scale-[1.08] group-hover/fmt:-translate-y-1 ${selected ? "scale-[1.04]" : ""}`}
          style={{ filter: selected ? `drop-shadow(0 0 14px ${a.base}aa)` : undefined }}
        >
          <TileArt f={f} width={`${w}px`} height={`${h}px`} image={available ? coverFace(f.collections[0].id) : undefined} />
          <MeasureOnHover f={f} selected={selected} />
        </span>
      </span>

      <span className="font-serif text-[1.375rem] leading-none font-medium text-ink">
        {pretty(f.label)} <span className="t-label text-xs font-normal text-muted">mm</span>
      </span>

      {/* fixed-height swap: availability ↔ description on hover (no layout shift) */}
      <span className="relative mt-2 block h-9">
        <span className="t-label absolute inset-0 text-xs transition duration-300 group-hover/fmt:-translate-y-1 group-hover/fmt:opacity-0" style={{ color: available ? a.deep : undefined }}>
          {available ? (
            <span className="font-semibold">{f.collections.map(c => COLLECTIONS[c.id].name).join(" · ")}</span>
          ) : (
            <span className="text-muted">Available on request</span>
          )}
        </span>
        <span className="absolute inset-0 translate-y-1 text-[0.75rem] leading-snug text-body opacity-0 transition duration-300 group-hover/fmt:translate-y-0 group-hover/fmt:opacity-100">
          {f.note}
        </span>
      </span>
    </button>
  );
}

// measurement lines in the card — visible on hover, or when selected
function MeasureOnHover({ f, selected }: { f: Format; selected: boolean }) {
  const c = f.accent.deep;
  return (
    <span className={`absolute inset-0 transition-opacity duration-300 ${selected ? "opacity-100" : "opacity-0 group-hover/fmt:opacity-100"}`}>
      <Measure axis="x" label={`${f.w}`} show color={c} />
      <Measure axis="y" label={`${f.h}`} show color={c} delay={120} />
    </span>
  );
}

/* ---------- selected format: large preview ---------- */

function FormatDetail({ f }: { f: Format }) {
  const a = f.accent;
  const visible = useVisibleProducts();
  const countIn = (id: CollectionId) => visible.filter(p => p.collectionId === id && p.size === `${f.label} mm`).length;
  const [shown, setShown] = useState<CollectionId | null>(f.collections[0]?.id ?? null);
  const image = shown ? coverFace(shown) : undefined;
  const maxH = 340; // px for the largest format
  const h = Math.max(150, (Math.max(f.w, f.h) / MAX_MM) * maxH);
  const w = (h * f.w) / f.h;
  const specs: [string, string][] = [
    ["Width", `${f.w} mm`],
    ["Height", `${f.h} mm`],
    ["Surface area", fmtArea(area(f))],
    ["Aspect ratio", ratio(f)],
    ["Tiles per m²", `≈ ${perM2(f)}`],
    ["Shape", orientation(f)],
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      {/* stage */}
      <div
        className="relative isolate flex min-h-[25rem] items-center justify-center overflow-hidden rounded-[6px] p-10 sm:min-h-[28rem]"
        style={{ background: `radial-gradient(90% 70% at 50% 35%, ${a.base}55, transparent 70%), linear-gradient(160deg, ${a.deep} 0%, #1e2e28 85%)` }}
      >
        {/* faint 100 mm grid */}
        <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(0deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <span className="t-overline absolute top-4 left-4 rounded-[2px] bg-black/25 px-2 py-1 text-[0.6875rem] tracking-[0.16em] text-on-dark uppercase backdrop-blur">
          {image ? `Actual tile · ${COLLECTIONS[shown!].name}` : "Format illustration"}
        </span>
        <span className="t-overline absolute top-4 right-4 text-[0.6875rem] max-sm:hidden tracking-[0.16em] text-on-dark-muted uppercase">Shown to relative scale</span>
        <div key={`${f.label}-${shown}`} className="relative animate-[stageRise_600ms_var(--ease-out-soft)_both]">
          <TileArt f={f} width={`${w}px`} height={`${h}px`} image={image} sizes="300px" style={{ maxWidth: "62vw" }} />
          {/* animated dimension lines */}
          <span aria-hidden className="absolute inset-x-0 -bottom-8 flex h-4 items-center justify-center">
            <span className="absolute inset-x-0 top-1/2 h-px origin-left bg-gold animate-[drawX_700ms_var(--ease-out-soft)_200ms_both]" />
            <span className="absolute top-0 left-0 h-4 w-px bg-gold" />
            <span className="absolute top-0 right-0 h-4 w-px bg-gold" />
            <span className="t-label relative rounded-[2px] bg-dark px-1.5 text-xs font-semibold text-gold animate-[fadeIn_400ms_ease-out_600ms_both]">W {f.w} mm</span>
          </span>
          <span aria-hidden className="absolute inset-y-0 -right-9 flex w-4 items-center justify-center">
            <span className="absolute inset-y-0 left-1/2 w-px origin-top bg-gold animate-[drawY_700ms_var(--ease-out-soft)_350ms_both]" />
            <span className="absolute top-0 left-0 h-px w-4 bg-gold" />
            <span className="absolute bottom-0 left-0 h-px w-4 bg-gold" />
            <span className="t-label relative rotate-90 rounded-[2px] bg-dark px-1.5 text-xs font-semibold whitespace-nowrap text-gold animate-[fadeIn_400ms_ease-out_750ms_both]">
              H {f.h} mm
            </span>
          </span>
        </div>
      </div>

      {/* information */}
      <div key={f.label} className="flex flex-col animate-[stageText_500ms_var(--ease-out-soft)_both]">
        <p className="t-overline flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: a.deep }}>
          <span className="size-2.5 rounded-full" style={{ background: a.base }} /> Selected format · {a.name}
        </p>
        <h3 className="t-h2 mt-2 text-ink">
          {pretty(f.label)} <span className="t-label text-base font-normal text-muted">mm</span>
        </h3>
        <p className="mt-3 max-w-[46ch] text-body">{f.note}</p>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-3">
          {specs.map(([k, v]) => (
            <div key={k} className="bg-surface px-4 py-3">
              <dt className="t-overline text-[0.6875rem] tracking-[0.16em] text-muted uppercase">{k}</dt>
              <dd className="mt-0.5 font-serif text-lg text-ink tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">Collections in this format</p>
          {f.collections.length > 0 ? (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {f.collections.map(c => (
                <li key={c.id}>
                  <div
                    className={`flex items-center gap-3 rounded-[4px] border p-2 pr-3 transition ${shown === c.id ? "border-gold bg-gold-soft" : "border-line bg-surface"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setShown(c.id)}
                      aria-pressed={shown === c.id}
                      aria-label={`Show a ${COLLECTIONS[c.id].name} tile in the preview`}
                      className="relative h-12 w-6 shrink-0 cursor-pointer overflow-hidden rounded-[2px] ring-1 ring-black/10"
                    >
                      <Image src={coverFace(c.id)} alt="" fill sizes="24px" className="object-cover" />
                    </button>
                    <span className="min-w-0 flex-1">
                      <span className="t-h4 block text-ink">{COLLECTIONS[c.id].name}</span>
                      <Link href={`/products?collection=${c.id}`} className="t-label inline-flex items-center gap-1 text-xs font-semibold text-mineral hover:underline">
                        {countIn(c.id)} designs <ArrowUpRight className="size-3" />
                      </Link>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 rounded-[4px] border border-dashed border-line-strong bg-surface p-4">
              <p className="text-body">No catalogue collection is listed in {pretty(f.label)} mm yet.</p>
              <Link href="/#enquiry" className="link mt-2 !text-mineral">
                Ask about this format <ArrowRight />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- compare ---------- */

function CompareView({ pair }: { pair: [string, string] }) {
  const [mode, setMode] = useState<"side" | "overlay">("side");
  const [A, B] = pair.map(byLabel);
  const k = "var(--k)"; // px per mm
  const rows: [string, (f: Format) => string][] = [
    ["Width", f => `${f.w} mm`],
    ["Height", f => `${f.h} mm`],
    ["Surface area", f => fmtArea(area(f))],
    ["Aspect ratio", ratio],
    ["Tiles per m²", f => `≈ ${perM2(f)}`],
  ];
  const big = area(A) >= area(B) ? A : B;
  const small = big === A ? B : A;
  const factor = area(big) / area(small);

  const tile = (f: Format, tag: string, i: number) => (
    <div
      key={tag}
      className="relative transition-[width,height] duration-700 ease-(--ease-out-soft)"
      style={{ width: `calc(${f.w}px * ${k})`, height: `calc(${f.h}px * ${k})`, zIndex: mode === "overlay" ? (f === big ? 1 : 2) : undefined }}
    >
      <TileArt
        f={f}
        width="100%"
        height="100%"
        image={f.collections[0] ? coverFace(f.collections[0].id) : undefined}
        sizes="260px"
        className={mode === "overlay" && i === 1 ? "opacity-80" : ""}
        style={{ transition: "background 500ms" }}
      />
      <span
        className="t-label absolute -top-7 left-0 flex items-center gap-1.5 rounded-full bg-surface/90 py-0.5 pr-2.5 pl-0.5 text-xs font-semibold whitespace-nowrap shadow-sm"
        style={{ color: f.accent.deep }}
      >
        <span className="grid size-5 place-items-center rounded-full text-xs text-white" style={{ background: f.accent.deep }}>{tag}</span>
        {pretty(f.label)}
      </span>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <div className="relative overflow-hidden rounded-[6px] bg-[linear-gradient(160deg,#fbf8f1,#eef3ef)] p-5 ring-1 ring-line [--k:0.105] sm:p-8 sm:[--k:0.14] xl:[--k:0.15]">
        <div className="flex items-center justify-between gap-3">
          <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">True relative scale</p>
          <div role="group" aria-label="Comparison layout" className="flex rounded-full bg-well p-1">
            {(
              [
                ["side", "Side by side", Columns2],
                ["overlay", "Overlay", Layers],
              ] as const
            ).map(([m, label, Icon]) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`t-label flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${mode === m ? "bg-dark text-on-dark" : "text-muted hover:text-ink"}`}
              >
                <Icon className="size-3.5" /> <span className="max-sm:sr-only">{label}</span>
              </button>
            ))}
          </div>
        </div>
        {/* floor with a 300 mm grid, tiles stand on the baseline */}
        <div
          className="relative mt-10 flex min-h-[calc(2400px*var(--k)_+_2rem)] items-end justify-center gap-10 border-b-2 border-ink/70 bg-[linear-gradient(90deg,rgb(30_46_40/0.07)_1px,transparent_1px),linear-gradient(0deg,rgb(30_46_40/0.07)_1px,transparent_1px)] pb-0 [background-position:center_bottom] [background-size:calc(300px*var(--k))_calc(300px*var(--k))] sm:gap-16"
        >
          {mode === "side" ? (
            <>
              {tile(A, "A", 0)}
              {tile(B, "B", 1)}
            </>
          ) : (
            <div className="relative" style={{ width: `calc(${Math.max(A.w, B.w)}px * var(--k))`, height: `calc(${Math.max(A.h, B.h)}px * var(--k))` }}>
              {[A, B].map((f, i) => (
                <div key={i} className="absolute bottom-0 left-0">
                  {tile(f, i ? "B" : "A", i)}
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="t-label mt-3 text-xs text-muted">Grid squares = 300 × 300 mm</p>
      </div>

      <div key={pair.join()} className="flex flex-col animate-[stageText_500ms_var(--ease-out-soft)_both]">
        <p className="t-overline text-xs font-semibold tracking-[0.16em] text-mineral uppercase">Compare sizes</p>
        <h3 className="t-h3 mt-2 text-ink">
          {pretty(A.label)} <span className="text-muted">vs</span> {pretty(B.label)}
        </h3>
        <p className="mt-3 text-body">
          {A.label === B.label ? (
            "Choose a second format to compare."
          ) : (
            <>
              One {pretty(big.label)} tile covers{" "}
              <span className="font-semibold text-ink">{factor.toLocaleString("en", { maximumFractionDigits: 2 })}×</span> the area of a {pretty(small.label)} tile.
            </>
          )}
        </p>
        <table className="mt-6 w-full overflow-hidden rounded-[4px] border border-line bg-surface text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="t-overline px-4 py-3 text-[0.6875rem] tracking-[0.16em] text-muted uppercase" scope="col">
                <span className="sr-only">Measure</span>
              </th>
              {[A, B].map((f, i) => (
                <th key={i} scope="col" className="t-label px-4 py-3 text-xs font-semibold" style={{ color: f.accent.deep }}>
                  <span className="mr-1.5 inline-grid size-5 place-items-center rounded-full text-xs text-white" style={{ background: f.accent.deep }}>
                    {i ? "B" : "A"}
                  </span>
                  {pretty(f.label)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="t-overline px-4 py-2.5 text-[0.6875rem] font-normal tracking-[0.16em] text-muted uppercase">{label}</th>
                <td className="px-4 py-2.5 font-serif text-ink tabular-nums">{fn(A)}</td>
                <td className="px-4 py-2.5 font-serif text-ink tabular-nums">{fn(B)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="t-label mt-4 text-xs text-muted">Pick any two format cards above — the newest choice replaces the older one.</p>
      </div>
    </div>
  );
}

/* ---------- studio ---------- */

export default function FormatStudio() {
  const [mode, setMode] = useState<"detail" | "compare">("detail");
  const [selected, setSelected] = useState("600×1200");
  const [pair, setPair] = useState<[string, string]>(["600×1200", "1200×2400"]);

  const choose = (label: string) => {
    if (mode === "detail") return setSelected(label);
    // compare: keep the two most recent picks
    setPair(p => (p.includes(label) ? p : [p[1], label]));
  };

  return (
    <section id="sizes" className="relative overflow-hidden">
      {/* Deep forest heading area with soft colour light */}
      <div className="surface-dark relative pt-20 pb-44 sm:pt-24 lg:pb-48">
        <span
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(40%_60%_at_8%_20%,rgb(134_174_179/0.22),transparent_70%),radial-gradient(35%_55%_at_92%_10%,rgb(201_168_107/0.22),transparent_70%),radial-gradient(40%_60%_at_70%_100%,rgb(86_106_138/0.28),transparent_70%)]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(0deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:60px_120px]"
        />
        <div className="wrap relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow !text-gold">Tile format studio</p>
            <h2 className="h2 !mb-0 max-w-[16ch] text-on-dark">See the formats at their true size</h2>
            <p className="mt-5 max-w-[52ch] text-[1.0625rem] text-on-dark/80">
              Seven formats from 300 × 300 to 1200 × 2400 mm, drawn in proportion. Fourteen ceramic ranges are 300 × 300 mm, five of our
              collections are 600 × 1200 mm, the 3D Collection and 60×60 CM Polished are 600 × 600 mm, and Large Format Tiles come in 1000 × 1000 and 1200 × 1200 mm.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div role="tablist" aria-label="Studio mode" className="flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur">
              {(
                [
                  ["detail", "Explore a format", Ruler],
                  ["compare", "Compare sizes", Columns2],
                ] as const
              ).map(([m, label, Icon]) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  aria-controls="format-panel"
                  onClick={() => setMode(m)}
                  className={`t-label flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition duration-300 ${
                    mode === m ? "bg-gold text-ink shadow" : "text-on-dark/80 hover:text-on-dark"
                  }`}
                >
                  <Icon className="size-4" /> {label}
                </button>
              ))}
            </div>
            <Link href="/#enquiry" className="link !text-gold">
              Ask for a custom size <ArrowRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Layered warm-ivory studio surface */}
      <div className="wrap relative -mt-36 pb-20 sm:pb-24 lg:-mt-40">
        <div className="rounded-[10px] bg-[linear-gradient(180deg,#fbf8f1_0%,var(--kx-warm-white)_60%)] p-4 shadow-[0_40px_80px_-40px_rgb(30_46_40/0.55)] ring-1 ring-black/5 sm:p-6 lg:p-8">
          <div className="flex items-baseline justify-between gap-3 px-1">
            <p className="t-overline text-xs tracking-[0.16em] text-muted uppercase">
              {mode === "detail" ? "Choose a format" : "Choose two formats to compare"}
            </p>
            <p className="t-label hidden text-xs text-muted sm:block">Dimensions in mm · true aspect ratios</p>
          </div>
          <div
            role="group"
            aria-label="Tile formats"
            className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0"
          >
            {FORMATS.map(f => {
              const inPair = pair.indexOf(f.label);
              return (
                <FormatCard
                  key={f.label}
                  f={f}
                  selected={mode === "detail" ? selected === f.label : inPair >= 0}
                  onSelect={() => choose(f.label)}
                  badge={
                    mode === "compare" && inPair >= 0 ? (
                      <span className="grid size-5 place-items-center rounded-full text-xs font-semibold text-white animate-[stageText_300ms_var(--ease-out-soft)_both]" style={{ background: f.accent.deep }}>
                        {inPair ? "B" : "A"}
                      </span>
                    ) : f.collections.length > 0 ? (
                      <span className="t-overline rounded-full bg-gold px-2 py-0.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-ink uppercase">In catalogue</span>
                    ) : null
                  }
                />
              );
            })}
          </div>

          <div id="format-panel" role="tabpanel" className="mt-6 border-t border-line pt-6 lg:mt-8 lg:pt-8">
            {mode === "detail" ? <FormatDetail key={selected} f={byLabel(selected)} /> : <CompareView pair={pair} />}
          </div>
        </div>
      </div>
    </section>
  );
}
