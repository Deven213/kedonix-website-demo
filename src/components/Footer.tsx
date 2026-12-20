import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import SocialIcon from "./SocialIcons";
import { CONTACT, COLOUR_FAMILIES, COPYRIGHT_YEAR, SOCIAL_LINKS, type ColourFamily } from "@/data/site";

const COLUMNS = [
  {
    title: "Tiles by colour",
    links: (["white", "beige", "teal", "bronze", "grey", "blue"] as ColourFamily[]).map(f => ({
      href: `/products?colour=${f}`,
      label: COLOUR_FAMILIES[f].label,
    })),
  },
  {
    title: "Company",
    links: [
      { href: "/#why", label: "Why Kedonix" },
      { href: "/export-network", label: "Export Network" },
      { href: "/export#process", label: "Export Process" },
      { href: "/insights", label: "Insights" },
    ],
  },
  {
    title: "Customer Corner",
    links: [
      { href: "/?type=Dealership#enquiry", label: "Dealership Enquiry" },
      { href: "/#downloads", label: "Downloads" },
      { href: "/?type=Samples#enquiry", label: "Request Samples" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

const heading = "mb-4 font-serif text-[1.0625rem] leading-tight font-medium text-on-dark";
const linkCls = "transition-colors duration-200 hover:text-brass";

/** thin vertical rule between groups — only in the single-row desktop layout */
const Divider = () => <span aria-hidden className="hidden w-px self-stretch bg-line-dark xl:block" />;

/**
 * Site footer. Desktop (xl): one row — brand, contact, the three link columns, social icons and Back to top —
 * separated by thin rules. Laptop/tablet: a controlled grid. Phone: stacked.
 */
export default function Footer() {
  return (
    <footer className="surface-dark bg-night text-[0.875rem] leading-relaxed !text-on-dark/75">
      <div className="wrap grid gap-x-8 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr_1fr] lg:py-16 xl:flex xl:items-start xl:justify-between xl:gap-x-3">
        {/* 1. Brand */}
        <div className="xl:w-[11rem] xl:shrink-0">
          <Logo light />
          <p className="mt-4 max-w-[30ch] xl:max-w-none">KEDONIX manufactures and exports porcelain tiles, ceramic tiles and sanitaryware from Morbi, Gujarat, India.</p>
        </div>
        <Divider />

        {/* 2. Contact */}
        <ul className="grid content-start gap-3 xl:max-w-[12rem]">
          <li>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className={`inline-flex items-center gap-2.5 whitespace-nowrap ${linkCls}`}>
              <Phone className="size-4 shrink-0 text-brass" /> {CONTACT.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
              <Mail className="size-4 shrink-0 text-brass" /> {CONTACT.email}
            </a>
          </li>
          <li className="flex items-start gap-2.5">
            <MapPin className="mt-[3px] size-4 shrink-0 text-brass" /> {CONTACT.address}
          </li>
        </ul>
        <Divider />

        {/* 3–5. Link columns */}
        {COLUMNS.map(col => (
          <WithDivider key={col.title}>
            <nav aria-label={col.title}>
              <h4 className={heading}>{col.title}</h4>
              <ul className="grid gap-2">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className={`whitespace-nowrap ${linkCls}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </WithDivider>
        ))}

        {/* 6. Social */}
        <div className="sm:col-span-2 lg:col-span-3">
          <h4 className={heading}>Follow us</h4>
          <ul className="flex flex-wrap gap-1.5 xl:flex-nowrap xl:gap-1" aria-label="KEDONIX on social media">
            {SOCIAL_LINKS.map(s => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`KEDONIX on ${s.name} (opens in a new tab)`}
                  title={s.name}
                  className="grid size-8 place-items-center border border-brass/35 xl:size-7 text-on-dark/85 transition duration-300 hover:-translate-y-0.5 hover:border-brass hover:bg-brass/10 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass motion-reduce:hover:translate-y-0"
                >
                  <SocialIcon id={s.id} className="size-4 xl:size-[15px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Divider />

        {/* 7. Back to top */}
        <a
          href="#"
          className="group inline-flex items-center gap-2 self-start justify-self-start whitespace-nowrap transition hover:text-on-dark lg:col-start-5 lg:justify-self-end xl:flex-col-reverse xl:gap-2.5"
        >
          Back to top
          <span className="grid size-8 place-items-center border border-white/15 transition group-hover:-translate-y-0.5 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
            <ArrowUp className="size-4" />
          </span>
        </a>
      </div>

      <div className="border-t border-line-dark">
        {/* bottom padding keeps the line clear of the floating WhatsApp button on phones */}
        <div className="wrap pt-5 pb-24 text-[0.8125rem] sm:pr-20 sm:pb-5">
          <p>© {COPYRIGHT_YEAR} Kedonix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function WithDivider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Divider />
    </>
  );
}
