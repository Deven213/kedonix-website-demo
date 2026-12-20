import { existsSync } from "node:fs";
import { join } from "node:path";
import { CONTACT, DOWNLOADS } from "@/data/site";

export type ResourceKind = "catalogue" | "profile" | "specs";

export type Resource = {
  title: string;
  detail: string;
  kind: ResourceKind;
  available: boolean; // true only when the real file exists in /public
  fileHref?: string; // set only when available — never an invented URL
  requestHref: string; // structured request via the enquiry form, document pre-filled
  mailHref: string; // plain email fallback, document in the subject
};

// Server-only: checks which resources really exist so the UI never offers a missing file.
export function getDownloads(): Resource[] {
  return DOWNLOADS.map(d => {
    const available = existsSync(join(process.cwd(), "public", d.file));
    const name = `${d.title} – ${d.detail}`;
    return {
      title: d.title,
      detail: d.detail,
      kind: d.kind,
      available,
      fileHref: available ? d.file : undefined,
      requestHref: `/?type=${encodeURIComponent("Document Request")}&doc=${encodeURIComponent(name)}#enquiry`,
      mailHref: `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Request: ${name}`)}`,
    };
  });
}
