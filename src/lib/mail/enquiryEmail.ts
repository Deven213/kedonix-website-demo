import "server-only";
import type { Enquiry } from "@/lib/enquiry";
import { CONTACT, SOCIAL_LINKS } from "@/data/site";

// Email-safe HTML: tables and inline styles only (Outlook, Gmail and Apple Mail all render this the same).
// Brand colours from the Forest Mineral palette; the wordmark is text, as on the website.
const C = {
  forest: "#1e2e28",
  gold: "#c9a86b",
  goldDeep: "#7a5f2e",
  page: "#f7f6f2",
  card: "#ffffff",
  line: "#dde4e0",
  text: "#202421",
  muted: "#59625d",
  onDark: "#e8f1ed",
};
const SERIF = "Lora, Georgia, 'Times New Roman', serif";
const SANS = "'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

/** Escapes text for HTML element content and attribute values */
export const esc = (s: string) =>
  s.replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const multiline = (s: string) => esc(s).replace(/\n/g, "<br>");

const SOCIAL = SOCIAL_LINKS;

// Icons are PNGs in public/email/social (built by scripts/email-social-icons.mjs). Email clients fetch them
// from the live website, so this must be the public domain the site is deployed on.
const assetBase = () => (process.env.EMAIL_ASSET_URL || "https://www.kedonix.in").replace(/\/+$/, "");

/**
 * "Connect with KEDONIX": a row of icon links (they wrap on narrow screens), with text links beneath for
 * clients that block images until the reader allows them.
 */
function socialBlock() {
  const base = assetBase();
  const icons = SOCIAL.map(
    s =>
      `<a href="${esc(s.href)}" target="_blank" title="KEDONIX on ${esc(s.name)}" style="display:inline-block;margin:0 4px 10px;text-decoration:none;"><img src="${base}/email/social/${s.id}.png" width="34" height="34" alt="${esc(s.name)}" style="display:block;width:34px;height:34px;border:0;outline:none;border-radius:17px;"></a>`,
  ).join("");
  const names = SOCIAL.map(s => `<a href="${esc(s.href)}" target="_blank" style="color:${C.gold};text-decoration:none;">${esc(s.name)}</a>`).join(
    ` <span style="color:#5d7069;">·</span> `,
  );
  return `<tr><td align="center" style="background:${C.forest};padding:28px 16px 22px;">
      <div style="font-family:${SERIF};font-size:19px;line-height:1.3;color:${C.onDark};font-weight:500;">Connect with KEDONIX</div>
      <div style="margin:8px 0 18px;font-family:${SANS};font-size:13px;line-height:1.6;color:#a8b2ac;">Follow KEDONIX for our latest collections, designs and updates.</div>
      <div style="font-size:0;line-height:0;">${icons}</div>
      <div style="margin-top:6px;font-family:${SANS};font-size:12px;line-height:1.9;color:#a8b2ac;">${names}</div>
    </td></tr>`;
}

/** Submission time, written for the team in India with UTC alongside */
export function formatSubmitted(d: Date) {
  const ist = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  }).format(d);
  return `${ist} IST (${d.toISOString().replace("T", " ").slice(0, 16)} UTC)`;
}

function layout({
  preheader,
  heading,
  intro,
  body,
  social = false,
}: {
  preheader: string;
  heading: string;
  intro?: string;
  body: string;
  /** adds the "Connect with KEDONIX" footer */
  social?: boolean;
}) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(heading)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.card};border:1px solid ${C.line};border-radius:4px;">
    <tr><td style="background:${C.forest};padding:28px 32px;border-radius:4px 4px 0 0;">
      <div style="font-family:${SERIF};font-size:26px;letter-spacing:4px;color:${C.onDark};font-weight:500;">KEDONIX</div>
      <div style="font-family:${SANS};font-size:11px;letter-spacing:3.5px;color:${C.gold};font-weight:600;margin-top:4px;">EXPORT · IMPORT</div>
    </td></tr>
    <tr><td style="height:3px;background:${C.gold};line-height:3px;font-size:0;">&nbsp;</td></tr>
    <tr><td style="padding:32px 32px 8px;">
      <h1 style="margin:0;font-family:${SERIF};font-size:24px;line-height:1.25;font-weight:500;color:${C.text};">${esc(heading)}</h1>
      ${intro ? `<p style="margin:12px 0 0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.muted};">${intro}</p>` : ""}
    </td></tr>
    <tr><td style="padding:16px 32px 32px;">${body}</td></tr>
    ${social ? socialBlock() : ""}
    <tr><td style="padding:20px 32px;${social ? "" : `border-top:1px solid ${C.line};`}font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted};">
      KEDONIX · ${esc(CONTACT.address)}<br>
      ${esc(CONTACT.phone)} · <a href="mailto:${esc(CONTACT.email)}" style="color:${C.goldDeep};text-decoration:none;">${esc(CONTACT.email)}</a>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

