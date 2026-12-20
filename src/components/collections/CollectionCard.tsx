"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { COLLECTION_GROUPS, COLLECTIONS, type CollectionId, type GroupId } from "@/data/site";
import { GROUP_TEXT, coverFace, coverRoom, plural } from "./shared";

/** Card shell: large real installation photo, bottom gradient, gold edge on hover, entrance */
function Shell({ image, imageAlt, className = "", delay, children }: { image?: string; imageAlt: string; className?: string; delay: number; children: ReactNode }) {
  return (
    <article
      style={{ animationDelay: `${delay}ms` }}
      className={`group/card relative isolate flex flex-col justify-end overflow-hidden rounded-[10px] bg-dark shadow-[0_0_0_1px_rgb(29_48_41/0.06),0_22px_44px_-34px_rgb(29_48_41/0.9)] transition-[translate,box-shadow] duration-500 ease-(--ease-out-soft) hover:shadow-[0_0_0_1.5px_rgb(203_166_106/0.9),0_30px_56px_-34px_rgb(29_48_41/0.95)] motion-safe:animate-[stageRise_700ms_var(--ease-out-soft)_both] motion-safe:hover:-translate-y-1 ${className}`}
    >
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="-z-10 object-cover transition-transform duration-[1400ms] ease-(--ease-out-soft) motion-safe:group-hover/card:scale-[1.05]"
        />
      )}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(29_48_41/0.96)_0%,rgb(29_48_41/0.74)_40%,rgb(29_48_41/0.12)_75%,rgb(29_48_41/0)_100%)]"
      />
      {children}
    </article>
  );
}

const CountBadge = ({ n }: { n: number }) => (
  <span className="t-label inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">{plural(n)}</span>
);

/** A series inside its parent card: real tile thumbnail, name, count, arrow — opens only that series */
function SeriesOption({ id, total, onSelect }: { id: CollectionId; total: number; onSelect: () => void }) {
  const face = coverFace(id);
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group/opt relative z-10 flex min-h-14 min-w-0 cursor-pointer items-center gap-3 rounded-[8px] bg-white/10 p-2 pr-3 text-left text-on-dark ring-1 ring-white/25 backdrop-blur-md transition-[background-color,box-shadow] duration-300 outline-none hover:bg-white/20 hover:ring-gold focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[5px] ring-1 ring-black/15">
        {face && <Image src={face} alt="" fill sizes="44px" className="object-cover transition-transform duration-500 group-hover/opt:scale-110" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.9375rem] leading-tight font-semibold">{COLLECTIONS[id].name}</span>
        <span className="t-label block text-xs text-on-dark/70">
          {plural(total)} · {COLLECTIONS[id].finish}
        </span>
      </span>
      <ArrowRight aria-hidden className="size-4 shrink-0 text-gold transition-transform duration-300 group-hover/opt:translate-x-0.5" />
    </button>
  );
}

/** Parent collection (Glossy, Matt): its two series are chosen directly inside the card */
export function GroupCollectionCard({
  id,
  countOf,
  onOpenGroup,
  onOpenSeries,
  delay,
}: {
  id: GroupId;
  countOf: (id: CollectionId) => number;
  onOpenGroup: () => void;
  onOpenSeries: (id: CollectionId) => void;
  delay: number;
}) {
  const g = COLLECTION_GROUPS[id];
  const first = COLLECTIONS[g.members[0]];
  const total = g.members.reduce((n, m) => n + countOf(m), 0);
  return (
    <Shell image={coverRoom(g.members[0])} imageAlt={`${g.name} tiles installed in an interior`} delay={delay} className="min-h-[30rem] lg:min-h-[34rem]">
      <button
        type="button"
        onClick={onOpenGroup}
        className="absolute inset-0 z-0 cursor-pointer rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
      >
        <span className="sr-only">Open {g.name}: {g.members.length === 2 ? "both series" : `all ${g.members.length} series`}</span>
      </button>
      <div className="pointer-events-none relative flex flex-col gap-3 p-6 sm:p-8">
        <span className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase">
          {first.finish} · {first.size} · {g.members.length} series
        </span>
        <h3 className="t-h2 text-on-dark">{g.name}</h3>
        <div>
          <CountBadge n={total} />
        </div>
        <p className="max-w-[40ch] text-[0.9375rem] leading-snug text-on-dark/80">{GROUP_TEXT[id]}</p>
        <div role="group" aria-label={`${g.name} series`} className="pointer-events-auto mt-2 grid gap-2 sm:grid-cols-2">
          {g.members.map(m => (
            <SeriesOption key={m} id={m} total={countOf(m)} onSelect={() => onOpenSeries(m)} />
          ))}
        </div>
      </div>
    </Shell>
  );
}

/** A collection without series: background photo, title, short text, size/finish, count, gold arrow */
export default function CollectionCard({ id, total, onOpen, delay }: { id: CollectionId; total: number; onOpen: () => void; delay: number }) {
  const c = COLLECTIONS[id];
  return (
    <Shell image={coverRoom(id)} imageAlt={`${c.name} installation`} delay={delay} className="min-h-[20rem] lg:min-h-[23rem]">
      <button
        type="button"
        onClick={onOpen}
        className="absolute inset-0 z-0 cursor-pointer rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
      >
        <span className="sr-only">Open {c.name}</span>
      </button>
      {/* the actual tile — the product leads, the room shows it installed */}
      {coverFace(id) && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-4 right-4 h-24 w-12 overflow-hidden rounded-[2px] shadow-[4px_6px_0_-1px_rgb(0_0_0/0.3)] ring-1 ring-white/50 transition-transform duration-700 ease-(--ease-out-soft) group-hover/card:-translate-y-1 group-hover/card:rotate-2"
        >
          <Image src={coverFace(id)!} alt="" fill sizes="48px" className="object-cover" />
        </span>
      )}
      <div className="pointer-events-none relative flex flex-col gap-2 p-5 sm:p-6">
        <span className="t-overline truncate text-[0.6875rem] tracking-[0.16em] text-gold uppercase" title={`${c.finish} · ${c.size}`}>
          {c.finish} · {c.size}
        </span>
        <h3 className="t-h3 text-on-dark">{c.name}</h3>
        <p className="line-clamp-2 text-[0.875rem] leading-snug text-on-dark/80">{c.text}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <CountBadge n={total} />
          <span
            aria-hidden
            className="grid size-11 place-items-center rounded-full bg-gold text-ink shadow-[0_6px_16px_-6px_rgb(0_0_0/0.5)] transition-transform duration-300 ease-(--ease-out-soft) group-hover/card:translate-x-1"
          >
            <ArrowRight className="size-5" />
          </span>
        </div>
      </div>
    </Shell>
  );
}
