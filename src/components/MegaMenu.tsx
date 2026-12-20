"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { DropdownOpenContext } from "./NavDropdown";

export type MegaPreview = {
  image: string;
  alt: string;
  /** "cover" for room / lifestyle photos, "contain" for products photographed on white */
  fit: "cover" | "contain";
  /** small badge over the image, e.g. "4 random faces" */
  badge?: string;
  /** tiles: the design's faces / pattern variations, shown as one strip */
  strip?: { src: string; alt: string; label: string };
  /** sanitaryware: a few more products from the category */
  thumbs?: { src: string; alt: string; href: string }[];
  featuredLabel: string;
  featuredName: string;
  featuredMeta?: string;
  featuredHref: string;
};

export type MegaItem = {
  key: string;
  label: string;
  meta?: string;
  count: number;
  countLabel: string;
  href: string;
  thumb: string;
  thumbFit: "cover" | "contain";
  cta: string;
  preview: MegaPreview;
};

type Props = {
  title: string;
  items: MegaItem[];
  /** which item matches the page being viewed (kept highlighted) */
  getCurrent: (pathname: string, search: URLSearchParams) => string | undefined;
  footer: { href: string; label: string };
};

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};

/**
 * Header mega menu: collection / category list on the left, a large preview on the right that follows the
 * hovered (or focused) item with a crossfade, and the featured product with a link below it.
 */
