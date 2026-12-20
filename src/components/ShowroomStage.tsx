import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, COLOUR_FAMILIES, type CollectionId, type ColourFamily, type Product } from "@/data/site";
import { useVisibleProducts } from "./VisibleProducts";

export type FamilyKey = ColourFamily | "all";

const STAGE_SIZE = 5;

// "All colours" shows a balanced mix: the lead design of each family (featured order), then the rest
function allColoursMix(products: Product[]): Product[] {
  const seen = new Set<ColourFamily>();
  const lead = products.filter(p => !seen.has(p.family) && seen.add(p.family));
  return [...lead, ...products.filter(p => !lead.includes(p))];
}

/** Designs per colour family, from the website-visible designs (published selection) */
export function usePools(): Record<FamilyKey, Product[]> {
  const products = useVisibleProducts();
  return {
    all: allColoursMix(products),
    ...(Object.fromEntries(
      (Object.keys(COLOUR_FAMILIES) as ColourFamily[]).map(f => [f, products.filter(p => p.family === f)]),
    ) as Record<ColourFamily, Product[]>),
  };
}

export const familyLabel = (k: FamilyKey) => (k === "all" ? "All Colours" : COLOUR_FAMILIES[k].label);

// Asymmetric stage: one large feature (2×2) + smaller tiles, adapted to how many designs there are
function cellClass(i: number, n: number) {
  if (i === 0) return n === 1 ? "col-span-2 row-span-2 lg:col-span-4" : "col-span-2 row-span-2";
  if (n === 2) return "col-span-2 row-span-2";
  if (n === 3) return "lg:col-span-2";
  if (n === 4 && i === 3) return "col-span-2 lg:col-span-2";
  return "";
}

type Props = {
  family: FamilyKey;
  /** outgoing layer during a colour change: fades out on top of the incoming one */
  leaving?: boolean;
  /** first render: no entrance animation */
  still?: boolean;
};

/**
 * One full showroom composition for a colour: heading, counts, featured interior and smaller designs.
 * Mounted fresh (new key) on every colour change so the whole composition animates in.
 */
export default function ShowroomStage({ family, leaving = false, still = false }: Props) {
  const pool = usePools()[family];
  const stage = pool.slice(0, STAGE_SIZE);
  const byCollection = (Object.keys(COLLECTIONS) as CollectionId[])
    .map(id => ({ id, name: COLLECTIONS[id].name, n: pool.filter(p => p.collectionId === id).length }))
    .filter(c => c.n > 0);
  const animate = !still && !leaving;

  return (
    <div
      aria-hidden={leaving || undefined}
      className={leaving ? "pointer-events-none absolute inset-0 z-10 animate-[stageOut_260ms_ease-in_both]" : "relative"}
    >
      {/* Collection heading — changes with the colour */}
      <div className="mb-4 flex min-h-12 flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <p className={`min-w-0 ${animate ? "animate-[stageText_360ms_var(--ease-out-soft)_both]" : ""}`}>
          <span className="t-h3 block text-on-dark">{familyLabel(family)}</span>
        </p>
        <p className={`t-label text-on-dark-muted ${animate ? "animate-[stageText_360ms_var(--ease-out-soft)_80ms_both]" : ""}`}>
          <span className="text-on-dark">{pool.length}</span> design{pool.length === 1 ? "" : "s"}
          {byCollection.map(c => (
            <span key={c.id}>
              {" · "}
              {c.n} {c.name}
            </span>
          ))}
        </p>
      </div>

      <ul className="grid auto-rows-[140px] grid-cols-2 gap-2.5 sm:auto-rows-[180px] lg:auto-rows-[196px] lg:grid-cols-4 lg:gap-3">
        {stage.map((p, i) => (
          <li
            key={p.slug}
            className={`${cellClass(i, stage.length)} ${animate ? "animate-[stageRise_420ms_var(--ease-out-soft)_both]" : ""}`}
            style={animate ? { animationDelay: `${i * 45}ms` } : undefined}
          >
            <Link
              href={`/products/${p.slug}`}
              tabIndex={leaving ? -1 : undefined}
              className="group relative block h-full overflow-hidden rounded-[3px] bg-mineral"
              aria-label={`${p.name}, ${p.collection}, ${p.finish}, ${p.size}`}
            >
              <Image
                src={p.images.room}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 1024px) 34vw, 100vw" : "(min-width: 1024px) 17vw, 50vw"}
                className="object-cover transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.05] group-hover:opacity-0"
              />
              {/* hover: the tile itself */}
              <Image
                src={p.images.face}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 1024px) 34vw, 100vw" : "(min-width: 1024px) 17vw, 50vw"}
                className="scale-[1.06] object-cover opacity-0 transition duration-700 ease-(--ease-out-soft) group-hover:scale-100 group-hover:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent p-3 pt-12 sm:p-4 sm:pt-14">
                <span
                  className={`flex items-end justify-between gap-3 ${animate ? "animate-[stageText_360ms_var(--ease-out-soft)_both]" : ""}`}
                  style={animate ? { animationDelay: `${140 + i * 45}ms` } : undefined}
                >
                  <span className="min-w-0">
                    <span className={`t-overline block truncate tracking-[0.16em] text-gold uppercase ${i === 0 ? "text-[0.6875rem]" : "text-[0.6875rem]"}`}>{p.collection}</span>
                    <span className={`block truncate text-white ${i === 0 ? "t-h3" : "t-h4"}`}>
                      {p.name}
                    </span>
                    <span className="t-label mt-0.5 block truncate text-xs text-white/80 sm:text-xs">
                      {p.finish} · {p.size}
                      {p.thickness && <> · {p.thickness}</>}
                    </span>
                  </span>
                  <span className="grid size-8 shrink-0 translate-y-1 place-items-center bg-gold text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
