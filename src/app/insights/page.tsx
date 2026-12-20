import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { POSTS } from "@/data/site";
import { pageMeta } from "@/lib/seo";

// Insights index. Kept out of search results (noindex) until the first articles are published, so the
// site doesn't index a page of "coming soon" titles.
export const metadata: Metadata = pageMeta({
  title: "Insights – Guides for Tile and Sanitaryware Importers",
  description: "Practical guides for importers buying porcelain tiles and sanitaryware from India: sourcing, shipping terms and design.",
  path: "/insights",
  noindex: true,
});

export default function InsightsPage() {
  return (
    <section className="wrap pt-8 pb-20 sm:pt-10 lg:pb-28">
      <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-1.5 text-muted">
        <Link href="/" className="transition hover:text-accent">Home</Link>
        <ChevronRight className="size-3.5" />
        <span className="text-ink" aria-current="page">Insights</span>
      </nav>
      <p className="eyebrow">Insights</p>
      <h1 className="t-h1 text-ink">Practical guides for importers</h1>
      {/* one lead story and two shorter ones, as on the homepage */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        {POSTS.slice(0, 1).map(p => (
          <article key={p.title} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-well">
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-5 flex items-center gap-3">
              <span className="t-overline text-xs text-accent">{p.tag}</span>
              <span className="t-meta text-muted">Coming soon</span>
            </p>
            <h2 className="t-h2 mt-2 max-w-[24ch]">{p.title}</h2>
          </article>
        ))}
        <div className="grid content-start gap-8 lg:col-span-5">
          {POSTS.slice(1).map(p => (
            <article key={p.title} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-5 border-t border-line pt-8 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-8">
              <div className="relative aspect-[4/5] overflow-hidden bg-well">
                <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
              </div>
              <div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="t-overline text-xs text-accent">{p.tag}</span>
                  <span className="t-meta text-muted">Coming soon</span>
                </p>
                <h2 className="t-h3 mt-2">{p.title}</h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
