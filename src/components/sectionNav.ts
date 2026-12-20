"use client";

import { useEffect, useState } from "react";

/** Homepage sections the header navigation scrolls to, in page order */
export const NAV_SECTIONS = ["porcelain-tiles", "sanitaryware", "sizes", "export", "blog", "enquiry"] as const;
export type NavSection = (typeof NAV_SECTIONS)[number] | "enquiry-form";

const headerHeight = () => document.querySelector("header")?.getBoundingClientRect().height ?? 76;
const GAP = 12; // breathing room between the sticky header and the section's top edge

const targetTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY - headerHeight() - GAP;

/**
 * Smoothly scrolls to a homepage section, clearing the sticky header, and records the hash without a
 * navigation. Returns false when the section isn't on this page (the caller then navigates normally).
 */
export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: targetTop(el), behavior: reduce ? "auto" : "smooth" });
  if (location.hash !== `#${id}`) history.pushState(history.state, "", `#${id}`);

  // images and the lazy 3D visualiser above can still change height mid-scroll — settle on the exact spot
  const settle = () => {
    const top = targetTop(el);
    if (Math.abs(window.scrollY - top) > 4 && window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2) {
      window.scrollTo({ top, behavior: "auto" });
    }
  };
  if ("onscrollend" in window) window.addEventListener("scrollend", settle, { once: true });
  else setTimeout(settle, 900);
  return true;
}

/**
 * The navigation section currently in view: one crossing a line a third of the way down the viewport
 * (below the header). Nothing is active between them; Contact Us wins at the page bottom.
 */
export function useActiveSection(enabled: boolean): NavSection | null {
  const [active, setActive] = useState<NavSection | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const pick = () => {
      frame = 0;
      const line = headerHeight() + (window.innerHeight - headerHeight()) * 0.33;
      // several can cross the line where blocks sit side by side (Porcelain Tiles beside Sanitaryware on
      // desktop): the one whose top is nearest the header wins
      let found: NavSection | null = null, dist = Infinity;
      for (const id of NAV_SECTIONS) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (!r || r.top > line || r.bottom <= line) continue;
        const d = Math.abs(r.top - headerHeight());
        if (d < dist) [found, dist] = [id, d];
      }
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atBottom && document.getElementById("enquiry")) found = "enquiry";
      setActive(prev => (prev === found ? prev : found));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return enabled ? active : null;
}
