"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { COLOUR_FAMILIES, productBySlug, type ColourFamily } from "@/data/site";
import ShowroomStage, { familyLabel, usePools, type FamilyKey } from "./ShowroomStage";

const PRIMARY_COUNT = 4; // All colours + the first four families stay visible; the rest sit behind "Show more"

type Category = { key: FamilyKey; label: string; count: number };

// Families that actually have website-visible designs, in display order; counts come from the data
function useFamilies() {
  const pools = usePools();
  const families: Category[] = (Object.keys(COLOUR_FAMILIES) as ColourFamily[])
    .map(key => ({ key: key as FamilyKey, label: COLOUR_FAMILIES[key].label, count: pools[key].length }))
    .filter(f => f.count > 0);
  const all: Category = { key: "all", label: "All Colours", count: pools.all.length };
  return { pools, families, all, primary: [all, ...families.slice(0, PRIMARY_COUNT)], more: families.slice(PRIMARY_COUNT) };
}

const PREVIEW_DELAY = 80; // hover intent: ignore pointers just passing through
const RESTORE_DELAY = 180; // after leaving the list, fall back to the persistent selection
const LAYER_MS = 420; // outgoing composition is removed after its fade

function Swatch({ family, size = "size-5" }: { family: FamilyKey; size?: string }) {
  if (family === "all") {
    // quartered disc of four real tile tones
    return (
      <span className={`${size} grid shrink-0 grid-cols-2 overflow-hidden rounded-full ring-1 ring-white/25`} aria-hidden>
        {(["teal", "bronze", "white", "charcoal"] as ColourFamily[]).map(f => (
          <span key={f} style={{ background: COLOUR_FAMILIES[f].swatch }} />
        ))}
      </span>
    );
  }
  const rep = productBySlug(COLOUR_FAMILIES[family].rep);
  return (
    <span className={`${size} relative shrink-0 overflow-hidden rounded-full ring-1 ring-white/25`} style={{ background: COLOUR_FAMILIES[family].swatch }} aria-hidden>
      {rep && <Image src={rep.images.face} alt="" fill sizes="24px" className="object-cover" />}
    </span>
  );
}


/** One compact selector row: click selects (persistent), mouse hover previews (transient) */
function ColourRow({
  f,
  active,
  previewed,
  onSelect,
  onPreview,
}: {
  f: Category;
  active: boolean;
  previewed: boolean;
  onSelect: (k: FamilyKey) => void;
  onPreview: (k: FamilyKey) => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onSelect(f.key)}
        onPointerEnter={e => e.pointerType === "mouse" && onPreview(f.key)}
        className={`group relative flex min-h-[34px] w-full cursor-pointer items-center gap-3 rounded-[2px] py-1.5 pr-3 pl-3.5 text-left transition-colors duration-200 ${
          active ? "bg-mineral text-on-dark" : previewed ? "bg-white/[0.07] text-on-dark" : "text-on-dark-muted hover:text-on-dark"
        }`}
      >
        <span aria-hidden className={`absolute inset-y-1 left-0 w-0.5 rounded-full bg-gold transition-transform duration-300 ${active ? "scale-y-100" : "scale-y-0"}`} />
        <Swatch family={f.key} />
        <span className="t-nav flex-1 truncate text-[0.875rem]">{f.label}</span>
        <span className="t-label text-xs tabular-nums opacity-80">{f.count}</span>
      </button>
    </li>
  );
}

type Layer = { id: number; family: FamilyKey; leaving?: boolean; still?: boolean };

