"use client";

import { createContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Whether the enclosing dropdown is open — lets panel content (e.g. the mega menus) react to opening */
export const DropdownOpenContext = createContext(false);

type Props = {
  label: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
  active?: boolean;
  /** gold underline indicator under the trigger (main nav); off for utility-bar triggers */
  underline?: boolean;
  /**
   * CSS selector of an element the panel should open *below* (e.g. the main header), so a dropdown
   * from the utility bar never covers the navigation row. Horizontal anchoring stays on the trigger.
   */
  dropBelow?: string;
  triggerClassName?: string;
  panelClassName?: string;
  /**
   * Optional parent action: a mouse click on the trigger runs this (e.g. scrolls to the matching homepage
   * section) instead of toggling — hover still opens the panel. Touch taps and keyboard keep toggling.
   */
  onTriggerNavigate?: () => void;
};

const VIEWPORT_GUTTER = 16;

/**
 * Accessible disclosure dropdown used in the header.
 * Click / Enter / Space toggles; hover opens on mouse devices (with a grace delay so the pointer can
 * travel to the panel); Escape, outside click or focus leaving closes it; choosing a link closes it.
 */
export default function NavDropdown({
  label,
  children,
  align = "left",
  active = false,
  underline = true,
  dropBelow,
  triggerClassName = "",
  panelClassName = "",
  onTriggerNavigate,
}: Props) {
  const [open, setOpen] = useState(false);
  // The panel (mega-menu images and all) is only rendered once the visitor first shows interest — otherwise
  // every page would download and render every hidden menu while it loads.
  const [mounted, setMounted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const id = useId();

  // Position directly via the DOM (no state → no extra renders, no layout shift)
  const place = () => {
    const p = panel.current, t = trigger.current, r = root.current;
    if (!p || !t || !r) return;
    const tr = t.getBoundingClientRect(), rr = r.getBoundingClientRect();
    if (dropBelow) {
      const below = document.querySelector(dropBelow)?.getBoundingClientRect().bottom ?? rr.bottom;
      p.style.top = `${Math.max(below, rr.bottom) - rr.top}px`;
    }
    // keep inside the viewport horizontally — via Tailwind's x-offset variable so the y entrance animation still composes
    p.style.setProperty("--tw-translate-x", "0px");
    const pr = p.getBoundingClientRect();
    const overflowLeft = VIEWPORT_GUTTER - pr.left;
    const overflowRight = pr.right - (window.innerWidth - VIEWPORT_GUTTER);
    const shift = overflowLeft > 0 ? overflowLeft : overflowRight > 0 ? -overflowRight : 0;
    p.style.setProperty("--tw-translate-x", `${shift}px`);
    // pointer sits under the trigger's centre
    if (caret.current) caret.current.style.left = `${tr.left + tr.width / 2 - pr.left - shift - 6}px`;
  };

  const show = () => {
    setMounted(true);
    place();
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onMove = () => requestAnimationFrame(place);
    // first opening: the panel content has only just rendered, so measure it again
    const first = requestAnimationFrame(place);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
      cancelAnimationFrame(first);
    };
    // place() only reads refs and props
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => {
        if (!canHover()) return;
        window.clearTimeout(hoverTimer.current);
        if (!open) show();
      }}
      onMouseLeave={() => {
        if (!canHover()) return;
        // longer grace when the panel is detached below the nav, so the pointer can cross the gap
        hoverTimer.current = window.setTimeout(() => setOpen(false), dropBelow ? 420 : 160);
      }}
      onBlur={e => !root.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={e => {
          // e.detail > 0: a pointer click (keyboard Enter/Space reports 0 and keeps toggling)
          if (onTriggerNavigate && e.detail > 0 && canHover()) {
            setOpen(false);
            onTriggerNavigate();
            return;
          }
          if (open) setOpen(false);
          else show();
        }}
        className={`group relative inline-flex cursor-pointer items-center gap-1.5 ${triggerClassName}`}
      >
        {label}
        <ChevronDown className={`size-3.5 opacity-70 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
        {underline && (
          <span
            aria-hidden
            className={`absolute -bottom-0.5 left-0 h-px w-[calc(100%-1.25rem)] origin-left bg-gold transition-transform duration-300 ${
              open || active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        )}
      </button>
      <div
        ref={panel}
        id={id}
        onClick={e => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className={`absolute z-[60] transition-[opacity,translate,visibility] duration-200 ease-(--ease-out-soft) motion-reduce:transition-none ${
          dropBelow ? "pt-2" : "top-full pt-3"
        } ${align === "right" ? "right-0" : "left-0"} ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className={`surface-dark relative rounded-[4px] border border-mineral !bg-dark shadow-[0_20px_40px_-24px_rgb(0_0_0/0.7)] ${panelClassName}`}>
          {/* pointer towards the trigger */}
          <span
            ref={caret}
            aria-hidden
            className={`absolute -top-[7px] size-3 rotate-45 border-t border-l border-mineral bg-dark ${align === "right" ? "right-6" : "left-6"}`}
          />
          <DropdownOpenContext.Provider value={open}>{mounted && children}</DropdownOpenContext.Provider>
        </div>
      </div>
    </div>
  );
}
