"use client";

import Image from "next/image";
import { useState } from "react";
import type { SanitaryProduct } from "@/data/sanitaryware";

/** Product photo / technical drawing / colour version — each only when the catalogue has it */
export default function SanitaryGallery({ product: p }: { product: SanitaryProduct }) {
  const views = [
    { key: "product", label: "Product", src: p.image, alt: `${p.name} ${p.code}` },
    ...(p.drawing ? [{ key: "drawing", label: "Technical drawing", src: p.drawing, alt: `${p.name} technical drawing with dimensions in mm` }] : []),
    ...(p.colourImage ? [{ key: "colour", label: "Colour version", src: p.colourImage, alt: `${p.name} in a colour from the catalogue range` }] : []),
  ];
  const [active, setActive] = useState(views[0].key);
  const view = views.find(v => v.key === active) ?? views[0];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[4px] border border-line bg-white">
        {views.map(v => (
          <Image
            key={v.key}
            src={v.src}
            alt={v.alt}
            fill
            preload={v.key === "product"}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`object-contain p-[8%] transition-opacity duration-500 ${v.key === view.key ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="t-label font-semibold absolute top-4 left-4 rounded-full bg-bg/90 px-3 py-1 text-xs text-muted">{view.label}</span>
      </div>
      {views.length > 1 && (
        <div role="tablist" aria-label="Product views" className="mt-3 grid grid-cols-3 gap-3">
          {views.map(v => (
            <button
              key={v.key}
              type="button"
              role="tab"
              aria-selected={v.key === view.key}
              onClick={() => setActive(v.key)}
              className={`group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[3px] border bg-white transition ${
                v.key === view.key ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink/40"
              }`}
            >
              <Image src={v.src} alt="" fill sizes="160px" className="object-contain p-2" />
              <span className="t-label absolute inset-x-0 bottom-0 bg-white/90 py-1 text-xs text-muted">{v.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
