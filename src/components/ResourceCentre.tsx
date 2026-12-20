import Link from "next/link";
import { BookOpen, Building2, Download, Mail, Ruler, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/data/site";
import type { Resource, ResourceKind } from "@/lib/downloads";

const ICONS: Record<ResourceKind, LucideIcon> = { catalogue: BookOpen, profile: Building2, specs: Ruler };

/** One document row: icon · title + description · action (Download only when the file really exists). */
function ResourceRow({ r, touch }: { r: Resource; touch: boolean }) {
  const Icon = ICONS[r.kind];
  // drawer: action drops under the text (col 2, row 2) so titles keep the full width on phones
  const action = touch ? "col-start-2 mt-2.5 min-h-11 justify-self-start px-4" : "min-h-9 px-3";
  return (
    <li
      className={`grid items-center gap-x-4 border-b border-line-dark py-3.5 last:border-b-0 ${
        touch ? "grid-cols-[auto_1fr]" : "grid-cols-[auto_1fr_auto]"
      }`}
    >
      <span className="grid size-10 place-items-center rounded-[3px] border border-gold/25 bg-mineral/25 text-gold" aria-hidden>
        <Icon className="size-[18px]" strokeWidth={1.5} />
      </span>
      <span className="min-w-0">
        <span className="t-nav block text-[0.9375rem] leading-snug text-on-dark">{r.title}</span>
        <span className="t-label block text-xs leading-snug font-medium text-on-dark-muted">{r.detail}</span>
      </span>
      {r.available && r.fileHref ? (
        <a
          href={r.fileHref}
          download
          aria-label={`Download ${r.title}, ${r.detail} (PDF)`}
          className={`t-label inline-flex items-center gap-1.5 rounded-[3px] border border-gold bg-gold text-xs text-ink transition-colors hover:border-gold-dark hover:bg-gold-dark ${action}`}
        >
          <Download className="size-3.5" aria-hidden /> Download
        </a>
      ) : (
        <Link
          href={r.requestHref}
          aria-label={`Request a copy of ${r.title}, ${r.detail}`}
          className={`t-label inline-flex items-center gap-1.5 rounded-[3px] border border-gold/50 text-xs whitespace-nowrap text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink ${action}`}
        >
          <Mail className="size-3.5" aria-hidden /> Request Copy
        </Link>
      )}
    </li>
  );
}

/**
 * KEDONIX document library. `variant="panel"` for the desktop dropdown, `"drawer"` for the mobile menu
 * (larger touch targets, no fixed width).
 */
export default function ResourceCentre({ resources, variant = "panel" }: { resources: Resource[]; variant?: "panel" | "drawer" }) {
  const touch = variant === "drawer";
  const available = resources.filter(r => r.available).length;
  return (
    <div className={touch ? "" : "p-5 pb-4"}>
      {!touch && (
        <div className="mb-2 border-b border-line-dark pb-4">
          <p className="t-overline text-[0.6875rem] tracking-[0.16em] text-gold uppercase">KEDONIX Documents</p>
          <p className="t-h4 mt-1 text-on-dark">Resource Centre</p>
          <p className="t-label mt-2 text-xs font-medium text-on-dark-muted">
            {resources.length} documents
            {available > 0 && ` · ${available} ready to download`}
            {available < resources.length && ` · ${resources.length - available} on request`}
          </p>
        </div>
      )}
      <ul>
        {resources.map(r => (
          <ResourceRow key={r.title + r.detail} r={r} touch={touch} />
        ))}
      </ul>
      <p className={`t-label flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-on-dark-muted ${touch ? "pt-3" : "mt-1 border-t border-line-dark pt-3.5"}`}>
        Copies are sent by our export desk ·
        <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Document request")}`} className="text-on-dark underline-offset-4 hover:text-gold hover:underline">
          {CONTACT.email}
        </a>
      </p>
    </div>
  );
}
