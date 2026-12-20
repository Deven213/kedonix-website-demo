"use client";

import { ArrowLeft, ChevronRight } from "lucide-react";
import { COLLECTION_GROUPS, COLLECTIONS, groupOf } from "@/data/site";
import type { View } from "./shared";

/** "← All Collections" plus the trail: All Collections › Glossy › Glossy Series */
export default function CollectionBreadcrumb({ view, onNavigate }: { view: View; onNavigate: (v: View) => void }) {
  const group = view.kind === "group" ? view.id : view.kind === "collection" ? groupOf(view.id) : undefined;
  const crumbs: { label: string; to?: View }[] = [{ label: "All Collections", to: { kind: "overview" } }];
  if (view.kind === "all") crumbs.push({ label: "All designs" });
  if (group) crumbs.push({ label: COLLECTION_GROUPS[group].name, to: view.kind === "collection" ? { kind: "group", id: group } : undefined });
  if (view.kind === "collection") crumbs.push({ label: COLLECTIONS[view.id].name });

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <button
        type="button"
        onClick={() => onNavigate({ kind: "overview" })}
        className="t-label group/back inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface py-2 pr-4 pl-3 text-sm font-semibold text-ink transition hover:border-gold hover:bg-gold-soft"
      >
        <ArrowLeft className="size-4 transition-transform group-hover/back:-translate-x-0.5" /> All Collections
      </button>
      <nav aria-label="Collection" className="t-label flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-muted">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
              {c.to && !last ? (
                <button type="button" onClick={() => onNavigate(c.to!)} className="cursor-pointer underline-offset-4 hover:text-ink hover:underline">
                  {c.label}
                </button>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-semibold text-ink" : ""}>
                  {c.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