/** A two-column detail table; empty optional values show as "Not provided" */
function details(rows: [string, string | undefined, "html"?][]) {
  const tr = rows
    .map(([label, value, raw], i) => {
      const v = value && value.trim() ? (raw ? value : multiline(value)) : `<span style="color:${C.muted};">Not provided</span>`;
      return `<tr>
  <td valign="top" style="padding:12px 16px 12px 0;width:38%;font-family:${SANS};font-size:12px;letter-spacing:0.6px;text-transform:uppercase;color:${C.muted};font-weight:600;${i ? `border-top:1px solid ${C.line};` : ""}">${esc(label)}</td>
  <td valign="top" style="padding:12px 0;font-family:${SANS};font-size:15px;line-height:1.55;color:${C.text};${i ? `border-top:1px solid ${C.line};` : ""}">${v}</td>
</tr>`;
    })
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${tr}</table>`;
}

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:${C.goldDeep};text-decoration:underline;">${esc(text)}</a>`;
const waNumber = (phone: string) => phone.replace(/[^\d]/g, "");

/** The notification to the KEDONIX team */
export function teamEmail(e: Enquiry, submitted: Date) {
  const when = formatSubmitted(submitted);
  const html = layout({
    preheader: `${e.name}${e.company ? `, ${e.company}` : ""} (${e.country}) — ${e.interest}`,
    heading: "New Enquiry Received",
    social: true,
    intro: `Submitted through the website enquiry form on ${esc(when)}. Reply to this email to answer ${esc(e.name)} directly.`,
    body:
      details([
        ["Customer name", e.name],
        ["Company", e.company],
        ["Email", link(`mailto:${e.email}`, e.email), "html"],
        ["Phone / WhatsApp", `${link(`tel:${e.phone.replace(/[^\d+]/g, "")}`, e.phone)} · ${link(`https://wa.me/${waNumber(e.phone)}`, "WhatsApp")}`, "html"],
        ["Country", e.country],
        ["Enquiry type", e.type],
        ["Interested in", e.interest],
        ["Submitted", when],
      ]) +
      `<div style="margin-top:24px;padding:18px 20px;background:${C.page};border-left:3px solid ${C.gold};">
  <div style="font-family:${SANS};font-size:12px;letter-spacing:0.6px;text-transform:uppercase;color:${C.muted};font-weight:600;">Customer message</div>
  <div style="margin-top:8px;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.text};">${e.message ? multiline(e.message) : `<span style="color:${C.muted};">No message</span>`}</div>
</div>`,
  });
  const text = [
    "NEW ENQUIRY RECEIVED – KEDONIX",
    "",
    `Customer name:    ${e.name}`,
    `Company:          ${e.company || "Not provided"}`,
    `Email:            ${e.email}`,
    `Phone / WhatsApp: ${e.phone}`,
    `Country:          ${e.country}`,
    `Enquiry type:     ${e.type}`,
    `Interested in:    ${e.interest}`,
    `Submitted:        ${when}`,
    "",
    "Message:",
    e.message || "No message",
    "",
    "Connect with KEDONIX",
    "Follow KEDONIX for our latest collections, designs and updates.",
    ...SOCIAL.map(s => `${s.name}: ${s.href}`),
  ].join("\n");
  return { subject: "New Website Enquiry – KEDONIX", html, text };
}

/** The acknowledgement to the customer */
export function customerEmail(e: Enquiry, submitted: Date) {
  const html = layout({
    preheader: "We have received your enquiry and will reply within 48 hours.",
    heading: "Thank you for your enquiry",
    intro: `Dear ${esc(e.name)}, we have received your enquiry and our export team will reply within 48 hours. A copy of what you sent is below.`,
    body:
      details([
        ["Enquiry type", e.type],
        ["Interested in", e.interest],
        ["Country", e.country],
        ["Message", e.message],
        ["Submitted", formatSubmitted(submitted)],
      ]) +
      `<p style="margin:24px 0 0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.text};">
  For anything urgent, call or WhatsApp us on ${link(`https://wa.me/${CONTACT.whatsapp}`, CONTACT.phone)}, or simply reply to this email.
</p>`,
  });
  const text = [
    `Dear ${e.name},`,
    "",
    "Thank you for your enquiry. We have received it and our export team will reply within 48 hours.",
    "",
    `Enquiry type:  ${e.type}`,
    `Interested in: ${e.interest}`,
    `Country:       ${e.country}`,
    `Message:       ${e.message || "Not provided"}`,
    "",
    `For anything urgent, call or WhatsApp us on ${CONTACT.phone}, or reply to this email.`,
    "",
    "KEDONIX",
    CONTACT.address,
  ].join("\n");
  return { subject: "We have received your enquiry – KEDONIX", html, text };
}
