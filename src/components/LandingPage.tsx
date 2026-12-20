import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Product } from "@/data/site";
import ProductCard from "./ProductCard";
import EnquirySection from "./EnquirySection";
import JsonLd from "./JsonLd";
import { breadcrumbLd, collectionPageLd } from "@/lib/seo";

export type LandingSection = { title: string; body: ReactNode };
export type LandingLink = { href: string; label: string; text?: string };

/**
 * Layout for the keyword landing pages (tile ranges, export, bulk supply…), built from the site's own
 * components and type scale: breadcrumb, H1 + introduction, key facts, the designs, information sections,
 * related pages and the enquiry form.
 */
export default function LandingPage({
  path,
  description,
  crumb,
  eyebrow,
  title,
  intro,
  facts = [],
  products = [],
  productsTitle,
  productsIntro,
  sections = [],
  related = [],
  enquiry,
  after,
  afterRelated,
}: {
  path: string;
  /** the page's meta description, reused in its structured data */
  description: string;
  crumb: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  facts?: [label: string, value: string][];
  products?: Product[];
  productsTitle?: string;
  productsIntro?: string;
  sections?: LandingSection[];
  related?: LandingLink[];
  enquiry?: { interest?: string; message?: string };
  /** extra content after the information sections */
  after?: ReactNode;
  /** extra content after the related pages, before the enquiry form */
  afterRelated?: ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: crumb, path },
          ]),
          ...(products.length ? [collectionPageLd({ name: title, description, path, products })] : []),
        ]}
      />

      <section className="wrap pt-8 pb-14 sm:pt-10 lg:pb-20">
        <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-1.5 text-muted">
          <Link href="/" className="transition hover:text-accent">Home</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-ink" aria-current="page">{crumb}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="t-h1 max-w-[22ch] text-ink">{title}</h1>
            <div className="lead mt-5 max-w-[60ch] space-y-4">{intro}</div>
          </div>
          {facts.length > 0 && (
            <dl className="grid content-start gap-0 self-end border-t border-line lg:col-span-4 lg:col-start-9">
              {facts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                  <dt className="t-meta text-muted">{label}</dt>
                  <dd className="text-right text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {products.length > 0 && (
        <section aria-labelledby="landing-products" className="wrap pb-16 lg:pb-24">
          <div className="mb-8 flex flex-col justify-between gap-3 border-t border-line pt-10 sm:flex-row sm:items-end">
            <div>
              <h2 id="landing-products" className="t-h2 text-ink">{productsTitle ?? "Designs"}</h2>
              {productsIntro && <p className="mt-2 max-w-[60ch] text-muted">{productsIntro}</p>}
            </div>
            <Link href="/products" className="link shrink-0">
              All collections <ArrowRight />
            </Link>
          </div>
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 3} />
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="wrap pb-16 lg:pb-24">
          <div className="grid gap-x-12 gap-y-12 border-t border-line pt-12 md:grid-cols-2">
            {sections.map(s => (
              <div key={s.title}>
                <h2 className="t-h3 text-ink">{s.title}</h2>
                <div className="mt-3 max-w-[60ch] space-y-3 text-body">{s.body}</div>
              </div>
            ))}
          </div>
          {after}
        </section>
      )}

      {related.length > 0 && (
        <nav aria-labelledby="landing-related" className="wrap pb-16 lg:pb-24">
          <h2 id="landing-related" className="t-h3 border-t border-line pt-10 text-ink">Related pages</h2>
          {/* column count matches the number of links so the hairline grid never shows an empty cell */}
          <ul className={`mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 ${related.length % 3 === 0 ? "lg:grid-cols-3" : related.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-2"}`}>
            {related.map(r => (
              <li key={r.href} className="bg-bg">
                <Link href={r.href} className="group flex h-full flex-col gap-1.5 p-5 transition-colors hover:bg-surface">
                  <span className="t-h4 flex items-center justify-between gap-3 text-ink">
                    {r.label} <ArrowRight className="size-4 text-gold-deep transition-transform group-hover:translate-x-0.5" />
                  </span>
                  {r.text && <span className="t-body-sm text-muted">{r.text}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {afterRelated}

      <EnquirySection defaultInterest={enquiry?.interest} defaultMessage={enquiry?.message} />
    </>
  );
}