export default function MegaMenu({ title, items, getCurrent, footer }: Props) {
  const open = useContext(DropdownOpenContext);
  const pathname = usePathname();
  // read on every render (the dropdown re-renders when it opens), so ?collection= / ?category= is current
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const current = getCurrent(pathname, new URLSearchParams(search));

  const [hover, setHover] = useState<string | null>(null);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setHover(null); // each opening starts on the current page's item
  }
  const activeKey = hover ?? current ?? items[0].key;

  // crossfade: keep the previous preview underneath while the new one fades in
  const [shown, setShown] = useState(activeKey);
  const [previous, setPrevious] = useState<string | null>(null);
  if (activeKey !== shown) {
    setPrevious(shown);
    setShown(activeKey);
  }
  const item = items.find(i => i.key === shown) ?? items[0];
  const prevItem = previous ? items.find(i => i.key === previous) : undefined;
  const p = item.preview;

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const links = [...e.currentTarget.querySelectorAll<HTMLAnchorElement>("a[data-mega-item]")];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? links.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    links[(next + links.length) % links.length]?.focus();
  };

  return (
    <div className="grid max-h-[calc(100dvh-var(--header-h)-48px)] w-[min(940px,calc(100vw-32px))] grid-cols-[minmax(240px,300px)_minmax(0,1fr)]">
      {/* left: navigation (scrolls on short screens) */}
      <div className="flex min-h-0 min-w-0 flex-col overflow-y-auto overscroll-contain border-r border-line-dark p-3 [scrollbar-width:thin]">
        <p className="t-overline px-3 pt-2 pb-3 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">{title}</p>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5" onKeyDown={onKeyDown}>
          {items.map(it => {
            const on = it.key === activeKey;
            const isCurrent = it.key === current;
            return (
              <li key={it.key}>
                <Link
                  href={it.href}
                  data-mega-item
                  aria-current={isCurrent ? "page" : undefined}
                  onMouseEnter={() => setHover(it.key)}
                  onFocus={() => setHover(it.key)}
                  className={`group/mi relative flex items-center gap-3 rounded-[6px] py-2 pr-3 pl-2.5 outline-none transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-gold ${
                    on ? "bg-gold/[0.13]" : "hover:bg-white/[0.05]"
                  }`}
                >
                  <span aria-hidden className={`absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-gold transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`} />
                  <span className={`relative size-10 shrink-0 overflow-hidden rounded-[4px] ring-1 ${on ? "ring-gold/70" : "ring-white/10"} ${it.thumbFit === "contain" ? "bg-white" : "bg-night"}`}>
                    <Image src={it.thumb} alt="" fill sizes="40px" className={it.thumbFit === "contain" ? "object-contain p-1" : "object-cover"} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`t-h4 block truncate transition-colors ${on ?"text-gold" : "text-on-dark"}`}>
                      {it.label}
                      {isCurrent && <span className="t-overline ml-2 align-middle text-[0.6875rem] tracking-[0.16em] text-gold uppercase">· Viewing</span>}
                    </span>
                    {it.meta && <span className="t-label block truncate text-xs text-on-dark-muted">{it.meta}</span>}
                  </span>
                  <span className={`t-label shrink-0 text-xs tabular-nums ${on ? "text-gold" : "text-on-dark-muted"}`}>{it.count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href={footer.href} className="t-label group/f mt-auto inline-flex items-center gap-2 rounded-[6px] px-3 pt-4 pb-2 text-[0.8125rem] text-gold">
          {footer.label} <ArrowRight className="size-3.5 transition-transform group-hover/f:translate-x-0.5" />
        </Link>
      </div>

      {/* right: dynamic preview */}
      <div className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden p-4">
        <Link
          href={item.href}
          tabIndex={-1}
          aria-hidden
          className={`group/pv relative block aspect-[16/10] overflow-hidden rounded-[6px] ring-1 ring-white/10 ${p.fit === "contain" ? "bg-white" : "bg-night"}`}
        >
          {prevItem && (
            <Image
              key={`prev-${prevItem.key}`}
              src={prevItem.preview.image}
              alt=""
              fill
              sizes="620px"
              className={prevItem.preview.fit === "contain" ? "object-contain p-[8%]" : "object-cover"}
            />
          )}
          <Image
            key={item.key}
            src={p.image}
            alt={p.alt}
            fill
            sizes="620px"
            className={`${p.fit === "contain" ? "object-contain p-[8%]" : "object-cover"} ${p.fit === "contain" ? "bg-white" : ""} animate-[fadeIn_380ms_var(--ease-out-soft)_both] transition-transform duration-[1200ms] ease-(--ease-out-soft) group-hover/pv:scale-[1.03]`}
          />
          {p.fit === "cover" && <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />}
          <span className="absolute top-3 left-3 flex items-center gap-2">
            <span className="t-overline rounded-[4px] bg-night/80 px-2.5 py-1 text-[0.6875rem] tracking-[0.16em] text-gold uppercase backdrop-blur">{item.label}</span>
            {p.badge && (
              <span className="t-label inline-flex items-center gap-1.5 rounded-[4px] bg-gold px-2.5 py-1 text-xs font-semibold text-ink">
                <Layers className="size-3" aria-hidden /> {p.badge}
              </span>
            )}
          </span>
        </Link>

        {p.strip && (
          <div key={`strip-${item.key}`} className="flex items-center gap-3 rounded-[6px] bg-night/60 p-2 ring-1 ring-white/10 animate-[fadeIn_380ms_var(--ease-out-soft)_both]">
            <span className="relative h-20 min-w-0 flex-1">
              <Image src={p.strip.src} alt={p.strip.alt} fill sizes="460px" className="object-contain object-left" />
            </span>
            <span className="t-label w-24 shrink-0 text-xs leading-snug text-on-dark-muted">{p.strip.label}</span>
          </div>
        )}
        {p.thumbs && p.thumbs.length > 0 && (
          <ul key={`thumbs-${item.key}`} className="grid grid-cols-4 gap-2 animate-[fadeIn_380ms_var(--ease-out-soft)_both]">
            {p.thumbs.map(t => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  title={t.alt}
                  className={`relative block aspect-square overflow-hidden rounded-[6px] ring-1 ring-white/10 transition hover:ring-gold ${p.fit === "contain" ? "bg-white" : "bg-night"}`}
                >
                  <Image src={t.src} alt={t.alt} fill sizes="120px" className={p.fit === "contain" ? "object-contain p-2" : "object-cover"} />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line-dark pt-3">
          <div className="min-w-0">
            <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-on-dark-muted uppercase">{p.featuredLabel}</p>
            <Link href={p.featuredHref} className="t-h4 block truncate text-on-dark transition hover:text-gold">{p.featuredName}</Link>
            {p.featuredMeta && <p className="t-label truncate text-xs text-on-dark-muted">{p.featuredMeta}</p>}
          </div>
          <Link href={item.href} className="btn btn-sm shrink-0 !rounded-[6px]">
            {item.cta} <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
