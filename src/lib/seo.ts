import type { Metadata } from "next";
import { CONTACT, SOCIAL_LINKS, type Product } from "@/data/site";

// Search metadata and structured data shared by every page. Only facts that are already on the website go
// into structured data — no ratings, prices, certifications or figures that the site doesn't state.

export const SITE_URL = "https://www.kedonix.in";
export const SITE_NAME = "KEDONIX";
const DEFAULT_IMAGE = "/catalogue/adari-glossy/room.webp";

export const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

/** Title, description, canonical URL and Open Graph / Twitter tags for one page */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  noindex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  /** use the title as-is, without the " | Kedonix" suffix */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  // an organisation with a real, published address in Morbi (the plant and office), so also a LocalBusiness
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Kedonix",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
  image: `${SITE_URL}/logo.png`,
  description:
    "KEDONIX is a manufacturer and exporter of porcelain tiles, ceramic tiles and sanitaryware, based in Morbi, Gujarat, India.",
  disambiguatingDescription: "Porcelain and ceramic tiles manufacturer and exporter in Morbi, Gujarat, India, at kedonix.in.",
  brand: { "@type": "Brand", name: SITE_NAME },
  knowsAbout: ["Porcelain tiles", "Ceramic tiles", "Sanitaryware", "Tile manufacturing", "Tile export"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "KEDONIX products",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Porcelain Tiles", url: `${SITE_URL}/products` },
      { "@type": "OfferCatalog", name: "Ceramic Tiles", url: `${SITE_URL}/tiles/decorative-tiles` },
      { "@type": "OfferCatalog", name: "Sanitaryware", url: `${SITE_URL}/sanitaryware` },
    ],
  },
  email: CONTACT.email,
  telephone: CONTACT.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Timbadi Patiya",
    addressLocality: "Morbi",
    addressRegion: "Gujarat",
    postalCode: "363641",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.phone.replace(/\s/g, ""),
      availableLanguage: ["English"],
    },
  ],
  sameAs: SOCIAL_LINKS.map(s => s.href),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["Kedonix", "kedonix.in"],
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
});

/** Brand and manufacturer of every product on the site: KEDONIX (the Organization on the home page) */
export const madeBy = {
  brand: { "@type": "Brand", name: SITE_NAME },
  manufacturer: { "@id": `${SITE_URL}/#organization` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
});

/** A collection-style page and the products it lists (tile designs, or any items with their own page) */
export const collectionPageLd = ({
  name,
  description,
  path,
  products = [],
  items = products.map(p => ({ name: p.name, path: `/products/${p.slug}` })),
}: {
  name: string;
  description: string;
  path: string;
  products?: Product[];
  items?: { name: string; path: string }[];
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name,
  description,
  url: absolute(path),
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(it.path), name: it.name })),
  },
});

/** A tile design: only the attributes the catalogue records (no price, offer or rating) */
export const productLd = (p: Product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${p.name} – ${p.collection}`,
  description: p.description,
  image: [absolute(p.images.room), absolute(p.images.face)],
  url: absolute(`/products/${p.slug}`),
  category: p.material === "Ceramic" ? "Ceramic tiles" : "Porcelain tiles",
  ...madeBy,
  additionalProperty: [
    { "@type": "PropertyValue", name: "Size", value: p.size },
    { "@type": "PropertyValue", name: "Finish", value: p.finish },
    ...(p.thickness ? [{ "@type": "PropertyValue", name: "Thickness", value: p.thickness }] : []),
    { "@type": "PropertyValue", name: "Collection", value: p.collection },
  ],
});
