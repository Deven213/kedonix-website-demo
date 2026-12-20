import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import LandingPage from "@/components/LandingPage";
import { CONTACT } from "@/data/site";
import { pageMeta, SITE_URL } from "@/lib/seo";

// Contact page: the official KEDONIX contact details (the same ones in the footer and structured data)
const DESCRIPTION =
  "Contact KEDONIX in Morbi, Gujarat, India for porcelain tiles and sanitaryware: call +91 63595 62121, email info@kedonix.in or send an enquiry for samples and export quotes.";

export const metadata: Metadata = pageMeta({
  title: "Contact KEDONIX – Tiles Manufacturer & Exporter, Morbi, India",
  description: DESCRIPTION,
  path: "/contact",
  absoluteTitle: true,
});

const tel = `tel:${CONTACT.phone.replace(/\s/g, "")}`;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact KEDONIX",
          url: `${SITE_URL}/contact`,
          description: DESCRIPTION,
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <LandingPage
        path="/contact"
        description={DESCRIPTION}
        crumb="Contact Us"
        eyebrow="KEDONIX · Morbi, Gujarat, India"
        title="Contact KEDONIX"
        intro={
          <p>
            Talk to the KEDONIX team about porcelain tiles, ceramic tiles and sanitaryware: product details, samples, bulk
            enquiries and export quotations.
          </p>
        }
        facts={[
          ["Phone", CONTACT.phone],
          ["Email", CONTACT.email],
          ["Address", CONTACT.address],
        ]}
        sections={[
          {
            title: "Call or message",
            body: (
              <p>
                Call <a href={tel} className="link">{CONTACT.phone}</a> or message us on{" "}
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a>.
              </p>
            ),
          },
          {
            title: "Email",
            body: (
              <p>
                Write to <a href={`mailto:${CONTACT.email}`} className="link">{CONTACT.email}</a>, or use the enquiry form below.
              </p>
            ),
          },
          {
            title: "Address",
            body: <p>{CONTACT.address}</p>,
          },
        ]}
        related={[
          { href: "/products", label: "Porcelain tiles", text: "The tile collections" },
          { href: "/sanitaryware", label: "Sanitaryware", text: "Closets, basins and urinals" },
          { href: "/export", label: "Export", text: "How export orders work" },
          { href: "/bulk-enquiry", label: "Bulk enquiry", text: "What to send for a quote" },
        ]}
      />
    </>
  );
}
