import type { Metadata } from "next";
import ExportRegions from "@/components/ExportRegions";
import { pageMeta } from "@/lib/seo";

// Export Network page: the homepage's export-regions section on a page of its own (linked from the header)
export const metadata: Metadata = pageMeta({
  title: "Export Network – Regions and Countries KEDONIX Exports To",
  description: "The regions and countries KEDONIX exports porcelain tiles, ceramic tiles and sanitaryware to from Morbi, Gujarat, India.",
  path: "/export-network",
});

export default function ExportNetworkPage() {
  return (
    <>
      <h1 className="sr-only">KEDONIX Export Network</h1>
      <ExportRegions />
    </>
  );
}
