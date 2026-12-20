import type { Metadata } from "next";
import Link from "next/link";
import LandingPage from "@/components/LandingPage";
import { STEPS, WHY } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const DESCRIPTION =
  "Bulk and wholesale porcelain tiles direct from the manufacturer in Morbi, India, for importers, distributors and project contractors. Send designs, quantities and port for an FOB or CIF quote.";

export const metadata: Metadata = pageMeta({
  title: "Bulk Porcelain Tiles from the Manufacturer – Wholesale Orders",
  description: DESCRIPTION,
  path: "/bulk-enquiry",
  image: "/company/infrastructure-hall.webp",
  absoluteTitle: true,
});

const step = (title: string) => STEPS.find(s => s.title === title)?.text ?? "";

export default function BulkEnquiryPage() {
  return (
    <LandingPage
      path="/bulk-enquiry"
      description={DESCRIPTION}
      crumb="Bulk enquiry"
      eyebrow="Wholesale · Distribution · Projects"
      title="Bulk porcelain tiles for wholesale and project supply"
      intro={
        <>
          <p>
            We work with importers, distributors, wholesalers and project contractors. Send the designs, sizes and quantities you
            need and your destination port; we reply with samples and an FOB or CIF price.
          </p>
          <p>{WHY.find(w => w.title === "Mixed containers")?.text}</p>
        </>
      }
      sections={[
        {
          title: "What to include in your enquiry",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Designs or collections (product names from this site are enough)</li>
              <li>Size and finish</li>
              <li>Quantity in square metres or containers</li>
              <li>Destination port and country</li>
              <li>Whether you need your own branding on cartons</li>
            </ul>
          ),
        },
        {
          title: "Samples and quote",
          body: <p>{step("Samples and quote")}</p>,
        },
        {
          title: "Production and checks",
          body: <p>{step("Order and QC")} {WHY.find(w => w.title === "Quality checks")?.text}</p>,
        },
        {
          title: "Packing and documents",
          body: (
            <p>
              {step("Packing")} {step("Shipping and documents")} <Link href="/export#process" className="link">See the export process</Link>.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/export", label: "Exporting from India", text: "Regions, process and documents" },
        { href: "/products", label: "Tile collections", text: "Every collection and design" },
        { href: "/sanitaryware", label: "Sanitaryware", text: "Add sanitaryware to the same container" },
      ]}
      enquiry={{ interest: "Ceramic Tiles", message: "Bulk / wholesale enquiry\nDesigns or collections: \nSize and finish: \nQuantity (sq.m / containers): \nDestination port and country: " }}
    />
  );
}
