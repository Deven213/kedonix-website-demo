import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import EnquirySection from "@/components/EnquirySection";
import SanitaryCard from "@/components/SanitaryCard";
import SanitaryGallery from "@/components/SanitaryGallery";
import { CONTACT } from "@/data/site";
import { SANITARY_CATEGORIES, SANITARYWARE, describe, finishOf, formatDims, sanitaryById, sanitaryIn } from "@/data/sanitaryware";
import JsonLd from "@/components/JsonLd";
import { absolute, breadcrumbLd, madeBy, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SANITARYWARE.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = sanitaryById((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name} ${p.code} – ${SANITARY_CATEGORIES[p.category].name}`,
    description: describe(p),
    path: `/sanitaryware/${p.id}`,
    image: p.image,
  });
}

export default function SanitaryProductPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="wrap h-[70svh] animate-pulse pt-10"><div className="h-full rounded-[4px] bg-bg-alt" /></div>}>
      <Details params={params} />
    </Suspense>
  );
}

const ASSURANCES = ["Samples dispatched on request", "Export-grade packing & documentation", "Combine with tiles in one container"];

async function Details({ params }: Props) {
  const p = sanitaryById((await params).slug);
  if (!p) notFound();
  const cat = SANITARY_CATEGORIES[p.category];
  const finish = finishOf(p);
  const specs: [string, ReactNode][] = [
    ["Model code", <span key="c" className="tabular-nums">{p.code}</span>],
    [
      "Category",
      <Link key="cat" href={`/sanitaryware?category=${p.category}#explore`} className="underline-offset-4 hover:underline">
        {cat.name}
      </Link>,
    ],
    ...(p.dimensions ? [["Dimensions", <span key="d" className="tabular-nums">{formatDims(p.dimensions)}</span>] as [string, ReactNode]] : []),
    ...(p.flushing ? [["Flushing", p.flushing] as [string, ReactNode]] : []),
    ...(p.trap ? [["Trap", p.trap] as [string, ReactNode]] : []),
    ...(finish ? [["Finish", finish] as [string, ReactNode]] : []),
    ...(p.features.length ? [["Features", p.features.join(" · ")] as [string, ReactNode]] : []),
    ["Catalogue page", <span key="pg" className="tabular-nums">{p.page}</span>],
  ];
  const related = sanitaryIn(p.category).filter(x => x.id !== p.id).slice(0, 4);
  const label = `${p.name} (${p.code})`;
  const whatsapp = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello Kedonix, I'd like a quote for ${label}.`)}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${p.name} ${p.code}`,
            description: describe(p),
            image: absolute(p.image),
            url: absolute(`/sanitaryware/${p.id}`),
            category: SANITARY_CATEGORIES[p.category].name,
            mpn: p.code,
            ...madeBy,
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Sanitaryware", path: "/sanitaryware" },
            { name: `${p.name} ${p.code}`, path: `/sanitaryware/${p.id}` },
          ]),
        ]}
      />
      <section className="wrap pt-8 pb-20 sm:pt-10 lg:pb-28">
        <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-1.5 text-muted">
          <Link href="/" className="transition hover:text-accent">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/sanitaryware" className="transition hover:text-accent">Sanitaryware</Link>
          <ChevronRight className="size-3.5" />
          <Link href={`/sanitaryware?category=${p.category}#explore`} className="transition hover:text-accent">{cat.name}</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-ink" aria-current="page">{p.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
            <SanitaryGallery product={p} />
          </div>

          <div className="lg:pt-2">
            <p className="eyebrow !text-gold-deep">Sanitaryware · {cat.name}</p>
            <h1 className="t-h1 mb-4">{p.name}</h1>
            <p className="t-label -mt-1 text-muted">Model {p.code}</p>
            <p className="lead mt-5">{describe(p)}</p>

            <dl className="mt-8 grid grid-cols-2 border-t border-ink">
              {specs.map(([k, v], i) => (
                <div key={k} className={`border-b border-line py-4 ${i % 2 ? "pl-5" : "pr-5"}`}>
                  <dt className="t-overline mb-1 text-xs tracking-[0.16em] text-muted uppercase">{k}</dt>
                  <dd className="t-dim text-[0.9375rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            {p.colours && (
              <div className="mt-8">
                <p className="t-overline mb-3 text-xs tracking-[0.16em] text-muted uppercase">
                  {p.colours.length > 1 ? `Colour options (${p.colours.length})` : "Colour"}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {p.colours.map(c => (
                    <li key={c.name + c.finish} className="t-label font-semibold flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pr-3 pl-1.5 text-xs">
                      <span className="size-5 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} aria-hidden />
                      {c.name} <span className="text-muted">· {c.finish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="#enquiry" className="btn">Request a quote <ArrowRight /></Link>
              <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-outline">
                <MessageCircle /> Ask on WhatsApp
              </a>
            </div>

            <ul className="mt-10 grid gap-1.5 border-t border-line pt-8 text-[0.9375rem]">
              {ASSURANCES.map(a => (
                <li key={a} className="flex items-center gap-3">
                  <Check className="size-4 shrink-0 text-success" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-bg-alt">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">{cat.name}</p>
                <h2 className="h2">More {cat.name.toLowerCase()} designs</h2>
              </div>
              <Link href={`/sanitaryware?category=${p.category}#explore`} className="link mb-5 shrink-0">
                View all {sanitaryIn(p.category).length} <ArrowRight />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map(r => <SanitaryCard key={r.id} product={r} showCategory={false} />)}
            </div>
          </div>
        </section>
      )}

      <EnquirySection defaultInterest="Sanitaryware" defaultMessage={`Product: ${label}\nQuantity: \nDestination port: `} />
    </>
  );
}
