"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Bath, Briefcase, ChefHat, ConciergeBell, Sofa, Sparkles, Store, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { APPLICATION_DETAILS, productBySlug } from "@/data/site";

const ICONS: Record<string, LucideIcon> = {
  Reception: ConciergeBell,
  Kitchen: ChefHat,
  "Salon & Spa": Sparkles,
  Offices: Briefcase,
  "Living Room": Sofa,
  "Restaurants & Hotels": UtensilsCrossed,
  Bathroom: Bath,
  Showroom: Store,
};

/**
 * Product page: the application areas this design's catalogue lists, as a compact picker with a real
 * installation of the chosen space. (The homepage shows the spaces editorially in ApplicationSpaces.)
 */
export default function ApplicationAreas({ areas }: { areas: string[] }) {
  const [active, setActive] = useState(areas[0]);
  const panelId = useId();
  const detail = APPLICATION_DETAILS[active];
  const room = detail && productBySlug(detail.room);

  return (
    <div>
      <ul role="group" aria-label="Application areas" className="grid grid-cols-2 content-start gap-2 sm:grid-cols-4 lg:grid-cols-2">
        {areas.map(a => {
          const Icon = ICONS[a] ?? Store;
          const selected = a === active;
          return (
            <li key={a}>
              <button
                type="button"
                aria-pressed={selected}
                aria-controls={panelId}
                onClick={() => setActive(a)}
                className={`group flex h-full min-h-12 w-full cursor-pointer items-center gap-3 rounded-[3px] border px-2.5 py-2 text-left transition-colors duration-300 ${
                  selected ? "border-dark bg-dark text-on-dark" : "border-line bg-surface text-ink hover:border-mineral/40 hover:bg-bg"
                }`}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-[2px] transition-colors duration-300 ${
                    selected ? "bg-mineral text-gold" : "bg-bg-alt text-mineral group-hover:bg-dark group-hover:text-gold"
                  }`}
                  aria-hidden
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </span>
                <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
                  <span className="t-nav text-[0.8125rem] leading-snug">{a}</span>
                  <ArrowRight
                    className={`size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${selected ? "text-gold" : "text-muted group-hover:text-mineral"}`}
                    aria-hidden
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {detail && room && (
        <div id={panelId} aria-live="polite" className="mt-3 grid grid-cols-[112px_1fr] overflow-hidden rounded-[3px] border border-line bg-surface sm:grid-cols-[150px_1fr]">
          <Link
            key={active}
            href={`/products/${room.slug}`}
            className="group relative block h-full min-h-28 animate-[stageRise_380ms_var(--ease-out-soft)_both] overflow-hidden bg-well"
            aria-label={`${active}: shown with ${room.name}`}
          >
            <Image src={room.images.room} alt="" fill sizes="150px" className="object-cover transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.04]" />
          </Link>
          <div key={`${active}-text`} className="animate-[stageText_360ms_var(--ease-out-soft)_80ms_both] p-3.5">
            <p className="t-label text-xs text-ink">{detail.title}</p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-muted">{detail.text}</p>
            <Link href={`/products/${room.slug}`} className="t-label mt-2 inline-block text-xs text-mineral underline-offset-4 hover:underline">
              In the photo: {room.name}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
