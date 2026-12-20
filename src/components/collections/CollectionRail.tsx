"use client";

import Image from "next/image";
import { COLLECTION_GROUPS, COLLECTIONS, groupOf, type CollectionId } from "@/data/site";
import { GROUP_IDS, SINGLE_IDS, coverFace, type View } from "./shared";

/**
 * Selected-collection view: every other collection stays one click away. A quiet strip of real tile
 * faces and names (no cards, no badges); the current collection is marked with a gold rule.
 */
export default function CollectionRail({
  view,
  countOf,
  onNavigate,
}: {
  view: View;
  countOf: (id: CollectionId) => number;
  onNavigate: (v: View) => void;
}) {
  const currentGroup = view.kind === "group" ? view.id : view.kind === "collection" ? groupOf(view.id) : undefined;
  const items = [
    ...GROUP_IDS.map(id => ({
      key: id,
      name: COLLECTION_GROUPS[id].name,
      face: coverFace(COLLECTION_GROUPS[id].members[0]),
      count: COLLECTION_GROUPS[id].members.reduce((n, m) => n + countOf(m), 0),
      active: currentGroup === id,
      to: { kind: "group", id } as View,
    })),
    ...SINGLE_IDS.filter(id => countOf(id) > 0).map(id => ({
      key: id,
      name: COLLECTIONS[id].name,
      face: coverFace(id),
      count: countOf(id),
      active: view.kind === "collection" && view.id === id,
      to: { kind: "collection", id } as View,
    })),
  ];

  return (
    <nav aria-label="Collections" className="-mx-5 mt-6 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
      <ul className="flex min-w-max border-b border-line sm:min-w-0">
        {items.map(it => (
          <li key={it.key} className="sm:flex-1">
            <button
              type="button"
              onClick={() => !it.active && onNavigate(it.to)}
              aria-current={it.active ? "true" : undefined}
              className={`group relative flex w-full items-center gap-3 py-3 pr-5 text-left transition-colors ${it.active ? "cursor-default" : "cursor-pointer"}`}
            >
              <span className="relative h-10 w-5 shrink-0 overflow-hidden ring-1 ring-black/10">
                {it.face && <Image src={it.face} alt="" fill sizes="20px" className="object-cover transition-transform duration-500 group-hover:scale-110" />}
              </span>
              <span className="min-w-0">
                <span className={`t-h4 block truncate !text-[1rem] transition-colors ${it.active ? "text-ink" : "text-muted group-hover:text-ink"}`}>{it.name}</span>
                <span className="t-meta block text-muted tabular-nums">{it.count}</span>
              </span>
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gold transition-transform duration-500 ease-(--ease-out-soft) ${
                  it.active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
