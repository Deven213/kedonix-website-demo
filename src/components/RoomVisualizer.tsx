"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Columns2, Loader2, Plus, RotateCcw } from "lucide-react";
import { COLLECTION_ORDER, COLLECTIONS, PAIRING_STUDIO, productBySlug, type CollectionId, type Product } from "@/data/site";
import { useVisibleProducts } from "./VisibleProducts";
import { ROOM_LIST as ROOMS, type RoomId } from "./visualizer/roomList";
import type { RoomEngine, Surface } from "./visualizer/engine";

type Target = Surface | "both";
const FADE_MS = 480;
const specLine = (p: Product) => `${p.finish} · ${p.size}${p.thickness ? ` · ${p.thickness}` : ""}`;

/**
 * Room visualiser: a real-time 3D interior where the customer lays any published KEDONIX design on the
 * wall, the floor or both. Tiles are drawn from the catalogue images at their true size with grout joints;
 * glossy finishes reflect, matt ones do not; sunlight comes through the window.
 */
export default function RoomVisualizer() {
  const visible = useVisibleProducts();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<RoomEngine | null>(null);
  const busy = useRef(Promise.resolve());

  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [room, setRoom] = useState<RoomId>("bathroom");
  const [wall, setWall] = useState(ROOMS[0].wall);
  const [floor, setFloor] = useState(ROOMS[0].floor);
  const [custom, setCustom] = useState({ wall: false, floor: false });
  const [target, setTarget] = useState<Target>("wall");
  const [tab, setTab] = useState<CollectionId>("inky-glossy");
  const [fade, setFade] = useState<{ src: string; out: boolean } | null>(null);
  const [previews, setPreviews] = useState<Partial<Record<RoomId, string>>>({});
  const [compare, setCompare] = useState<{ original: string; split: number } | null>(null);
  const [hot, setHot] = useState<Record<Surface, { x: number; y: number }> | null>(null);
  const [open, setOpen] = useState<Surface | null>(null);

  const wallP = productBySlug(wall)!;
  const floorP = productBySlug(floor)!;
  const inTab = visible.filter(p => p.collectionId === tab);
  const tabs = COLLECTION_ORDER.filter(id => visible.some(p => p.collectionId === id));
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const refreshHotspots = () => {
    const e = engine.current;
    if (e) setHot({ wall: e.project("wall"), floor: e.project("floor") });
  };

  /** run one change at a time; crossfade from the previous frame so nothing pops */
  const apply = (work: (e: RoomEngine) => Promise<unknown>) => {
    busy.current = busy.current.then(async () => {
      const e = engine.current;
      if (!e) return;
      const smooth = !reduced();
      if (smooth) setFade({ src: e.snapshot(), out: false });
      await work(e);
      e.render();
      refreshHotspots();
      if (smooth) {
        requestAnimationFrame(() => setFade(f => (f ? { ...f, out: true } : f)));
        window.setTimeout(() => setFade(null), FADE_MS + 40);
      }
    });
    return busy.current;
  };

  // The 3D room is heavy: building it freezes a laptop for several seconds. So it starts only when the visitor asks for it
  // (the "Open the 3D room" button), never just because the section scrolled into view.
  const gone = useRef(false);
  const start = async () => {
    if (engine.current || status !== "idle") return;
    setStatus("loading");
    try {
      const { RoomEngine } = await import("./visualizer/engine");
      if (gone.current || !canvasRef.current || !stage.current) return;
      const quality = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches ? "high" : "low";
      const e = new RoomEngine(canvasRef.current, quality);
      engine.current = e;
      const r = stage.current.getBoundingClientRect();
      e.setSize(Math.max(1, r.width), Math.max(1, r.height));
      await e.setRoom("bathroom");
      if (gone.current) return;
      e.render();
      refreshHotspots();
      setStatus("ready");
      // previews of all four rooms, drawn once the visitor has a moment (hidden behind a still frame)
      const idle = (cb: () => void) =>
        typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 1200);
      idle(() => {
        busy.current = busy.current.then(async () => {
          if (!engine.current) return;
          setFade({ src: engine.current.snapshot(), out: false });
          const shots = await engine.current.previews(360, 225);
          setPreviews(shots);
          engine.current.render();
          setFade(null);
        });
      });
    } catch {
      if (!gone.current) setStatus("error");
    }
  };
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  // keep the canvas sized to the stage
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const e = engine.current;
      if (!e) return;
      const { width, height } = entry.contentRect;
      e.setSize(Math.max(1, width), Math.max(1, height));
      e.render();
      refreshHotspots();
    });
    ro.observe(el);
    return () => ro.disconnect();
     
  }, []);

  // gentle camera parallax with the mouse (not while comparing, not with reduced motion)
  useEffect(() => {
    const el = stage.current;
    if (!el || status !== "ready" || compare || reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const move = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        engine.current?.setParallax(x, y);
        engine.current?.render();
        refreshHotspots();
      });
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      move(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    const onLeave = () => move(0, 0);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
     
  }, [status, compare]);

  const choose = (p: Product) => {
    const surfaces: Surface[] = target === "both" ? ["wall", "floor"] : [target];
    if (surfaces.includes("wall")) setWall(p.slug);
    if (surfaces.includes("floor")) setFloor(p.slug);
    setCustom(c => ({ wall: c.wall || surfaces.includes("wall"), floor: c.floor || surfaces.includes("floor") }));
    setCompare(null);
    void apply(e => Promise.all(surfaces.map(s => e.setTile(s, p))));
  };

  const pickRoom = (id: RoomId) => {
    if (id === room) return;
    const spec = ROOMS.find(r => r.id === id)!;
    setRoom(id);
    setCompare(null);
    setOpen(null);
    // the chosen tiles carry over; surfaces the visitor hasn't changed take the new room's own
    if (!custom.wall) setWall(spec.wall);
    if (!custom.floor) setFloor(spec.floor);
    void apply(e => e.setRoom(id, custom.wall ? wallP : undefined, custom.floor ? floorP : undefined));
  };

  const reset = () => {
    const spec = ROOMS.find(r => r.id === room)!;
    setWall(spec.wall);
    setFloor(spec.floor);
    setCustom({ wall: false, floor: false });
    setCompare(null);
    void apply(e => Promise.all([e.setTile("wall", productBySlug(spec.wall)!), e.setTile("floor", productBySlug(spec.floor)!)]));
  };

  const pairing = (i: number) => {
    const p = PAIRING_STUDIO[i];
    setWall(p.wall.slug);
    setFloor(p.floor.slug);
    setCustom({ wall: true, floor: true });
    setCompare(null);
    void apply(e => Promise.all([e.setTile("wall", p.wall), e.setTile("floor", p.floor)]));
  };

  const toggleCompare = () => {
    if (compare) return setCompare(null);
    busy.current = busy.current.then(async () => {
      const e = engine.current;
      if (!e) return;
      e.setParallax(0, 0);
      setFade({ src: e.snapshot(), out: false });
      const original = await e.snapshotOriginal();
      refreshHotspots();
      setFade(null);
      setCompare({ original, split: 50 });
    });
  };

  const isDefault = !custom.wall && !custom.floor;
  const ready = status === "ready";

  return (
    <section ref={section} id="visualiser" aria-labelledby="visualiser-title" className="surface-dark section overflow-hidden border-t border-line-dark">
      <span id="pairings" aria-hidden className="block" />
      <div className="wrap">
        <div className="reveal grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow !text-gold">Room visualiser</p>
            <h2 id="visualiser-title" className="h2 !mb-0 text-on-dark">
              See a tile in a finished room
            </h2>
          </div>
          <p className="text-[1.0625rem] text-on-dark/80">
            Pick a room, then lay any of our designs on the wall, the floor or both. Tiles are drawn from the catalogue images at
            their real size, with grout joints; glossy finishes reflect the room and matt ones don&apos;t.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
          {/* ---------- the room ---------- */}
          <div className="min-w-0">
            <div
              ref={stage}
              className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-dark ring-1 ring-white/10 sm:aspect-[16/10]"
            >
              <canvas ref={canvasRef} className={`absolute inset-0 block size-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} />

              {/* crossfade from the previous frame */}
              {fade && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={fade.src}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 size-full object-cover transition-opacity ease-(--ease-out-soft)"
                  style={{ opacity: fade.out ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
                />
              )}

              {/* before / after */}
              {compare && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={compare.original}
                    alt="The room with its original tiles"
                    className="pointer-events-none absolute inset-0 size-full object-cover"
                    style={{ clipPath: `inset(0 ${100 - compare.split}% 0 0)` }}
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-gold shadow-[0_0_12px_rgb(0_0_0/0.5)]" style={{ left: `${compare.split}%` }}>
                    <span className="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full border-2 border-gold bg-dark/85 text-gold">
                      <Columns2 className="size-4" />
                    </span>
                  </span>
                  <span className="t-overline pointer-events-none absolute top-3 left-3 rounded-full bg-dark/80 px-3 py-1 text-[0.6875rem] tracking-[0.16em] text-on-dark uppercase backdrop-blur">Original</span>
                  <span className="t-overline pointer-events-none absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.16em] text-ink uppercase">Your selection</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={compare.split}
                    onChange={e => setCompare(c => (c ? { ...c, split: Number(e.target.value) } : c))}
                    aria-label="Compare the original room with your selection"
                    className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                  />
                </>
              )}

              {/* hotspots: what is on the wall and on the floor */}
              {ready && hot && !compare &&
                (["wall", "floor"] as Surface[]).map(s => {
                  const p = s === "wall" ? wallP : floorP;
                  const pos = hot[s];
                  if (pos.x < 0.05 || pos.x > 0.95 || pos.y < 0.08 || pos.y > 0.95) return null;
                  const isOpen = open === s;
                  return (
                    <div key={s} className="absolute z-20 -translate-1/2" style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%` }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${s === "wall" ? "Wall" : "Floor"}: ${p.name}`}
                        onClick={() => setOpen(isOpen ? null : s)}
                        className="relative grid size-10 cursor-pointer place-items-center rounded-full"
                      >
                        <span aria-hidden className="absolute inset-0 rounded-full bg-gold/60 motion-safe:animate-[hotspotPulse_2.2s_ease-out_infinite]" />
                        <span aria-hidden className={`relative grid size-8 place-items-center rounded-full border border-white/70 shadow-lg ${isOpen ? "bg-gold text-ink" : "bg-dark/80 text-gold backdrop-blur-sm"}`}>
                          <Plus className={`size-4 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                        </span>
                      </button>
                      {isOpen && (
                        <div role="dialog" aria-label={`${s} tile`} className={`absolute left-1/2 w-[min(250px,70vw)] -translate-x-1/2 ${pos.y > 0.5 ? "bottom-full mb-3" : "top-full mt-3"}`}>
                          <div className="rounded-[4px] border border-gold/40 bg-dark/95 p-4 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.8)] backdrop-blur">
                            <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase">{s === "wall" ? "Wall" : "Floor"}</p>
                            <p className="t-h4 mt-1 text-on-dark">{p.name}</p>
                            <p className="t-label mt-1 text-xs text-on-dark-muted">{p.collection} · {specLine(p)}</p>
                            <Link href={`/products/${p.slug}`} className="t-label mt-3 inline-flex items-center gap-1.5 text-xs text-gold hover:underline">
                              View product <ArrowUpRight className="size-3.5" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

              {/* loading / not supported */}
              {!ready && (
                <div className="absolute inset-0 grid place-items-center">
                  {status === "error" ? (
                    <p className="max-w-[40ch] px-6 text-center text-on-dark/80">
                      This browser could not start the 3D room. You can still browse every design on its product page.
                    </p>
                  ) : status === "idle" ? (
                    <div className="px-6 text-center">
                      <p className="mx-auto max-w-[36ch] text-on-dark/80">Lay any KEDONIX design on the wall or floor of a real-time 3D room.</p>
                      <button type="button" onClick={() => void start()} className="btn btn-light mt-5">
                        Open the 3D room
                      </button>
                    </div>
                  ) : (
                    <p className="t-label flex items-center gap-2 text-sm text-on-dark/80">
                      <Loader2 className="size-4 animate-spin text-gold" /> Preparing the room…
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* room selector with rendered previews */}
            <div role="radiogroup" aria-label="Room" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ROOMS.map(r => {
                const on = r.id === room;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    disabled={!ready}
                    onClick={() => pickRoom(r.id)}
                    className={`group/room relative overflow-hidden rounded-[5px] text-left ring-1 transition disabled:cursor-wait disabled:opacity-60 ${
                      on ? "ring-2 ring-gold" : "cursor-pointer ring-white/15 hover:ring-gold/70"
                    }`}
                  >
                    <span className="relative block aspect-[16/10] bg-dark">
                      {previews[r.id] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={previews[r.id]} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/room:scale-105" />
                      )}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
                    </span>
                    <span className="t-label absolute inset-x-0 bottom-0 p-2.5 text-[0.8125rem] font-semibold text-on-dark">{r.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ---------- controls ---------- */}
          <div className="flex min-w-0 flex-col gap-5 rounded-[6px] border border-line-dark bg-white/[0.03] p-4 sm:p-5">
            {/* apply to */}
            <div>
              <p className="t-overline mb-2 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Apply to</p>
              <div role="radiogroup" aria-label="Apply the design to" className="grid grid-cols-3 rounded-full bg-white/[0.06] p-1">
                {(["wall", "floor", "both"] as Target[]).map(t => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={target === t}
                    onClick={() => setTarget(t)}
                    className={`t-label cursor-pointer rounded-full py-2 text-sm font-semibold capitalize transition ${target === t ? "bg-gold text-ink" : "text-on-dark/80 hover:text-on-dark"}`}
                  >
                    {t === "both" ? "Both" : t === "wall" ? "Wall tiles" : "Floor tiles"}
                  </button>
                ))}
              </div>
            </div>

            {/* what is laid now */}
            <dl className="grid gap-2 text-sm">
              {([["Wall", wallP], ["Floor", floorP]] as const).map(([label, p]) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="relative h-10 w-7 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-white/20">
                    <Image src={p.images.face} alt="" fill sizes="28px" className="object-cover" />
                  </span>
                  <div className="min-w-0">
                    <dt className="t-overline text-[0.6875rem] tracking-[0.16em] text-on-dark-muted uppercase">{label}</dt>
                    <dd className="truncate text-on-dark">
                      <Link href={`/products/${p.slug}`} className="hover:text-gold">{p.name}</Link>
                      <span className="text-on-dark-muted"> · {p.collection}</span>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* design picker */}
            <div className="min-w-0">
              <p className="t-overline mb-2 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Choose a design</p>
              <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
                {tabs.map(id => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    aria-pressed={tab === id}
                    className={`t-label font-semibold shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition ${tab === id ? "bg-on-dark text-ink" : "bg-white/[0.06] text-on-dark/80 hover:bg-white/[0.12]"}`}
                  >
                    {COLLECTIONS[id].name}
                  </button>
                ))}
              </div>
              <ul className="mt-1 grid max-h-[17rem] grid-cols-4 gap-2 overflow-y-auto pr-1 [scrollbar-width:thin] sm:grid-cols-6 lg:grid-cols-4">
                {inTab.map(p => {
                  const onWall = p.slug === wall, onFloor = p.slug === floor;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        disabled={!ready}
                        onClick={() => choose(p)}
                        title={`${p.name} · ${specLine(p)}`}
                        aria-label={`Lay ${p.name} on the ${target === "both" ? "wall and floor" : target}`}
                        className={`group/sw relative block aspect-[3/4] w-full overflow-hidden rounded-[3px] ring-1 transition disabled:cursor-wait ${
                          onWall || onFloor ? "ring-2 ring-gold" : "cursor-pointer ring-white/15 hover:ring-gold/70"
                        }`}
                      >
                        <Image src={p.images.face} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover/sw:scale-110" />
                        {(onWall || onFloor) && (
                          <span className="t-label absolute top-1 left-1 rounded-[2px] bg-gold px-1 text-xs font-semibold text-ink">
                            {onWall && onFloor ? "W+F" : onWall ? "W" : "F"}
                          </span>
                        )}
                      </button>
                      <span className="t-label mt-1 block truncate text-xs text-on-dark-muted">{p.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* curated pairings (from the earlier pairing section) */}
            <div>
              <p className="t-overline mb-2 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">Curated pairings</p>
              <div className="flex flex-wrap gap-1.5">
                {PAIRING_STUDIO.map((p, i) => {
                  const on = wall === p.wall.slug && floor === p.floor.slug;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      disabled={!ready}
                      onClick={() => pairing(i)}
                      aria-pressed={on}
                      className={`t-label font-semibold cursor-pointer rounded-full border px-3 py-1.5 text-xs transition disabled:cursor-wait ${on ? "border-gold bg-gold/15 text-gold" : "border-white/15 text-on-dark/80 hover:border-gold/60"}`}
                    >
                      {p.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 border-t border-line-dark pt-4">
              <button type="button" onClick={toggleCompare} disabled={!ready} aria-pressed={!!compare} className={`btn btn-sm flex-1 justify-center ${compare ? "" : "btn-ghost"}`}>
                <Columns2 /> {compare ? "Close comparison" : "Before / after"}
              </button>
              <button type="button" onClick={reset} disabled={!ready || isDefault} className="btn btn-ghost btn-sm flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-40">
                <RotateCcw /> Reset room
              </button>
            </div>
          </div>
        </div>

        <p className="t-label mt-4 text-xs text-on-dark-muted">
          A real-time 3D visualisation: the tiles are actual catalogue images at true scale, the room and furniture are modelled. Colours
          on screen vary — order samples before you specify.
        </p>
      </div>
    </section>
  );
}
