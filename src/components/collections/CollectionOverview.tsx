"use client";

import { ArrowRight } from "lucide-react";
import type { CollectionId, GroupId } from "@/data/site";
import CollectionCard, { GroupCollectionCard } from "./CollectionCard";
import { GROUP_IDS, SINGLE_IDS } from "./shared";

/** Screen 1 — collection cards only. Choosing a collection or series is the primary action. */
export default function CollectionOverview({
  headingAs: Heading = "h2",
  countOf,
  total,
  onOpenGroup,
  onOpenCollection,
  onOpenAll,
}: {
  headingAs?: "h1" | "h2";
  countOf: (id: CollectionId) => number;
  total: number;
  onOpenGroup: (id: GroupId) => void;
  onOpenCollection: (id: CollectionId) => void;
  onOpenAll: () => void;
}) {
  const singles = SINGLE_IDS.filter(id => countOf(id) > 0);
  return (
    <section aria-labelledby="kx-col-h" className="motion-safe:animate-[stageText_450ms_var(--ease-out-soft)_both]">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-[44rem]">
          <p className="eyebrow">Porcelain tiles</p>
          <Heading id="kx-col-h" className="t-h1 text-ink">
            Porcelain &amp; Ceramic Tile Collections
          </Heading>
          <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-relaxed text-body">
            Discover our carefully selected porcelain tile collections. Choose a collection — or one of its series — to see its designs.
          </p>
        </div>
        <p className="t-label text-sm text-muted lg:text-right">
          {total} selected designs
        </p>
      </div>

      {/* parent collections, each with its series inside */}
      <div className="grid gap-5 md:grid-cols-2">
        {GROUP_IDS.map((id, i) => (
          <GroupCollectionCard key={id} id={id} countOf={countOf} delay={80 * i} onOpenGroup={() => onOpenGroup(id)} onOpenSeries={onOpenCollection} />
        ))}
      </div>

      {/* collections without series */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {singles.map((id, i) => (
          <CollectionCard key={id} id={id} total={countOf(id)} delay={180 + 70 * i} onOpen={() => onOpenCollection(id)} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-[10px] border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center">
        <p className="text-[0.9375rem] text-body">Prefer to see everything at once?</p>
        <button type="button" onClick={onOpenAll} className="btn btn-outline btn-sm">
          View all {total} designs <ArrowRight />
        </button>
      </div>
    </section>
  );
}
