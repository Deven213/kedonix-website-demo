"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowUpRight, Bath, Briefcase, Building, CookingPot, Sofa, Sparkles, Store, Utensils, type LucideIcon } from "lucide-react";
import { APPLICATION_COLLECTIONS, APPLICATION_DETAILS, APPLICATIONS, COLLECTIONS, productBySlug } from "@/data/site";

// Display order, the name shown on the homepage and an icon for each space (keys are the catalogue's own names)
const SPACES: { area: string; label: string; Icon: LucideIcon }[] = [
  { area: "Living Room", label: "Living Rooms", Icon: Sofa },
  { area: "Bathroom", label: "Bathrooms", Icon: Bath },
  { area: "Kitchen", label: "Kitchens", Icon: CookingPot },
  { area: "Restaurants & Hotels", label: "Restaurants & Hotels", Icon: Utensils },
  { area: "Reception", label: "Receptions", Icon: Building },
  { area: "Offices", label: "Offices", Icon: Briefcase },
  { area: "Salon & Spa", label: "Salons & Spas", Icon: Sparkles },
  { area: "Showroom", label: "Showrooms & Retail", Icon: Store },
];

/**
 * Application areas: where the tiles are used. A compact grid of the eight spaces; hovering, focusing or tapping
 * one shows what matters in that space, with an example design from the catalogues.
 */
export default function ApplicationSpaces() {
  const spaces = SPACES.filter(s => APPLICATIONS.includes(s.area) && APPLICATION_DETAILS[s.area]);
  const [active, setActive] = useState(spaces[0]?.area);
  const panelId = useId();

  return (
    <section id="applications" aria-labelledby="applications-title" className="surface-dark section !pt-[clamp(52px,7.4vw,98px)] !pb-[clamp(40px,5vw,68px)] overflow-hidden border-t border-line-dark">
      <div className="wrap">
        <div className="reveal grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow !text-gold">Application areas</p>
            <h2 id="applications-title" className="h2 !mb-0 !text-[clamp(1.625rem,1.3rem+1.3vw,2.375rem)] text-on-dark">
              Where the tiles are used
            </h2>
          </div>
          <div className="text-base text-on-dark/80">
            <p>Our catalogues design for eight kinds of space. Hover over or tap a space to see what matters there.</p>
            <p className="t-label mt-3 text-[0.8125rem] text-on-dark-muted">
              Listed for all eight spaces:{" "}
              {APPLICATION_COLLECTIONS.map((id, i) => (
                <span key={id}>
                  {i > 0 && (i === APPLICATION_COLLECTIONS.length - 1 ? " and " : ", ")}
                  <Link href={`/products?collection=${id}`} className="text-gold underline-offset-4 hover:underline">
                    {COLLECTIONS[id].name}
                  </Link>
                </span>
              ))}
              .
            </p>
          </div>
        </div>

        <div className="reveal mt-8">
          <ul role="group" aria-label="Application areas" className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:gap-2.5">
            {spaces.map(({ area, label, Icon }) => {
              const selected = area === active;
              return (
                <li key={area}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls={panelId}
                    onClick={() => setActive(area)}
                    onMouseEnter={() => setActive(area)}
                    onFocus={() => setActive(area)}
                    className={`group flex h-full w-full cursor-pointer items-center gap-3 rounded-[3px] border px-3.5 py-3.5 text-left transition-colors duration-300 sm:px-4 lg:py-4 ${
                      selected
                        ? "border-gold/70 bg-gold/[0.09]"
                        : "border-line-dark bg-white/[0.025] hover:border-gold/45 hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon aria-hidden className="size-[22px] shrink-0 text-[#E2C17A]" strokeWidth={1.75} />
                    <span className={`text-[0.875rem] leading-snug font-medium transition-colors sm:text-[0.9375rem] ${selected ? "text-on-dark" : "text-on-dark/85 group-hover:text-on-dark"}`}>
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* the chosen space: what matters there, and a design from the catalogues shown in that setting */}
          {/* All eight descriptions sit in one grid cell, so the panel is always as tall as the longest and nothing
              below it moves when the choice changes; only the chosen one is visible. */}
          <div id={panelId} aria-live="polite" className="mt-3 grid rounded-[3px] border border-line-dark bg-white/[0.025] lg:mt-3.5">
            {spaces.map(({ area, label, Icon }) => {
              const detail = APPLICATION_DETAILS[area];
              const room = productBySlug(detail.room);
              const shown = area === active;
              return (
                <div
                  key={area}
                  aria-hidden={!shown}
                  className={`[grid-area:1/1] px-4 py-4 transition-opacity duration-300 sm:px-5 lg:flex lg:items-center lg:gap-8 lg:py-5 ${shown ? "opacity-100" : "invisible opacity-0"}`}
                >
                  <div className="lg:flex-1">
                    <p className="t-overline flex items-center gap-2 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">
                      <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
                      {label}
                    </p>
                    <h3 className="t-h3 mt-1 !leading-[1.2] !text-[clamp(1.125rem,1.04rem+0.4vw,1.375rem)] text-on-dark">{detail.title}</h3>
                    <p className="mt-1.5 max-w-[68ch] text-[0.875rem] leading-[1.55] text-on-dark/80">{detail.text}</p>
                  </div>
                  {room && (
                    <Link
                      href={`/products/${room.slug}`}
                      tabIndex={shown ? undefined : -1}
                      className="t-label mt-3 inline-flex shrink-0 items-center gap-1.5 text-xs text-on-dark-muted underline-offset-4 transition-colors hover:text-gold hover:underline lg:mt-0"
                    >
                      Example design: {room.name} · {room.collection}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
