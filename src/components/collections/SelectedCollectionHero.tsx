"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { COLLECTION_GROUPS, COLLECTION_ORDER, COLLECTIONS, groupOf, productBySlug, type CollectionId } from "@/data/site";
import { ALL_IMAGE_SLUG, GROUP_TEXT, coverFace, coverRoom, plural, type View } from "./shared";

type Fact = [label: string, value: string];

/** Screen 2 banner — the selected collection only: real installation photo, name, description and facts */
export default function SelectedCollectionHero({
  view,
  countOf,
  total,
  onNavigate,
}: {
  view: Exclude<View, { kind: "overview" }>;
  countOf: (id: CollectionId) => number;
  total: number;
  onNavigate: (v: View) => void;
}) {
  const group = view.kind === "group" ? view.id : view.kind === "collection" ? groupOf(view.id) : undefined;
  let eyebrow: string, name: string, text: string, image: string | undefined, face: string | undefined, facts: Fact[];

  if (view.kind === "collection") {
    const c = COLLECTIONS[view.id];
    eyebrow = group ? `${COLLECTION_GROUPS[group].name} collection · series` : "Porcelain tile collection";
    name = c.name;
    text = c.text;
    image = coverRoom(view.id);
    face = coverFace(view.id);
    facts = [
      ["Products", plural(total)],
      ["Finish", c.finish],
      ["Size", c.size],
      ...(c.thickness ? ([["Thickness", c.thickness]] as Fact[]) : []),
      ["Faces", c.faces],
    ];
  } else if (view.kind === "group") {
    const g = COLLECTION_GROUPS[view.id];
    const first = COLLECTIONS[g.members[0]];
    eyebrow = "Porcelain tile collection";
    name = g.name;
    text = GROUP_TEXT[view.id];
    image = coverRoom(g.members[0]);
    face = undefined;
    facts = [
      ["Products", plural(total)],
      ["Series", g.members.map(m => COLLECTIONS[m].name).join(" · ")],
      ["Finish", first.finish],
      ["Size", first.size],
    ];
  } else {
    eyebrow = "Porcelain tiles";
    name = "All designs";
    text = "Every selected design across our porcelain tile collections, in one place.";
    image = productBySlug(ALL_IMAGE_SLUG)?.images.room;
    face = undefined;
    facts = [
      ["Products", plural(total)],
      ["Collections", String(COLLECTION_ORDER.length)],
      ["Sizes", "600×600 to 1200×1200 mm"],
    ];
  }

  return (
    <section
      key={view.kind === "all" ? "all" : `${view.kind}:${view.id}`}
      aria-labelledby="kx-hero-h"
      className="relative isolate overflow-hidden rounded-[10px] bg-dark text-on-dark shadow-[0_30px_60px_-40px_rgb(29_48_41/0.9)] motion-safe:animate-[stageRise_600ms_var(--ease-out-soft)_both]"
    >
      {image && (
        <Image src={image} alt={`${name} — installation`} fill preload sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover" />
      )}
      {/* dark green overlay: solid behind the text, opening up towards the photo */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(29_48_41/0.97)_0%,rgb(29_48_41/0.86)_45%,rgb(29_48_41/0.35)_100%)] md:bg-[linear-gradient(to_right,rgb(29_48_41/0.97)_0%,rgb(29_48_41/0.9)_38%,rgb(29_48_41/0.35)_68%,rgb(29_48_41/0.05)_100%)]"
      />

      <div className="grid min-h-[26rem] gap-8 p-6 sm:p-9 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:min-h-[30rem] lg:p-12">
        <div className="flex flex-col justify-end gap-4 pt-24 md:pt-0">
          <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase">{eyebrow}</p>
          <h1 id="kx-hero-h" className="t-display text-on-dark">
            {name}
          </h1>
          <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-on-dark/85">{text}</p>

          <dl className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] bg-white/12 ring-1 ring-white/15 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-[rgb(29_48_41/0.72)] px-4 py-3 backdrop-blur-sm">
                <dt className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase">{k}</dt>
                <dd className="mt-0.5 text-[0.9375rem] leading-snug font-medium text-on-dark">{v}</dd>
              </div>
            ))}
          </dl>

          {/* a parent collection's series: switch between them without returning to the overview */}
          {group && (
            <div className="mt-2">
              <p className="t-label mb-2 text-xs text-on-dark/70">{view.kind === "group" ? "Choose a series" : `Series in ${COLLECTION_GROUPS[group].name}`}</p>
              <div role="group" aria-label={`${COLLECTION_GROUPS[group].name} series`} className="flex flex-wrap gap-2">
                {COLLECTION_GROUPS[group].members.map(m => {
                  const on = view.kind === "collection" && view.id === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={on}
                      onClick={() => !on && onNavigate({ kind: "collection", id: m })}
                      className={`t-label inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-sm font-semibold transition ${
                        on ? "bg-gold text-ink" : "cursor-pointer bg-white/10 text-on-dark ring-1 ring-white/30 hover:bg-white/20 hover:ring-gold"
                      }`}
                    >
                      <span className="relative size-7 overflow-hidden rounded-full ring-1 ring-black/15">
                        {coverFace(m) && <Image src={coverFace(m)!} alt="" fill sizes="28px" className="object-cover" />}
                      </span>
                      {COLLECTIONS[m].name}
                      <span className={`text-xs font-normal ${on ? "text-ink/70" : "text-on-dark/70"}`}>{countOf(m)}</span>
                      {on ? <Check className="size-3.5" strokeWidth={3} /> : <ArrowRight className="size-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* the actual tile, standing on the photo side */}
        {face && (
          <div className="hidden items-end justify-end md:flex">
            <span className="relative block h-56 w-28 overflow-hidden rounded-[3px] shadow-[8px_12px_0_-2px_rgb(0_0_0/0.25)] ring-1 ring-white/50 lg:h-64 lg:w-32">
              <Image src={face} alt={`${name} tile face`} fill sizes="128px" className="object-cover" />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
