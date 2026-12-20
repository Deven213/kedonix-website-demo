import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import EnquirySection from "@/components/EnquirySection";
import SanitaryCard from "@/components/SanitaryCard";
import SanitaryExplorer from "@/components/SanitaryExplorer";
import { WHY } from "@/data/site";
import {
  SANITARY_CATEGORY_ORDER,
  SANITARY_LIFESTYLE,
  SANITARY_TECH_SPEC,
  SANITARYWARE,
} from "@/data/sanitaryware";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, collectionPageLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sanitaryware Manufacturer & Exporter in India – WCs & Basins",
  description:
    "Sanitaryware manufactured and exported by KEDONIX from Morbi, India: one-piece and wall-hung WCs, table-top, pedestal and wall-mounted basins, urinals and Orissa pans. Mix with tiles in one container.",
  path: "/sanitaryware",
  image: "/sanitaryware/_lifestyle/pedestal-room.webp",
  absoluteTitle: true,
});

const MIXED = WHY.find(w => w.title === "Mixed containers");

export default function SanitarywarePage() {
  const featured = SANITARYWARE.filter(p => p.featured);
  return (
    <>
      <JsonLd
        data={[
          collectionPageLd({
            name: "Sanitaryware Manufacturer & Exporter in India – WCs & Basins",
            description: String(metadata.description),
            path: "/sanitaryware",
            items: SANITARYWARE.map(p => ({ name: `${p.name} ${p.code}`, path: `/sanitaryware/${p.id}` })),
          }),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Sanitaryware", path: "/sanitaryware" }]),
        ]}
      />
      {/* A. Hero */}
      <section className="surface-dark relative overflow-hidden">
        <div className="wrap grid items-center gap-10 pt-8 pb-16 sm:pt-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20">
          <div className="animate-[heroIn_900ms_var(--ease-out-soft)_both]">
            <nav aria-label="Breadcrumb" className="t-label mb-10 flex items-center gap-1.5 text-on-dark-muted">
              <Link href="/" className="transition hover:text-gold">Home</Link>
              <ChevronRight className="size-3.5" />
              <span className="text-on-dark" aria-current="page">Sanitaryware</span>
            </nav>
            <p className="eyebrow !text-brass">Sanitaryware division</p>
            <h1 className="t-hero max-w-[14ch]">Refined Sanitaryware Collections</h1>
            <p className="lead mt-6 !text-on-dark-muted">
              WCs, basins, urinals and Orissa pans to go with our tiles, so one manufacturer and exporter can cover a whole bathroom. Every product
              here comes from our sanitaryware catalogue, listed with its model code and dimensions.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#explore" className="btn">
                Explore Sanitaryware <ArrowDown />
              </Link>
              <Link href="#enquiry" className="btn btn-ghost">Request a quote</Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-2 border-t border-line-dark pt-6">
              <div>
                <dt className="t-overline text-xs tracking-[0.16em] text-on-dark-muted uppercase">Categories</dt>
                <dd className="mt-1 font-serif text-3xl text-on-dark tabular-nums">{SANITARY_CATEGORY_ORDER.length}</dd>
              </div>
              <div>
                <dt className="t-overline text-xs tracking-[0.16em] text-on-dark-muted uppercase">Curated products</dt>
                <dd className="mt-1 font-serif text-3xl text-on-dark tabular-nums">{SANITARYWARE.length}</dd>
              </div>
            </dl>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={SANITARY_LIFESTYLE.hero} alt="Twin pedestal basins in a contemporary bathroom" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* B. Explore our collections — category cards, then each category's own browsing area */}
      <section id="explore" className="section scroll-mt-[var(--header-h)]">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Explore our collections</p>
              <h2 className="h2">Find the right fit for your bathroom</h2>
            </div>
            <p className="max-w-[46ch] text-muted lg:mb-5 lg:text-right">
              Ten categories, from one-piece WCs to wall-hung basins. Open one to compare models by code, size and features.
            </p>
          </div>
          <div className="mt-10">
            <Suspense fallback={<div className="h-[60svh] animate-pulse rounded-[4px] bg-well" />}>
              <SanitaryExplorer />
            </Suspense>
          </div>
        </div>
      </section>
      {/* C. Featured products */}
      <section className="section bg-bg-alt">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Featured</p>
              <h2 className="h2">Selected from across the range</h2>
            </div>
            <Link href="#explore" className="link mb-5 shrink-0">All {SANITARY_CATEGORY_ORDER.length} categories <ArrowRight /></Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map(p => <SanitaryCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Editorial band: complete bathrooms, one shipment */}
      <section className="surface-dark">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image src={SANITARY_LIFESTYLE.blue} alt="One-piece and floor-mounted WCs against a teal wall" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex items-center px-5 py-14 sm:px-10 lg:px-16">
            <div className="max-w-[46ch]">
              <p className="eyebrow !text-brass">Two divisions</p>
              <h2 className="h2 text-on-dark">Tiles and sanitaryware in one order</h2>
              <p className="mt-4 text-on-dark-muted">
                Choose the floor and wall tiles and the sanitaryware for the same project from one manufacturer.{MIXED ? ` ${MIXED.text}` : ""}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/products" className="btn btn-light">Porcelain tiles <ArrowRight /></Link>
                <Link href="#explore" className="btn btn-ghost">Sanitaryware range</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue technical specification */}
      <section className="section bg-bg-alt">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Technical specification</p>
            <h2 className="h2">Specification against the ISI requirement</h2>
            <p className="mt-4 max-w-[44ch] text-muted">The specification table published in our sanitaryware catalogue, shown as stated there.</p>
          </div>
          <div className="overflow-x-auto rounded-[4px] border border-line bg-surface">
            <table className="w-full min-w-[560px] text-left text-[0.875rem]">
              <thead>
                <tr className="bg-ink text-on-dark">
                  <th scope="col" className="t-overline px-4 py-3 text-xs tracking-[0.16em] uppercase">Particulars</th>
                  <th scope="col" className="t-overline px-4 py-3 text-xs tracking-[0.16em] uppercase">ISI requirement</th>
                  <th scope="col" className="t-overline px-4 py-3 text-xs tracking-[0.16em] text-gold uppercase">Value</th>
                </tr>
              </thead>
              <tbody>
                {SANITARY_TECH_SPEC.map(r => (
                  <tr key={r.particular} className="border-t border-line align-top">
                    <th scope="row" className="px-4 py-3 font-semibold">{r.particular}</th>
                    <td className="px-4 py-3 text-muted">{r.requirement}</td>
                    <td className="px-4 py-3">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <EnquirySection defaultInterest="Sanitaryware" defaultMessage={"Sanitaryware enquiry\nProducts / model codes: \nQuantity: \nDestination port: "} />
    </>
  );
}
