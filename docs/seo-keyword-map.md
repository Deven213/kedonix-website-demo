# KEDONIX – keyword-to-page map

Site: https://www.kedonix.in · Updated 10 Nov 2026

One primary keyword per page; no two pages share a primary keyword. Everything stated on these pages comes from
content already on the site or the product catalogues (`src/data/site.ts`). Nothing about certifications,
capacity, prices, reviews or export volumes has been added.

> **Positioning note: manufacturer vs. supplier.** The site's own copy says *"We work with partner plants in Morbi
> that run modern kilns and digital printing lines."* So pages say the tiles are **made in Morbi** and that KEDONIX
> **supplies and exports** them. They do not say KEDONIX is the manufacturer. If KEDONIX owns or operates a plant,
> send proof (plant name, address, licences or photos). The manufacturer keywords can then become primary claims
> on `/` and `/products`.

---

## Keyword clusters → pages

| Keyword cluster | Page (primary owner) | Also supports |
|---|---|---|
| Porcelain tiles supplier India | `/` | `/products` |
| Porcelain tiles manufacturer India | `/products` (honest wording: "made in Morbi, India") | `/` |
| Ceramic tiles manufacturer Morbi | `/products` (secondary) | `/export`, `/` |
| Tiles exporter from India | `/export` | `/`, `/bulk-enquiry` |
| Indian porcelain tiles exporter | `/export` (secondary) | `/` |
| Sanitaryware supplier and exporter India | `/sanitaryware` | `/export` |
| 600x1200 porcelain tiles | `/tiles/600x1200-porcelain-tiles` | `/tile-sizes` |
| Matt porcelain tiles | `/tiles/matt-porcelain-tiles` | — |
| Glossy porcelain tiles | `/tiles/glossy-porcelain-tiles` | — |
| Decorative ceramic tiles | `/tiles/decorative-tiles` | `/tiles/matt-porcelain-tiles` |
| Bulk porcelain tiles supplier | `/bulk-enquiry` | `/export` |
| Porcelain tiles wholesale supplier | `/bulk-enquiry` (secondary, same intent) | — |
| Porcelain tile sizes (added) | `/tile-sizes` | — |

---

## Page by page

### 1. Homepage – `/`
- **Title:** Porcelain Tiles Supplier in India & Sanitaryware Exporter | KEDONIX
- **H1:** Tiles and sanitaryware from India, packed and documented for export. This is the existing introduction heading; the hero slide titles are no longer marked up as the H1.
- **Primary keyword:** porcelain tiles supplier India
- **Secondary keywords:** Indian porcelain tiles exporter, sanitaryware exporter India, Morbi tiles
- **Intent:** commercial / navigational
- **Audience:** importers, distributors, wholesalers, project contractors
- **Content now:** the existing sections, plus a "browse by finish and size" link row under Featured designs
- **Internal links:** `/products`, `/sanitaryware`, the four `/tiles/*` pages, `/tile-sizes`, `/bulk-enquiry`
- **Structured data:** Organization (name, address, phone, email, 7 social profiles), WebSite
- **Missing information:**
  - a logo image file for Organization `logo` and for social previews;
  - a verified number of export countries. The hero slide says "more than 40", but 25 countries are listed.

### 2. Porcelain tiles – `/products`
- **Title:** Porcelain Tiles from India – Glossy, Matt, Wood, 3D & Large Format
- **H1:** Explore Our Collections (existing)
- **Primary keyword:** porcelain tiles manufacturer India (wording: "made in Morbi, India")
- **Secondary keywords:** ceramic tiles manufacturer Morbi, porcelain tile collections
- **Intent:** commercial
- **Audience:** buyers comparing ranges
- **Recommended content:** a 2–3 sentence introduction under the H1 naming Morbi and the eight collections. It isn't added yet because the explorer's heading text is shared with the selected-collection view.
- **Internal links:** collections, product pages, `/tiles/*`
- **Note:** the `?collection=` views share the `/products` canonical, so they don't compete with the `/tiles/*` pages.

### 3. Sanitaryware – `/sanitaryware`
- **Title:** Sanitaryware Supplier & Exporter from India – WCs, Basins, Urinals
- **H1:** Refined Bathroom Collections (existing)
- **Primary keyword:** sanitaryware supplier and exporter India
- **Secondary keywords:** one-piece WC exporter, wall-hung WC, table-top basin, urinal supplier
- **Intent:** commercial
- **Audience:** bathroom importers, distributors, mixed-container buyers
- **Internal links:** product pages, `/export`
- **Structured data:** product pages carry Product (name, code, category, image) and BreadcrumbList
- **Missing information:** packing (pieces per carton or container) and colour availability by model, if the catalogues have them

### 4. Export network and export process – `/export` (new)
- **Title:** Tiles Exporter from India – Porcelain Tiles & Sanitaryware Export
- **H1:** Porcelain tiles and sanitaryware, exported from India
- **Primary keyword:** tiles exporter from India
- **Secondary keywords:** Indian porcelain tiles exporter, FOB CIF tiles India, mixed container tiles sanitaryware
- **Intent:** commercial, international
- **Audience:** importers, wholesalers, distributors and project buyers outside India
- **Content:**
  - who we supply;
  - Morbi partner plants;
  - quality checks;
  - mixed containers;
  - export packing;
  - warranty;
  - the five-step export process, at `/export#process`;
  - the six regions with their countries.
