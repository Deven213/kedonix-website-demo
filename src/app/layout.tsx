import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { getDownloads } from "@/lib/downloads";
import { getCuratedProducts } from "@/lib/featured";
import { VisibleProductsProvider } from "@/components/VisibleProducts";
import "./globals.css";

// Google Fonts, self-hosted by next/font. Lora = editorial headings, Plus Jakarta Sans = UI and body.
const lora = Lora({ variable: "--font-lora", subsets: ["latin"], weight: ["500"] });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kedonix.in"),
  title: {
    default: "KEDONIX | Porcelain & Ceramic Tiles Manufacturer and Exporter in India",
    template: "%s | KEDONIX",
  },
  description:
    "KEDONIX is a porcelain and ceramic tiles manufacturer and exporter in Morbi, Gujarat, India. Explore our tile collections and sanitaryware, and request samples or an export quote.",
  applicationName: "KEDONIX",
  // Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel to the HTML-tag code (or verify the domain by DNS instead)
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: { type: "website", siteName: "KEDONIX", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // the designs the website shows: the published admin selection, ≤ 10 per series (cached; publishing refreshes it)
  const visible = (await getCuratedProducts()).map(p => p.slug);
  // Header Downloads (mobile drawer): product catalogues only
  const resources = getDownloads().filter(r => r.kind === "catalogue");
  return (
    <html lang="en" className={`${lora.variable} ${jakarta.variable} antialiased`}>
      <body>
        <VisibleProductsProvider slugs={visible}>
        <Header resources={resources} />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        </VisibleProductsProvider>
      </body>
    </html>
  );
}
