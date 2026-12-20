import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ApplicationSpaces from "@/components/ApplicationSpaces";
import ColourShowroom from "@/components/ColourShowroom";
import HeroSlider from "@/components/HeroSlider";
import RoomVisualizer from "@/components/RoomVisualizer";
import CapabilityStory from "@/components/CapabilityStory";
import WoodenShowcase from "@/components/WoodenShowcase";
import EnquirySection from "@/components/EnquirySection";
import FormatStudio from "@/components/FormatStudio";
import { getCuratedProducts } from "@/lib/featured";
import {
  COLLECTION_ORDER,
  COLLECTIONS,
  COLOUR_FAMILIES,
  productBySlug,
} from "@/data/site";
import { SANITARY_CATEGORIES, SANITARY_CATEGORY_ORDER, SANITARY_LIFESTYLE, SANITARYWARE } from "@/data/sanitaryware";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { organizationLd, pageMeta, websiteLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "KEDONIX | Porcelain & Ceramic Tiles Manufacturer and Exporter in India",
  description:
    "KEDONIX is a porcelain and ceramic tiles manufacturer and exporter in Morbi, Gujarat, India. Explore our tile collections and sanitaryware, and request samples or an export quote.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  // the designs the website shows (published selection, ≤ 10 per series) — every count below uses these
  const visible = await getCuratedProducts();
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <HeroSlider />

      {/* Brand introduction — an editorial statement, then the two divisions as an asymmetric pair of photographs
          (text sits beside the images, never over a gradient) */}
      <section className="section wrap">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="eyebrow">KEDONIX · Morbi, Gujarat, India</p>
            <h1 className="t-h1 max-w-[20ch] text-ink">Porcelain &amp; Ceramic Tiles Manufacturer and Exporter in India</h1>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lead">
              KEDONIX manufactures porcelain tiles, ceramic tiles and sanitaryware in Morbi, Gujarat, and exports them to importers, distributors, wholesalers and project contractors. You choose the
              designs; we send samples, check every batch, pack for the journey and prepare the shipping documents.
            </p>
            <dl className="mt-8 grid grid-cols-3 border-t border-line pt-6">
              {[
                [String(visible.length), "Tile designs"],
                [String(COLLECTION_ORDER.length), "Collections · 600 to 1200 mm formats"],
                [String(Object.keys(COLOUR_FAMILIES).length), "Colour families"],
              ].map(([value, label], i) => (
                <div key={label} className={i ? "border-l border-line pl-5" : "pr-5"}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-none text-ink">{value}</dd>
                  <dd className="t-meta mt-2 text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div id="divisions" className="mt-16 grid gap-14 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <p className="eyebrow lg:col-span-12 lg:-mb-6">What we manufacture and export</p>
          {[
            {
              id: "porcelain-tiles",
              href: "/products",
              title: "Porcelain Tiles",
              image: productBySlug("negro-sez-glossy")!.images.room, // an Inky Glossy room not used elsewhere on the page
              alt: "Inky Glossy tiles installed in an interior",
              meta: `${COLLECTION_ORDER.length} collections · ${visible.length} designs`,
              items: COLLECTION_ORDER.map(id => COLLECTIONS[id].name),
              cta: "Explore tiles",
              layout: "lg:col-span-7",
              ratio: "aspect-[5/4]",
            },
            {
              id: "sanitaryware",
              href: "/sanitaryware",
              title: "Sanitaryware",
              image: SANITARY_LIFESTYLE.hero,
              alt: "Pedestal basins in a contemporary bathroom",
              meta: `${SANITARY_CATEGORY_ORDER.length} categories · ${SANITARYWARE.length} products`,
              items: SANITARY_CATEGORY_ORDER.map(id => SANITARY_CATEGORIES[id].name),
              cta: "Explore sanitaryware",
              layout: "lg:col-span-4 lg:col-start-9 lg:mt-36",
              ratio: "aspect-[4/5]",
            },
          ].map(d => (
            <Link key={d.href} id={d.id} href={d.href} className={`reveal group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${d.layout}`}>
              <span className={`relative block overflow-hidden bg-well ${d.ratio}`}>
                <Image
                  src={d.image}
                  alt={d.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition duration-[1400ms] ease-(--ease-out-soft) group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-6 block">
                <span className="t-overline block text-gold-deep">{d.meta}</span>
                <span className="t-h2 mt-2 block text-ink">{d.title}</span>
                <span className="t-body-sm mt-3 block max-w-[52ch] text-muted">{d.items.join(" · ")}</span>
                <span className="link mt-4">
                  {d.cta} <ArrowRight />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured porcelain designs, by colour */}
      <ColourShowroom />

      {/* Wooden Series — the 10 selected wood-look designs */}
      <WoodenShowcase />

      {/* Application areas — the spaces: whole interiors, editorial, a different composition from the collections */}
      <ApplicationSpaces />

      {/* Room visualiser — lay any design on the wall and floor of a 3D room (the curated pairings are presets) */}
      <RoomVisualizer />

      {/* Why Kedonix — the manufacturing story in real photographs, then the figures */}
      <CapabilityStory />

      {/* Tile format studio: the formats, true proportions, compare */}
      <FormatStudio />

      <EnquirySection />
    </>
  );
}
