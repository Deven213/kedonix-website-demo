import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/data/site";
import EnquiryForm from "./EnquiryForm";

const CONTACTS = [
  { icon: Phone, label: "Call", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with the export desk", href: `https://wa.me/${CONTACT.whatsapp}` },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: "Office", value: CONTACT.address },
];


export default function EnquirySection(props: { defaultInterest?: string; defaultMessage?: string }) {
  return (
    <section id="enquiry" className="surface-dark">
      <div className="wrap section grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow !text-brass">Enquire now</p>
          <h2 className="h2 text-on-dark">Get a quote in 48 hours</h2>
          <p className="lead !text-on-dark-muted">
            Tell us what you need and where it ships. Our export team replies with pricing, MOQ and lead time.
          </p>

          <ul className="mt-10 grid border-t border-line-dark sm:grid-cols-2">
            {CONTACTS.map(({ icon: Icon, label, value, href }, i) => {
              const inner = (
                <>
                  <Icon className="mt-0.5 size-[18px] shrink-0 self-start text-brass" />
                  <span className="min-w-0">
                    <span className="t-overline block text-xs tracking-[0.16em] text-on-dark-muted uppercase">{label}</span>
                    <span className="block text-[0.9375rem] leading-snug text-on-dark [overflow-wrap:anywhere]">{value}</span>
                  </span>
                </>
              );
              const cls = `flex items-center gap-4 border-b border-line-dark py-4 ${i % 2 ? "sm:border-l sm:pl-5" : "sm:pr-5"}`;
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={`${cls} transition-colors hover:bg-white/5`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

        </div>

        {/* scroll target for the header's "Get a Quote" */}
        <div id="enquiry-form" className="self-start">
          <Suspense>
            <EnquiryForm {...props} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