export default function ColourShowroom() {
  const { pools: POOLS, families: FAMILIES, all: ALL, primary: PRIMARY, more: MORE } = useFamilies();
  // Persistent selection (click / tap) and transient hover preview are kept separate
  const [selected, setSelected] = useState<FamilyKey>("all");
  const [preview, setPreview] = useState<FamilyKey | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, family: "all", still: true }]);
  const nextId = useRef(1);
  const selectedRef = useRef<FamilyKey>("all");
  const timers = useRef<{ preview?: number; restore?: number; cleanup?: number }>({});

  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(id => window.clearTimeout(id));
  }, []);

  /** Swap the showroom composition: the current layer fades out on top while the new one rises in */
  const show = (family: FamilyKey) => {
    setLayers(ls => {
      const current = ls[ls.length - 1];
      if (current.family === family) return ls;
      return [{ ...current, leaving: true }, { id: nextId.current++, family }];
    });
    window.clearTimeout(timers.current.cleanup);
    timers.current.cleanup = window.setTimeout(() => setLayers(ls => ls.slice(-1)), LAYER_MS);
  };

  const select = (family: FamilyKey) => {
    window.clearTimeout(timers.current.preview);
    window.clearTimeout(timers.current.restore);
    selectedRef.current = family;
    setSelected(family);
    setPreview(null);
    show(family);
  };

  const startPreview = (family: FamilyKey) => {
    window.clearTimeout(timers.current.restore);
    window.clearTimeout(timers.current.preview);
    timers.current.preview = window.setTimeout(() => {
      setPreview(family);
      show(family);
    }, PREVIEW_DELAY);
  };

  const endPreview = () => {
    window.clearTimeout(timers.current.preview);
    timers.current.restore = window.setTimeout(() => {
      setPreview(null);
      show(selectedRef.current);
    }, RESTORE_DELAY);
  };

  const displayed = layers[layers.length - 1].family;
  const isPreviewing = preview !== null && preview !== selected;
  const exploreHref = displayed === "all" ? "/products" : `/products?collection=all&colour=${displayed}`;
  // keep a selected colour visible even when the list is collapsed
  const pinned = !expanded ? MORE.find(f => f.key === selected) : undefined;

  const row = (f: Category) => (
    <ColourRow
      key={f.key}
      f={f}
      active={selected === f.key}
      previewed={preview === f.key && selected !== f.key}
      onSelect={select}
      onPreview={startPreview}
    />
  );

  return (
    <section id="colours" aria-labelledby="colours-title" className="surface-dark relative overflow-hidden">
      <div className="wrap py-[clamp(56px,7vw,92px)]">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-12 xl:grid-cols-[280px_1fr]">
          {/* Colour selector */}
          <div className="min-w-0">
            <p className="eyebrow !text-gold">Discover by colour</p>
            <h2 id="colours-title" className="t-h2">
              Find your perfect tile colour
            </h2>
            <p className="mt-3 max-w-[42ch] text-[0.9375rem] leading-relaxed text-on-dark/85">
              Explore our curated porcelain tile designs by colour. Discover distinctive finishes, patterns and surfaces for
              residential, commercial and hospitality spaces.
            </p>
            <p className="t-label mt-3 max-w-[42ch] text-[0.8125rem] leading-relaxed text-on-dark-muted">
              Select a colour to discover matching tile designs and preview them in real interior spaces.
            </p>

            {/* Mobile / tablet: compact horizontal swatches (tap to select) */}
            <div role="group" aria-label="Choose a colour" className="-mx-5 mt-6 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:hidden">
              {[ALL, ...FAMILIES].map(f => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={selected === f.key}
                  onClick={e => {
                    select(f.key);
                    e.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
                  }}
                  className={`flex min-h-11 shrink-0 cursor-pointer snap-start items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-1.5 transition ${
                    selected === f.key ? "border-gold bg-mineral text-on-dark" : "border-line-dark text-on-dark-muted hover:text-on-dark"
                  }`}
                >
                  <Swatch family={f.key} size="size-7" />
                  <span className="t-label whitespace-nowrap">{f.label}</span>
                  <span className="t-label text-xs opacity-70">{f.count}</span>
                </button>
              ))}
            </div>

            {/* Desktop: compact selector with Show more */}
            <div className="mt-7 hidden border-y border-line-dark py-2 lg:block" onPointerLeave={e => e.pointerType === "mouse" && endPreview()}>
              <ul role="group" aria-label="Choose a colour" className="grid gap-0.5">
                {PRIMARY.map(row)}
                {pinned && row(pinned)}
              </ul>
              {/* smooth height animation without measuring: grid rows 0fr → 1fr */}
              <div
                id="more-colours"
                className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-soft) motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                inert={!expanded}
              >
                <ul className="grid min-h-0 gap-0.5 overflow-hidden">
                  {MORE.map(row)}
                </ul>
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="more-colours"
                  onClick={() => setExpanded(x => !x)}
                  className="t-label font-semibold flex cursor-pointer items-center gap-2 rounded-[2px] px-3.5 py-2 text-gold transition-colors hover:bg-white/[0.05]"
                >
                  {expanded ? "Show less" : `Show ${MORE.length} more colours`}
                  <ChevronDown className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {selected !== "all" && (
                  <button type="button" onClick={() => select("all")} className="t-label font-semibold inline-flex cursor-pointer items-center gap-1.5 px-2 py-2 text-on-dark-muted transition hover:text-gold">
                    <X className="size-3.5" /> Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live showroom */}
          <div className="min-w-0">
            <div className="relative" aria-live="polite" aria-atomic="false">
              {layers.map(l => (
                <ShowroomStage key={l.id} family={l.family} leaving={l.leaving} still={l.still} />
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-line-dark pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="t-label min-h-5 text-on-dark-muted">
                {isPreviewing ? (
                  <>
                    <span className="text-gold">Previewing</span> · click to keep {familyLabel(displayed)}
                  </>
                ) : (
                  <>
                    Discover featured designs from our selected colour family.{" "}
                    <span className="text-on-dark/60">
                      Showing {Math.min(5, POOLS[displayed].length)} of {POOLS[displayed].length}.
                    </span>
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={exploreHref} className="btn" aria-label={displayed === "all" ? "Explore collections" : `Explore ${familyLabel(displayed)} designs`}>
                  Explore Collection <ArrowRight />
                </Link>
                <Link href="/products?collection=all" className="btn btn-ghost" aria-label={`View all ${ALL.count} designs`}>
                  View All Designs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
