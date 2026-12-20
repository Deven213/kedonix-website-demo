import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import LandingPage from "@/components/LandingPage";
import { TILE_LANDINGS, tileLanding, type TileLanding } from "@/data/landing";
import { COLLECTIONS } from "@/data/site";
import { getCuratedProducts } from "@/lib/featured";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TILE_LANDINGS.map(l => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = tileLanding((await params).slug);
  if (!l) return {};
  return pageMeta({ title: l.metaTitle, description: l.metaDescription, path: `/tiles/${l.slug}`, image: l.image, absoluteTitle: true });
}

export default function TileLandingPage({ params }: Props) {
  return (
    <Suspense>
      <Landing params={params} />
    </Suspense>
  );
}

async function Landing({ params }: Props) {
  const l = tileLanding((await params).slug);
  if (!l) notFound();
  // only the designs the website shows (the published selection)
  const products = (await getCuratedProducts()).filter(l.filter);
  return (
    <LandingPage
      path={`/tiles/${l.slug}`}
      description={l.metaDescription}
      crumb={l.crumb}
      eyebrow={l.eyebrow}
      title={l.h1}
      intro={l.intro.map(t => <p key={t}>{t}</p>)}
      facts={facts(l, products.length)}
      products={products}
      productsTitle={l.productsTitle}
      productsIntro="Each design opens its own page with the room photograph, faces and catalogue details."
      sections={l.sections.map(s => ({ title: s.title, body: s.body.map(t => <p key={t}>{t}</p>) }))}
      related={l.related}
      enquiry={{ interest: "Ceramic Tiles", message: l.enquiryMessage }}
    />
  );
}

function facts(l: TileLanding, count: number): [string, string][] {
  const cols = l.collections.map(id => COLLECTIONS[id]);
  return [
    ["Collections", cols.map(c => c.name).join(", ")],
    ["Sizes", [...new Set(cols.map(c => c.size))].join(", ")],
    ["Finish", [...new Set(cols.map(c => c.finish))].join(", ")],
    ["Designs shown", String(count)],
  ];
}
