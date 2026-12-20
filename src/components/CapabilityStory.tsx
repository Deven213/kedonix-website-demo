"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { STEPS, WHY } from "@/data/site";

const textOf = (list: { title: string; text: string }[], title: string) => list.find(i => i.title === title)?.text ?? "";

// Real KEDONIX photographs (public/company), one per chapter: the tile manufacturing line (infrastructure),
// the production hall with machinery and tile racks (plant facility), surface inspection, and the showroom.
// Descriptions reuse the site's existing sentences; the four headings are the section's own.
const STORY = [
  {
    title: "Infrastructure",
    text: textOf(WHY, "Production"),
    image: "/company/tile-manufacturing-line.webp",
    alt: "Tile manufacturing line at the KEDONIX plant in Morbi: glazed tiles moving along a roller conveyor out of a sectioned machine marked A to D",
    // portrait photo in landscape frames: keep the conveyor, the tiles and the A–D machine in view
    position: "50% 56%",
    href: "/products",
  },
  {
    title: "Plant Facility",
    text: textOf(STEPS, "Order and QC"),
    image: "/company/plant-facility.jpg",
    alt: "KEDONIX tile factory hall in Morbi with a long steel-truss roof, production machinery along the left and racks of packed tiles on the right",
    // landscape crops keep the machinery and the tile racks in frame rather than the roof
    position: "50% 62%",
    href: "/#sizes",
  },
  {
    title: "Quality Control",
    text: textOf(WHY, "Quality checks"),
    image: "/company/quality-inspection.webp",
    alt: "A KEDONIX porcelain tile surface being checked with a straight edge and measuring strips during quality inspection",
  },
  {
    title: "Make in India",
    text: "Porcelain tiles, ceramic tiles and sanitaryware, manufactured, checked and packed in India and shipped to your port.",
    image: "/company/showroom.webp",
    alt: "KEDONIX showroom with white marble-look porcelain tiles displayed floor to ceiling around a seating area",
    href: "/export-network",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The manufacturing story: one large photograph that follows the reader. On desktop the image stays in place
 * while the four chapters scroll past (the chapter in the middle of the screen is active; hovering or focusing
 * a chapter also selects it). On smaller screens every chapter shows its own photograph — nothing depends on hover.
 */
export default function CapabilityStory() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // the chapter nearest the middle of the viewport becomes active (desktop layout only); normal scrolling is
  // never intercepted — this only reads positions
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const pick = () => {
      if (!desktop.matches) return;
      const mid = window.innerHeight / 2;
      let best = 0, dist = Infinity;
      items.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) [best, dist] = [i, d];
      });
      setActive(prev => (prev === best ? prev : best));
    };
    // at most one measurement per frame, however fast the scroll events arrive
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), pick()));
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const otherWhy = WHY.filter(w => w.title !== "Production" && w.title !== "Quality checks");

  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="wrap">
        <div className="reveal max-w-[60rem]">
          <p className="eyebrow">Why Kedonix</p>
          <h2 id="why-title" className="t-h1 text-ink">
            Manufactured in Morbi, Gujarat. Exported from India.
          </h2>
          <p className="lead mt-5">One manufacturer for production, quality checks, packing and shipping — so you are not chasing several suppliers.</p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-12">
          {/* desktop: one photograph that stays while the chapters scroll */}
          <div className="hidden lg:col-span-7 lg:block">
            <figure className="sticky top-[calc(var(--header-h)+28px)] h-[min(78vh,720px)] overflow-hidden bg-dark">
              {STORY.map((s, i) => (
                <Image
                  key={s.image}
                  src={s.image}
                  alt={i === active ? s.alt : ""}
                  aria-hidden={i !== active}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  style={{ objectPosition: (s as { position?: string }).position }}
                  className={`object-cover transition-[opacity,scale] duration-[900ms] ease-(--ease-out-soft) motion-reduce:transition-none ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                  }`}
                />
              ))}
              {/* progress: the active chapter's number and a four-step rule */}
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6">
                <span aria-live="polite" className="font-serif text-[4.5rem] leading-none text-on-dark [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]">
                  {num(active)}
                  <span className="t-meta ml-2 align-top text-on-dark/80 [text-shadow:none]">/ {num(STORY.length - 1)}</span>
                </span>
                <span aria-hidden className="mb-3 flex w-40 gap-1.5">
                  {STORY.map((s, i) => (
                    <span key={s.title} className="h-0.5 flex-1 bg-white/35">
                      <span className={`block h-full origin-left bg-gold transition-transform duration-700 ease-(--ease-out-soft) ${i <= active ? "scale-x-100" : "scale-x-0"}`} />
                    </span>
                  ))}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* the chapters */}
          <ol className="lg:col-span-5">
            {STORY.map((s, i) => {
              const on = i === active;
              return (
                <li
                  key={s.title}
                  ref={el => {
                    items.current[i] = el;
                  }}
                  data-index={i}
                  onPointerEnter={e => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group relative border-t border-line py-10 transition-opacity duration-500 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0 lg:pl-8 ${
                    on ? "lg:opacity-100" : "lg:opacity-40 lg:hover:opacity-70"
                  }`}
                >
                  {/* active rule (desktop) */}
                  <span aria-hidden className={`absolute top-1/2 left-0 hidden w-0.5 -translate-y-1/2 bg-gold transition-[height] duration-700 ease-(--ease-out-soft) lg:block ${on ? "h-40" : "h-0"}`} />

                  {/* smaller screens: each chapter carries its own photograph */}
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-well lg:hidden">
                    <Image src={s.image} alt={s.alt} fill sizes="100vw" style={{ objectPosition: (s as { position?: string }).position }} className="object-cover" />
                  </div>

                  <span className={`block font-serif text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none transition-colors duration-500 ${on ? "text-gold-deep" : "text-line-strong"} max-lg:text-gold-deep`}>
                    {num(i)}
                  </span>
                  <h3 className="t-h2 mt-3 text-ink">{s.title}</h3>
                  <p className="mt-3 max-w-[44ch] text-body">{s.text}</p>
                  {s.href && (
                    <Link href={s.href} className="link mt-4 self-start py-2.5 lg:mt-6 lg:py-0">
                      Explore More <ArrowRight />
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* the two remaining commitments */}
        <ul className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:mt-20">
          {otherWhy.map(w => (
            <li key={w.title} className="reveal border-t border-ink py-7 sm:pt-8">
              <h3 className="t-h4 text-ink">{w.title}</h3>
              <p className="mt-2 max-w-[48ch] text-muted">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
