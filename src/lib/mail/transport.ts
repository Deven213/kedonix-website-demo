import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * SMTP delivery through Nodemailer. Every credential comes from server-side environment variables
 * (see .env.example) — nothing here is bundled into the browser.
 */
export class MailNotConfiguredError extends Error {
  /** names of the missing environment variables (never their values) */
  readonly missing: string[];
  constructor(missing: string[]) {
    super(`SMTP is not configured: missing ${missing.join(", ")}`);
    this.missing = missing;
  }
}

/** Which required SMTP variables are missing — names only, safe to log */
export function missingMailSettings(): string[] {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  const local = SMTP_HOST === "127.0.0.1" || SMTP_HOST === "localhost";
  const missing: string[] = [];
  if (!SMTP_HOST) missing.push("SMTP_HOST");
  if (!local && !SMTP_USER) missing.push("SMTP_USER");
  if (!local && !SMTP_PASS) missing.push("SMTP_PASS");
  return missing;
}

let cached: Transporter | undefined;

export function mailer(): Transporter {
  if (cached) return cached;
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  // a local test relay may run without a login; any real provider needs SMTP_USER / SMTP_PASS
  const local = SMTP_HOST === "127.0.0.1" || SMTP_HOST === "localhost";
  const missing = missingMailSettings();
  if (missing.length) throw new MailNotConfiguredError(missing);
  const port = Number(SMTP_PORT) || 587;
  cached = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465, // 465 = TLS from the start; 587 upgrades via STARTTLS
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    requireTLS: !local && port !== 465,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return cached;
}

export const mailSettings = () => {
  const user = process.env.SMTP_USER;
  return {
    // comma-separated list allowed; info@kedonix.in unless overridden
    to: (process.env.ENQUIRY_TO || "info@kedonix.in").split(",").map(s => s.trim()).filter(Boolean),
    from: process.env.ENQUIRY_FROM || (user ? `"KEDONIX Website" <${user}>` : '"KEDONIX Website" <info@kedonix.in>'),
    sendAck: process.env.ENQUIRY_SEND_ACK !== "false",
  };
};
