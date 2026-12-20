"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/site";

type View = { key: string; label: string; src: string; alt: string; fit: "object-cover" | "object-contain" };

export default function ProductGallery({ product }: { product: Product }) {
  // 3D Collection: no installation photo in the catalogue — show the tile and its laid 2×2 layout only
  const views: View[] = product.images.installed === false
    ? [
        { key: "face", label: "Tile", src: product.images.face, alt: `${product.name} ${product.size} tile`, fit: "object-contain" },
        { key: "faces", label: "2×2 layout", src: product.images.faces, alt: `${product.name} laid in a 2×2 layout`, fit: "object-contain" },
        // the catalogue page photo, when it shows several designs rather than this one alone
        ...(product.images.scene
          ? [{ key: "scene", label: "Catalogue photo", src: product.images.scene, alt: `${product.name} range, as shown in the catalogue`, fit: "object-contain" } as View]
          : []),
      ]
    : [
    { key: "room", label: "Installed", src: product.images.room, alt: `${product.name} installed in an interior`, fit: product.images.room.includes("/300x300/") ? "object-contain" : "object-cover" },
    ...(product.images.decor
      ? [{ key: "decor", label: "Decor tile", src: product.images.decor, alt: `${product.name} decor panel`, fit: "object-contain" } as View]
      : [{ key: "face", label: "Tile close-up", src: product.images.face, alt: `${product.name} single 600×1200 tile`, fit: "object-contain" } as View]),
    {
      key: "faces",
      // Matt Decore shows its plain faces; random-face collections their variations (a 1-face design: its laid layout)
      label: product.images.decor ? "Plain faces" : product.faces === 1 ? "Tile layout" : "Random faces",
      src: product.images.faces,
      alt: `${product.name} face variations`,
      fit: "object-contain",
    },
  ];
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <div>
      <div className="well relative aspect-[3/2] overflow-hidden rounded-[4px]">
        {views.map((v, i) => (
          <Image
            key={v.key}
            src={v.src}
            alt={v.alt}
            fill
            preload={i === 0}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`${v.fit} transition-opacity duration-500 ${v.fit === "object-contain" ? "p-4 sm:p-8" : ""} ${i === active ? "opacity-100" : "opacity-0"}`}
            aria-hidden={i !== active}
          />
        ))}
        <span className="t-label absolute bottom-3 left-3 rounded-[2px] bg-surface/92 px-2.5 py-1 text-xs text-ink backdrop-blur">
          {view.label}
        </span>
      </div>
      <div role="group" aria-label="Product views" className="mt-3 grid grid-cols-3 gap-3">
        {views.map((v, i) => (
          <button
            key={v.key}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            aria-label={`Show ${v.label.toLowerCase()}`}
            className={`well relative aspect-[3/2] cursor-pointer overflow-hidden rounded-[3px] ring-offset-2 ring-offset-bg transition ${
              i === active ? "ring-2 ring-ink" : "opacity-70 hover:opacity-100"
            }`}
          >
            <Image src={v.src} alt="" fill sizes="180px" className={`${v.fit} ${v.fit === "object-contain" ? "p-1.5" : ""}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