- **Internal links:** `/bulk-enquiry`, `/tiles/600x1200-porcelain-tiles`, `/tile-sizes`, `/sanitaryware`. The footer's "Export Process" link now points to `/export#process`; it used to be dead.
- **Missing information:**
  - loading ports by name;
  - typical transit times;
  - the export documents each region needs;
  - minimum order quantity;
  - lead time.
- **Country pages:** none have been created. Add one only when that market's shipping, product and market details are confirmed.

### 5. Tile sizes – `/tile-sizes` (new)
- **Title:** Porcelain Tile Sizes – 600x1200, 600x600 & Large Format
- **H1:** Porcelain tile sizes
- **Primary keyword:** porcelain tile sizes
- **Secondary keywords:** 600x600 tiles, 1200x1200 tiles, large format tiles India
- **Intent:** informational / commercial
- **Content:** a size → collection → finish → thickness table generated from the catalogue data. Thickness reads "On request" where a catalogue doesn't state it.
- **Missing information:**
  - thickness for Matt, Matt Decore, Glossy Series, 3D and Polished;
  - packing per box for each size.
- **Note:** the homepage Format Studio also shows 300×600, 800×800, 800×1600 and 1200×2400 mm. None of the catalogues on the site lists those sizes. Please confirm whether they can be supplied.

### 6. 600 × 1200 mm – `/tiles/600x1200-porcelain-tiles` (new)
- **Title:** 600x1200 Porcelain Tiles – Glossy, Matt & Wood Looks from India
- **H1:** 600 × 1200 mm porcelain tiles
- **Primary keyword:** 600x1200 porcelain tiles
- **Secondary keywords:** 60x120 tiles, 2x4 porcelain tiles, large porcelain floor tiles
- **Intent:** commercial
- **Content:**
  - the five 600 × 1200 mm collections, with their catalogue descriptions;
  - faces and thickness;
  - how ordering for export works;
  - the 50 published designs in this size.
- **Structured data:** CollectionPage with an ItemList of the designs, and BreadcrumbList

### 7. Matt – `/tiles/matt-porcelain-tiles` (new)
- **Title:** Matt Porcelain Tiles 600x1200 – Stone, Concrete & Decor Looks
- **H1:** Matt porcelain tiles
- **Primary keyword:** matt porcelain tiles
- **Secondary keywords:** matte finish floor tiles, anti-glare tiles, matt stone look tiles
- **Content:** the Matt and Matt Decore descriptions, faces and size, where a matt surface works, and 20 designs
- **Missing information:** slip-resistance ratings, if the catalogues state them. Don't claim "anti-slip" without a rating.

### 8. Glossy – `/tiles/glossy-porcelain-tiles` (new)
- **Title:** Glossy Porcelain Tiles – Marble & Onyx Looks, 600x1200 mm
- **H1:** Glossy porcelain tiles
- **Primary keyword:** glossy porcelain tiles
- **Secondary keywords:** marble look tiles, onyx tiles, high gloss tiles India
- **Content:** Inky Glossy and Glossy Series, links to the other glossy ranges (Polished, 3D, Large Format), and 20 designs

### 9. Decorative – `/tiles/decorative-tiles` (new)
- **Title:** Decorative Ceramic Tiles – Decor Panels & 3D Wall Tiles from India
- **H1:** Decorative ceramic tiles
- **Primary keyword:** decorative ceramic tiles
- **Secondary keywords:** 3D wall tiles, feature wall tiles, decor tiles
- **Content:** Matt Decore panels, the 3D Collection, planning a feature wall, and 20 designs

### 10. Bulk enquiry – `/bulk-enquiry` (new)
- **Title:** Bulk Porcelain Tiles Supplier – Wholesale & Project Orders
- **H1:** Bulk porcelain tiles for wholesale and project supply
- **Primary keyword:** bulk porcelain tiles supplier
- **Secondary keywords:** porcelain tiles wholesale supplier, container load tiles, project supply tiles
- **Intent:** transactional
- **Content:**
  - what to include in an enquiry;
  - samples and quote;
  - production and checks;
  - packing and documents;
  - the enquiry form, pre-filled for a bulk enquiry.
- **Missing information:**
  - minimum order quantity;
  - containers per design or mix rules;
  - payment terms;
  - lead time.

### 11. Insights – `/insights` (new, **noindex** until the first articles are published)
- **H1:** Practical guides for importers
- **Plan:** 12 articles, see `docs/insights-briefs.md`. Each article will get its own URL (`/insights/<slug>`) and Article structured data. Remove the noindex once 3 or more are live.

### Product and other pages
- **`/products/<slug>`:**
  - Title: "<Name> – <Collection> <Size> Porcelain Tile";
  - canonical; Open Graph room photo;
  - Product structured data (size, finish, thickness, collection; no price or rating) and BreadcrumbList;
  - designs outside the published selection stay noindex.
- **`/sanitaryware/<id>`:** canonical, Open Graph, Product structured data (model code as `mpn`) and BreadcrumbList.
- **`/pairings/<slug>`:** canonical and Open Graph.

---

## Pages that must not compete
- Homepage vs `/products`: the homepage targets **supplier**; `/products` targets the **made in Morbi** wording.
- `/tiles/600x1200-porcelain-tiles` vs `/tile-sizes`: the first is one format with all its designs; the second compares every format.
- `/tiles/matt-porcelain-tiles` vs `/tiles/decorative-tiles`: Matt Decore appears on both, but the intents differ (finish vs. feature wall). Plain matt designs appear only on the Matt page.
- `/export` vs `/bulk-enquiry`: the first explains the export service; the second is where a quote starts.
