import type { Metadata } from "next";
import Link from "next/link";
import LandingPage from "@/components/LandingPage";
import { COLLECTION_ORDER, COLLECTIONS } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const DESCRIPTION =
  "Tile sizes from KEDONIX: 300 × 300 mm ceramic floor tiles, 600 × 1200 mm glossy, matt, decor and wood-look tiles, 600 × 600 mm polished and 3D tiles, and 1200 × 1200 / 1000 × 1000 mm large format slabs.";

export const metadata: Metadata = pageMeta({
  title: "Tile Sizes – 300x300, 600x1200, 600x600 & Large Format",
  description: DESCRIPTION,
  path: "/tile-sizes",
  image: "/catalogue/fame-beige-wood/room.webp",
  absoluteTitle: true,
});

// sizes exactly as each collection's catalogue states them
const BY_SIZE = Object.values(
  COLLECTION_ORDER.reduce<Record<string, { size: string; ids: typeof COLLECTION_ORDER }>>((acc, id) => {
    const size = COLLECTIONS[id].size;
    (acc[size] ??= { size, ids: [] }).ids.push(id);
    return acc;
  }, {}),
).sort((x, y) => Number(y.size.startsWith("300×300")) - Number(x.size.startsWith("300×300")));

const LANDING: Partial<Record<string, string>> = { "600×1200 mm": "/tiles/600x1200-porcelain-tiles" };

export default function TileSizesPage() {
  return (
    <LandingPage
      path="/tile-sizes"
      description={DESCRIPTION}
      crumb="Tile sizes"
      eyebrow="Formats"
      title="Tile sizes"
      intro={
        <>
          <p>Our collections come in four formats. The table lists each size with the collections made in it, their finish and, where the catalogue states it, the thickness.</p>
          <p>Larger tiles mean fewer grout lines; the smaller 600 × 600 mm format suits polished floors and 3D feature walls, and the compact 300 × 300 mm ceramic format covers fourteen ranges from terracotta and Moroccan decor to pool mosaics and plain colours.</p>
        </>
      }
      after={
        <div className="mt-16 overflow-x-auto border-t border-line pt-12">
          <h2 className="t-h2 text-ink">Sizes by collection</h2>
          <table className="mt-6 w-full min-w-[36rem] border-collapse text-left">
            <thead>
              <tr className="t-meta border-b border-line-strong text-muted">
                <th scope="col" className="py-3 pr-6 font-medium">Size</th>
                <th scope="col" className="py-3 pr-6 font-medium">Collection</th>
                <th scope="col" className="py-3 pr-6 font-medium">Finish</th>
                <th scope="col" className="py-3 font-medium">Thickness</th>
              </tr>
            </thead>
            <tbody>
              {BY_SIZE.flatMap(({ size, ids }) =>
                ids.map((id, i) => {
                  const c = COLLECTIONS[id];
                  return (
                    <tr key={id} className="border-b border-line align-top">
                      {i === 0 && (
                        <th scope="rowgroup" rowSpan={ids.length} className="py-3.5 pr-6 font-medium text-ink">
                          {LANDING[size] ? <Link href={LANDING[size]!} className="link">{size}</Link> : size}
                        </th>
                      )}
                      <td className="py-3.5 pr-6">
                        <Link href={`/products?collection=${id}`} className="text-ink underline-offset-4 hover:underline">{c.name}</Link>
                      </td>
                      <td className="py-3.5 pr-6 text-body">{c.finish}</td>
                      <td className="py-3.5 text-body">{c.thickness ?? "On request"}</td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
      }
      sections={[
        {
          title: "300 × 300 mm",
          body: (
            <p>
              A compact ceramic floor-tile format in fourteen ranges, each with its own catalogue designs: Cotto, Moroccan, Swimming Pool, InterStone, Subway, Athangudi, Cool Roof, Rock, Jewel, Regalia, Digital Rustic, Prime Terrazzo, Inlay and Plain &amp; Antiskid.{" "}
              <Link href="/products" className="link">Open the 300 × 300 mm collections</Link>.
            </p>
          ),
        },
        {
          title: "600 × 1200 mm",
          body: <p>The main format, in glossy, matt, decor and wood-look designs. <Link href="/tiles/600x1200-porcelain-tiles" className="link">See every 600 × 1200 mm design</Link>.</p>,
        },
        {
          title: "Large format: 1200 × 1200 and 1000 × 1000 mm",
          body: <p>{COLLECTIONS["large-format"].text} {COLLECTIONS["large-format"].detail}</p>,
        },
      ]}
      related={[
        { href: "/tiles/glossy-porcelain-tiles", label: "Glossy porcelain tiles" },
        { href: "/tiles/matt-porcelain-tiles", label: "Matt porcelain tiles" },
        { href: "/tiles/decorative-tiles", label: "Decorative tiles" },
      ]}
      enquiry={{ interest: "Ceramic Tiles", message: "Tile size enquiry\nSize(s): \nDesigns: \nQuantity: \nDestination port: " }}
    />
  );
}
