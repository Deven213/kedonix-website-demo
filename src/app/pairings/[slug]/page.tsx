import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import EnquirySection from "@/components/EnquirySection";
import PairingSurface from "@/components/PairingSurface";
import { COLOUR_FAMILIES, CONTACT, PAIRING_STUDIO, pairingBySlug, type Product } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PAIRING_STUDIO.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pairing = pairingBySlug((await params).slug);
  if (!pairing) return {};
  return pageMeta({
    title: `${pairing.title} – Wall & floor pairing`,
    description: `${pairing.note} Wall: ${pairing.wall.name}. Floor: ${pairing.floor.name}.`,
    path: `/pairings/${pairing.slug}`,
    image: pairing.wall.images.room,
  });
}

export default function PairingPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="surface-dark h-[70svh] animate-pulse" />}>
      <PairingDetails params={params} />
    </Suspense>
  );
}

function ProductPanel({ product, role }: { product: Product; role: "Wall" | "Floor" }) {
  const family = COLOUR_FAMILIES[product.family];
  const specs: [string, string][] = [
    ["Collection", product.collection],
    ["Finish", product.finish],
    ["Size", product.size],
    ...(product.thickness ? [["Thickness", product.thickness] as [string, string]] : []),
    ["Faces", `${product.faces}${product.collectionId === "inky-glossy" ? " random" : " plain"}`],
    ["Colour", family.label],
  ];
  return (
    <article className="group flex flex-col">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-[3px] bg-well">
        <Image
          src={product.images.room}
          alt={`${product.name} installed`}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.03]"
        />
        <span className="t-overline absolute top-3 left-3 rounded-[2px] bg-dark/85 px-2.5 py-1 text-[0.6875rem] tracking-[0.16em] text-gold uppercase">
          {role}
        </span>
      </Link>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <p className="t-overline text-xs tracking-[0.16em] text-mineral uppercase">{role} tile</p>
          <h2 className="t-h3 mt-1">{product.name}</h2>
        </div>
        <span className="mt-2 size-5 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: product.hex }} aria-hidden />
      </div>
      <dl className="mt-5 grid grid-cols-2 border-t border-ink">
        {specs.map(([k, v], i) => (
          <div key={k} className={`border-b border-line py-3 ${i % 2 ? "pl-4" : "pr-4"}`}>
            <dt className="t-overline text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
            <dd className="t-dim mt-0.5 text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <Link href={`/products/${product.slug}`} className="link mt-5 self-start">
        Explore {product.name} <ArrowRight />
      </Link>
    </article>
  );
}

async function PairingDetails({ params }: Props) {
  const pairing = pairingBySlug((await params).slug);
  if (!pairing) notFound();
  const { wall, floor } = pairing;
  const others = PAIRING_STUDIO.filter(p => p.slug !== pairing.slug);
  const quoteMessage = `Pairing: ${pairing.title}\nWall: ${wall.name} (${wall.collection}, ${wall.finish}, ${wall.size})\nFloor: ${floor.name} (${floor.collection}, ${floor.finish}, ${floor.size}${floor.thickness ? `, ${floor.thickness}` : ""})\nQuantity (sq.m): \nDestination port: `;
  const whatsappText = encodeURIComponent(`Hello Kedonix, I'd like a quote for the ${pairing.title} pairing: wall ${wall.name}, floor ${floor.name}.`);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Design atelier", path: "/#pairings" },
          { name: pairing.title, path: `/pairings/${pairing.slug}` },
        ])}
      />
      {/* Hero: large split surface */}
      <section className="surface-dark">
        <div className="wrap pt-8 pb-14 sm:pt-10 lg:pb-20">
          <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-1.5 text-on-dark-muted">
            <Link href="/" className="transition hover:text-gold">Home</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/#pairings" className="transition hover:text-gold">Design atelier</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-on-dark" aria-current="page">{pairing.title}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:items-end lg:gap-14">
            <div className="animate-[stageText_500ms_var(--ease-out-soft)_both]">
              <p className="eyebrow !text-gold">Surface pairing · {COLOUR_FAMILIES[pairing.family].short}</p>
              <h1 className="t-display">{pairing.title}</h1>
              <p className="mt-5 max-w-[42ch] text-[1.0625rem] text-on-dark/85">{pairing.note}</p>
              <ul className="mt-8 grid gap-3 border-t border-line-dark pt-6">
                {[
                  ["Wall", wall],
                  ["Floor", floor],
                ].map(([role, p]) => {
                  const prod = p as Product;
                  return (
                    <li key={role as string} className="flex items-baseline gap-4">
                      <span className="t-overline w-12 shrink-0 text-xs tracking-[0.16em] text-gold uppercase">{role as string}</span>
                      <span>
                        <span className="t-h4 text-on-dark">{prod.name}</span>
                        <span className="t-label block text-xs text-on-dark-muted">
                          {prod.collection} · {prod.finish} · {prod.size}
                          {prod.thickness && ` · ${prod.thickness}`}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#enquiry" className="btn">Request a quote <ArrowRight /></Link>
                <a href={`https://wa.me/${CONTACT.whatsapp}?text=${whatsappText}`} target="_blank" rel="noopener" className="btn btn-ghost">
                  <MessageCircle /> WhatsApp
                </a>
              </div>
            </div>
            <div className="aspect-[4/5] animate-[stageRise_600ms_var(--ease-out-soft)_120ms_both] sm:aspect-[16/11]">
              <PairingSurface pairing={pairing} variant="detail" />
            </div>
          </div>
        </div>
      </section>

      {/* Wall + floor, equally weighted */}
      <section className="section wrap">
        <div className="mb-10">
          <p className="eyebrow">The two surfaces</p>
          <h2 className="h2">Installed and specified</h2>
        </div>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <ProductPanel product={wall} role="Wall" />
          <ProductPanel product={floor} role="Floor" />
        </div>
      </section>

      {/* Other pairings */}
      {others.length > 0 && (
        <section className="section border-t border-line bg-bg-alt">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">More pairings</p>
                <h2 className="h2">Continue exploring</h2>
              </div>
              <Link href="/#pairings" className="link mb-5 shrink-0">
                Back to the atelier <ArrowRight />
              </Link>
            </div>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {others.map(p => (
                <Link key={p.slug} href={`/pairings/${p.slug}`} className="group block">
                  <div className="aspect-[4/3] rounded-[4px] p-1 ring-1 ring-line transition group-hover:ring-gold/70">
                    <PairingSurface pairing={p} variant="mini" sizes="(min-width: 768px) 16vw, 50vw" />
                  </div>
                  <p className="t-h4 mt-4 flex items-center justify-between">
                    {p.title}
                    <ArrowRight className="size-4 text-mineral transition-transform group-hover:translate-x-1" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquirySection defaultInterest="Ceramic Tiles" defaultMessage={quoteMessage} />
    </>
  );
}
