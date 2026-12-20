import Image from "next/image";
import type { Pairing, Product } from "@/data/site";

type Props = {
  pairing: Pairing;
  /** card: hover-revealed details (always shown on touch); detail: large, details always shown; mini: compare dialog */
  variant?: "card" | "detail" | "mini";
  /** slide the two surfaces into place as the card scrolls into view */
  reveal?: boolean;
  sizes?: string;
};

const spec = (p: Product) => `${p.finish} · ${p.size}${p.thickness ? ` · ${p.thickness}` : ""}`;

function Surface({
  product,
  role,
  variant,
  reveal,
  sizes,
}: {
  product: Product;
  role: "Wall" | "Floor";
  variant: NonNullable<Props["variant"]>;
  reveal: boolean;
  sizes: string;
}) {
  const wall = role === "Wall";
  // Wall shows the decor panel (Matt Decore) — the floor shows the actual tile face
  const src = wall ? product.images.decor ?? product.images.face : product.images.face;
  const card = variant === "card";
  return (
    <div
      className={`relative overflow-hidden bg-well ${reveal ? (wall ? "surface-in-left" : "surface-in-right") : ""} ${
        variant === "mini" ? "rounded-[2px]" : "rounded-[3px]"
      }`}
    >
      <Image
        src={src}
        alt={`${role}: ${product.name}`}
        fill
        sizes={sizes}
        className={`object-cover ease-(--ease-out-soft) ${
          card
            ? wall
              ? "transition-transform duration-700 group-hover:-translate-y-1.5 group-hover:scale-[1.06]"
              : "transition-transform delay-75 duration-700 group-hover:translate-y-1.5 group-hover:scale-[1.08]"
            : ""
        }`}
      />
      {/* WALL / FLOOR label */}
      <span
        className={`t-overline absolute top-2.5 left-2.5 rounded-[2px] bg-dark/85 px-2 py-0.5 tracking-[0.16em] text-gold uppercase backdrop-blur-sm ${
          variant === "mini" ? "text-[0.6875rem]" : "text-[0.6875rem]"
        }`}
      >
        {role}
      </span>
      {variant !== "mini" && (
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/90 via-dark/45 to-transparent ${variant === "detail" ? "p-5 pt-20" : "p-3 pt-14 sm:p-4 sm:pt-16"} ${
            card
              ? "translate-y-3 opacity-0 transition duration-[400ms] ease-(--ease-out-soft) group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
              : ""
          } ${card && !wall ? "delay-100" : ""}`}
        >
          <p className={`text-white ${variant === "detail" ? "t-h3" : "t-h4"}`}>{product.name}</p>
          <p
            className={`t-label mt-0.5 text-white/80 ${variant === "detail" ? "text-[0.8125rem]" : "text-xs sm:text-xs"} ${
              card ? `transition-opacity duration-500 ${wall ? "delay-100" : "delay-200"} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100` : ""
            }`}
          >
            {product.collection} · {spec(product)}
          </p>
        </div>
      )}
    </div>
  );
}

/** Split wall/floor presentation of a pairing; both products carry equal weight. */
export default function PairingSurface({ pairing, variant = "card", reveal = false, sizes }: Props) {
  const s = sizes ?? (variant === "detail" ? "(min-width: 1024px) 40vw, 100vw" : variant === "mini" ? "180px" : "(min-width: 1024px) 30vw, 50vw");
  return (
    <div
      className={`grid gap-1.5 ${
        variant === "detail"
          ? "h-full grid-cols-1 grid-rows-[1.2fr_1fr] sm:grid-cols-[1.2fr_1fr] sm:grid-rows-1"
          : // mobile: stacked wall over floor; from sm: side by side
            "h-full grid-cols-1 grid-rows-[1.15fr_1fr] sm:grid-cols-[1.2fr_1fr] sm:grid-rows-1"
      }`}
    >
      <Surface product={pairing.wall} role="Wall" variant={variant} reveal={reveal} sizes={s} />
      <Surface product={pairing.floor} role="Floor" variant={variant} reveal={reveal} sizes={s} />
    </div>
  );
}

export { spec as pairingSpec };
