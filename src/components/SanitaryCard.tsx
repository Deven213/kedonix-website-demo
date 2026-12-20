import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SANITARY_CATEGORIES, formatDims, type SanitaryProduct } from "@/data/sanitaryware";

type Props = { product: SanitaryProduct; priority?: boolean; className?: string; showCategory?: boolean };

/** Sanitaryware product card: catalogue photo on a white plinth; the technical drawing fades in on hover */
export default function SanitaryCard({ product: p, priority = false, className = "", showCategory = true }: Props) {
  return (
    <article className={`group relative flex min-w-0 flex-col ${className}`}>
      <Link
        href={`/sanitaryware/${p.id}`}
        className="flex flex-col rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
      >
        <div className="relative aspect-square overflow-hidden rounded-[4px] border border-line bg-white transition-[border-color,box-shadow] duration-500 group-hover:border-gold/60 group-hover:shadow-[0_24px_48px_-28px_rgb(30_46_40/0.45)]">
          <Image
            src={p.image}
            alt={`${p.name} ${p.code}`}
            fill
            preload={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className={`object-contain p-[9%] transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.04] ${p.drawing ? "[@media(hover:hover)]:group-hover:opacity-0" : ""}`}
          />
          {p.drawing && (
            <Image
              src={p.drawing}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-contain p-[9%] opacity-0 transition duration-700 ease-(--ease-out-soft) [@media(hover:hover)]:group-hover:opacity-100"
            />
          )}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-x-100" />
        </div>
        <div className="pt-4">
          {showCategory && <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold-deep uppercase">{SANITARY_CATEGORIES[p.category].name}</p>}
          <h3 className="t-h4 mt-1 truncate transition-colors duration-300 group-hover:text-mineral">{p.name}</h3>
          <p className="t-dim mt-1 flex flex-wrap items-center gap-x-2 text-muted">
            <span className="tabular-nums">{p.code}</span>
            {p.dimensions && <span aria-hidden>·</span>}
            {p.dimensions && <span className="tabular-nums">{formatDims(p.dimensions)}</span>}
          </p>
          <span className="t-label mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-mineral">
            View product <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
