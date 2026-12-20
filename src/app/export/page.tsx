import type { Metadata } from "next";
import Link from "next/link";
import ExportRegions from "@/components/ExportRegions";
import LandingPage from "@/components/LandingPage";
import { STEPS, WHY } from "@/data/site";
import { pageMeta } from "@/lib/seo";

// The international page: for importers, wholesalers, distributors and project buyers outside India.
// One page for every market — country pages wait until each market's shipping and product details are confirmed.
const DESCRIPTION =
  "Porcelain tiles, ceramic tiles and sanitaryware manufactured in Morbi and exported from India for importers, distributors and project buyers: samples, FOB or CIF quotes, mixed containers.";

export const metadata: Metadata = pageMeta({
  title: "Porcelain & Ceramic Tiles Exporter from India",
  description: DESCRIPTION,
  path: "/export",
  image: "/company/showroom.webp",
});

const why = (title: string) => WHY.find(w => w.title === title)?.text ?? "";

export default function ExportPage() {
  return (
    <LandingPage
      path="/export"
      description={DESCRIPTION}
      crumb="Export"
      eyebrow="For importers, distributors and project buyers"
      title="Porcelain and ceramic tiles, manufactured in Morbi and exported from India"
      intro={
        <>
          <p>
            We manufacture in Morbi, Gujarat, and export to importers, distributors, wholesalers and project contractors outside India. You choose the designs; we
            arrange samples, check every batch, pack for the journey and prepare the shipping documents.
          </p>
          <p>{why("Production")} Tiles and sanitaryware can travel in the same container.</p>
        </>
      }
      facts={[
        ["Ships from", "India's west-coast ports"],
        ["Price terms", "FOB, CIF or EXW"],
        ["Quote", "With samples, within 48 hours"],
        ["Containers", "Tiles and sanitaryware mixed"],
      ]}
      sections={[
        {
          title: "Quality checks before packing",
          body: <p>{why("Quality checks")}</p>,
        },
        {
          title: "Mixed containers",
          body: (
            <p>
              {why("Mixed containers")} See the <Link href="/sanitaryware" className="link">sanitaryware range</Link> and the{" "}
              <Link href="/products" className="link">tile collections</Link>.
            </p>
          ),
        },
        {
          title: "Export packing",
          body: <p>{STEPS.find(s => s.title === "Packing")?.text}</p>,
        },
        {
          title: "Warranty and support",
          body: <p>{why("Warranty and support")}</p>,
        },
      ]}
      after={<ExportProcess />}
      related={[
        { href: "/bulk-enquiry", label: "Bulk and wholesale orders", text: "What to send for a container quote" },
        { href: "/tiles/600x1200-porcelain-tiles", label: "600 × 1200 mm porcelain tiles", text: "The main export format" },
        { href: "/tile-sizes", label: "Tile sizes", text: "Every format across the collections" },
        { href: "/sanitaryware", label: "Sanitaryware", text: "Closets, basins and urinals" },
      ]}
      enquiry={{ interest: "Mixed Container", message: "Export enquiry\nProducts and designs: \nQuantity (sq.m / containers): \nDestination port and country: " }}
      afterRelated={<ExportRegions />}
    />
  );
}

/** The five steps from enquiry to shipping documents (anchor: /export#process) */
function ExportProcess() {
  return (
    <div id="process" className="mt-16 scroll-mt-[calc(var(--header-h)+16px)] border-t border-line pt-12">
      <h2 className="t-h2 text-ink">Export process</h2>
      <p className="mt-3 max-w-[60ch] text-muted">From your first enquiry to the documents your customs broker needs.</p>
      <ol className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <li key={s.title} className="bg-bg p-5">
            <span className="t-meta text-gold-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="t-h4 mt-2 text-ink">{s.title}</h3>
            <p className="t-body-sm mt-2 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
