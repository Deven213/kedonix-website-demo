import { enquirySchema, HONEYPOT_FIELD, type Enquiry } from "@/lib/enquiry";
import { customerEmail, teamEmail } from "@/lib/mail/enquiryEmail";
import { mailer, mailSettings, missingMailSettings, MailNotConfiguredError } from "@/lib/mail/transport";

// Website enquiries → an email to info@kedonix.in (ENQUIRY_TO), then an acknowledgement to the customer.
// The form only shows its success message when this route answers 200, i.e. after the SMTP server has
// accepted the team email.

const MAX_BODY = 20_000; // bytes; a full enquiry with a 2,000-character message is well under this
const MIN_FILL_MS = 1500; // faster than any person can fill five required fields
const RATE = { windowMs: 10 * 60_000, max: 5 }; // per IP

const recent = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter(t => now - t < RATE.windowMs);
  if (hits.length >= RATE.max) {
    recent.set(ip, hits);
    return true;
  }
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) for (const [k, v] of recent) if (!v.some(t => now - t < RATE.windowMs)) recent.delete(k);
  return false;
}

/** Strips control characters (keeping line breaks where allowed) and normalises Unicode and whitespace */
function clean(value: unknown, multiline = false) {
  if (typeof value !== "string") return value;
  let s = value.normalize("NFC").replace(/\r\n?/g, "\n");
  s = multiline
    ? s.replace(/[^\S\n]+/g, " ").replace(/[\u0000-\u0009\u000B-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "").replace(/\n{3,}/g, "\n\n")
    : s.replace(/[\u0000-\u001F\u007F​-‏‪-‮⁦-⁩]/g, " ").replace(/\s+/g, " ");
  return s.trim();
}

const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

/** Safe summary of an SMTP error for the logs: codes and the server's reply, never credentials or form contents */
function smtpError(err: unknown) {
  if (!(err instanceof Error)) return { message: String(err) };
  const e = err as Error & { code?: string; command?: string; responseCode?: number; response?: string };
  return { code: e.code, command: e.command, responseCode: e.responseCode, response: e.response?.slice(0, 300), message: e.message.slice(0, 300) };
}

/**
 * Health check: whether email delivery is configured on this deployment. Sends nothing and reveals no values —
 * lets the owner confirm the hosting settings after changing them (GET https://www.kedonix.in/api/enquiry).
 */
export async function GET() {
  return Response.json({ configured: missingMailSettings().length === 0 }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // same-site requests only (browsers always send Origin on a POST fetch)
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return json(403, { ok: false, error: "forbidden" });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) return json(429, { ok: false, error: "rate_limited" });

  const raw = await request.text().catch(() => "");
  if (!raw || raw.length > MAX_BODY) return json(400, { ok: false, error: "invalid" });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "invalid" });
  }
  if (!body || typeof body !== "object") return json(400, { ok: false, error: "invalid" });

  // spam traps: the hidden field must stay empty, and the form can't be submitted instantly.
  // Bots get a normal-looking answer so they don't adapt; nothing is sent.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim() !== "") {
    console.warn("[enquiry] honeypot filled, dropped");
    return json(200, { ok: true });
  }
  const elapsed = Number(body.elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return json(400, { ok: false, error: "too_fast" });

  const parsed = enquirySchema.safeParse({
    name: clean(body.name),
    company: clean(body.company),
    email: clean(body.email),
    phone: clean(body.phone),
    country: clean(body.country),
    type: clean(body.type),
    interest: clean(body.interest),
    message: clean(body.message, true),
  });
  if (!parsed.success) {
    return json(400, { ok: false, error: "invalid", errors: parsed.error.flatten().fieldErrors });
  }
  const enquiry: Enquiry = parsed.data;
  const submitted = new Date();

  let settings: ReturnType<typeof mailSettings>;
  let transport: ReturnType<typeof mailer>;
  try {
    transport = mailer();
    settings = mailSettings();
  } catch (err) {
    // names of the missing variables only — no values
    console.error("[enquiry] email delivery is not configured; enquiry NOT delivered", err instanceof MailNotConfiguredError ? { missing: err.missing } : smtpError(err));
    return json(503, { ok: false, error: "not_configured" });
  }

  // 1. the team notification — this decides success
  try {
    const mail = teamEmail(enquiry, submitted);
    const info = await transport.sendMail({
      from: settings.from,
      to: settings.to,
      replyTo: { name: enquiry.name, address: enquiry.email },
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
    if (!info.accepted?.length) throw new Error(`no recipient accepted (rejected: ${info.rejected?.join(", ")})`);
    console.info("[enquiry] delivered to team", { messageId: info.messageId, country: enquiry.country, interest: enquiry.interest });
  } catch (err) {
    console.error("[enquiry] team email failed; enquiry NOT delivered", smtpError(err));
    return json(502, { ok: false, error: "send_failed" });
  }

  // 2. the customer acknowledgement — best effort; the enquiry already reached the team
  if (settings.sendAck) {
    try {
      const mail = customerEmail(enquiry, submitted);
      const info = await transport.sendMail({
        from: settings.from,
        to: { name: enquiry.name, address: enquiry.email },
        replyTo: settings.to[0],
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      });
      if (!info.accepted?.length) throw new Error("acknowledgement not accepted by the mail server");
      console.info("[enquiry] acknowledgement sent", { messageId: info.messageId });
    } catch (err) {
      console.warn("[enquiry] acknowledgement email failed (team email was delivered)", smtpError(err));
    }
  }

  return json(200, { ok: true });
}
