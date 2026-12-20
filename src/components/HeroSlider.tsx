"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { productBySlug } from "@/data/site";

const SLIDE_MS = 6500;

// Real installations from both catalogues, alternating glossy and matt across the warm, cool and dark families.
// Each slide names a real design and states what is specific about its collection.
const SLIDES = [
  {
    label: "Inky Glossy · 600×1200",
    title: ["Onyx and marble,", "at 600 × 1200 mm"],
    text: "Inky Glossy prints fine veining across a 9 mm tile, in four random faces so the pattern doesn't repeat.",
    product: "adari-glossy",
  },
  {
    label: "Matt Decore · 600×1200",
    title: ["Decor walls,", "matching floors"],
    text: "Matt Decore pairs patterned panels with plain faces from the same design, so the feature wall and the floor belong together.",
    product: "aden-decore",
  },
  {
    label: "Inky Glossy · Honey & Ochre",
    title: ["Warm onyx for", "living spaces"],
    text: "Honey and gold veining for living rooms, hotel lobbies and restaurants.",
    product: "moris-lust-glossy",
  },
  {
    label: "MATT DECOR · BLUE & NAVY",
    title: ["Designed to Transform", "Every Space"],
    text: "Explore our premium porcelain tile collections, featuring distinctive designs, elegant finishes and modern surfaces for beautiful interiors.",
    product: "amora-decore",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  // Only the first slide's photograph loads with the page (it is the LCP image); the other three full-width
  // photos wait until the page has finished loading, well before the first slide change.
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    let t: number | undefined;
    const later = () => (t = window.setTimeout(() => setWarm(true), 1200));
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.removeEventListener("load", later);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoplay(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const go = (i: number) => setCurrent((i + SLIDES.length) % SLIDES.length);
  const slide = SLIDES[current];
  const featured = productBySlug(slide.product);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="surface-dark relative isolate flex min-h-[620px] overflow-hidden text-white [height:min(calc(100svh-var(--header-h)-40px),860px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => {
        const p = productBySlug(s.product);
        return (
          p &&
          (warm || i === current) && (
            <div
              key={s.product}
              aria-hidden
              className={`absolute inset-0 -z-10 transition-[opacity,transform] duration-[1600ms] ease-(--ease-out-soft) ${i === current ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
            >
              <Image src={p.images.room} alt="" fill preload={i === 0} sizes="100vw" className="object-cover" />
            </div>
          )
        );
      })}
      {/* Deep Forest scrim keeps text legible over any tile colour and carries the brand colour */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-dark/90 via-dark/55 to-dark/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-dark/80 to-transparent" />

      <div className="wrap flex flex-col justify-center gap-10 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div key={current} className="max-w-[640px] animate-[heroIn_900ms_var(--ease-out-soft)_both]">
          <p className="eyebrow !text-gold">{slide.label}</p>
          {/* the page's H1 is the introduction heading below; slide titles are display text */}
          <p className="t-hero text-balance text-white">
            {slide.title[0]} <br className="hidden sm:block" />{slide.title[1]}
          </p>
          <p className="mt-5 max-w-[46ch] text-[1.0625rem] text-white/85">{slide.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link prefetch={false} href="/products" className="btn">Explore Collections <ArrowRight /></Link>
            <Link prefetch={false} href="/#enquiry" className="btn btn-ghost">Request Price List</Link>
          </div>
        </div>

        {featured && (
          <Link prefetch={false}
            key={featured.slug}
            href={`/products/${featured.slug}`}
            className="group hidden w-[300px] shrink-0 animate-[heroIn_900ms_200ms_var(--ease-out-soft)_both] border border-white/20 bg-night/40 p-2.5 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:bg-night/55 lg:block"
          >
            <div className="relative aspect-[2/1] overflow-hidden">
              <Image
                src={featured.images.decor ?? featured.images.face}
                alt={`${featured.name} tile`}
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
            <div className="flex items-end justify-between gap-3 px-1.5 pt-3.5 pb-1.5">
              <div>
                <p className={`t-overline text-xs tracking-[0.16em] uppercase ${featured.collectionId === "inky-glossy" ? "text-mineral-light" : "text-brass"}`}>
                  {featured.collection} · in this room
                </p>
                <p className="t-h4">{featured.name}</p>
                <p className="t-dim text-white/70">{featured.size} · {featured.finish}</p>
              </div>
              <span className="grid size-9 place-items-center bg-white text-ink transition group-hover:bg-brass">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        )}
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="wrap flex items-end justify-between gap-6 pb-7">
          <div className="grid flex-1 grid-cols-4 gap-3 sm:max-w-[600px]">
            {SLIDES.map((s, i) => (
              <button
                key={s.product}
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${productBySlug(s.product)?.name}`}
                aria-current={i === current}
                className="group cursor-pointer pt-3 text-left"
              >
                <span className="block h-0.5 overflow-hidden bg-white/25">
                  <span
                    key={`${current}-${i}`}
                    className="block h-full origin-left bg-brass"
                    style={
                      i === current && autoplay
                        ? { animation: `heroProgress ${SLIDE_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }
                        : { transform: i === current ? "scaleX(1)" : "scaleX(0)" }
                    }
                    onAnimationEnd={() => go(current + 1)}
                  />
                </span>
                <span className={`t-label mt-2 hidden truncate text-xs transition sm:block ${i === current ? "text-white" : "text-white/55 group-hover:text-white/85"}`}>
                  0{i + 1} · {productBySlug(s.product)?.name}
                </span>
              </button>
            ))}
          </div>
          {/* right margin keeps the arrows clear of the floating WhatsApp button */}
          <div className="mr-16 flex gap-2 min-[1400px]:mr-0">
            <button onClick={() => go(current - 1)} aria-label="Previous slide" className="grid size-11 cursor-pointer place-items-center border border-white/40 transition hover:bg-white hover:text-ink">
              <ChevronLeft className="size-5" />
            </button>
            <button onClick={() => go(current + 1)} aria-label="Next slide" className="grid size-11 cursor-pointer place-items-center border border-white/40 transition hover:bg-white hover:text-ink">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
