"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { CONTACT, ENQUIRY_TYPES, INTERESTS } from "@/data/site";
import { HONEYPOT_FIELD } from "@/lib/enquiryFields";

/** `contact`: also offer the email and WhatsApp links (when the enquiry could not be delivered) */
type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string; contact?: boolean };

export default function EnquiryForm({ defaultInterest, defaultMessage }: { defaultInterest?: string; defaultMessage?: string }) {
  const params = useSearchParams();
  const typeParam = params.get("type");
  const defaultType = ENQUIRY_TYPES.find(t => t === typeParam) ?? ENQUIRY_TYPES[0];
  // Document requests from the Resource Centre arrive as ?type=Document Request&doc=<name>
  const docParam = params.get("doc");
  const message = docParam
    ? `Document request: ${docParam}\nCompany / role: \nCountry & destination port: `
    : defaultMessage;
  // remount the form fields when the pre-fill changes (e.g. requesting another document on the same page)
  const formKey = `${defaultType}|${docParam ?? ""}`;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // guards against a double click sending twice while the request is in flight
  const inFlight = useRef(false);
  // when the visitor started on this form — the server rejects instant (scripted) submissions
  const startedAt = useRef(0);
  const sent = status.kind === "ok";
  useEffect(() => {
    startedAt.current = Date.now();
  }, [formKey, sent]);

  // Next.js doesn't scroll to #enquiry when only the query changes on the same page (e.g. "Request Copy"
  // or "Become a Partner" from the header), so bring the form into view whenever its pre-fill changes.
  useEffect(() => {
    if (window.location.hash !== "#enquiry" || (!typeParam && !docParam)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = document.getElementById("enquiry");
    const inView = () => {
      const top = section?.getBoundingClientRect().top ?? 0;
      return top > -120 && top < 240;
    };
    // The router may run its own post-navigation scroll after this effect, so check a few times and
    // re-scroll until the form is actually on screen.
    const timers = [60, 350, 800].map((ms, i) =>
      window.setTimeout(() => {
        if (i > 0 && inView()) return;
        section?.scrollIntoView({ behavior: reduce || i > 0 ? "instant" : "smooth" });
        if (docParam && i === 0) document.getElementById("enq-name")?.focus({ preventScroll: true });
      }, ms),
    );
    return () => timers.forEach(t => window.clearTimeout(t));
  }, [formKey, typeParam, docParam]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    // the shared Zod schema loads on first submit rather than with the page
    inFlight.current = true;
    const { enquirySchema } = await import("@/lib/enquiry").finally(() => (inFlight.current = false));
    const parsed = enquirySchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
      setErrors(fieldErrors);
      setStatus({ kind: "error", text: "Please fix the highlighted fields." });
      form.querySelector<HTMLElement>(`[name="${Object.keys(fieldErrors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    inFlight.current = true;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          [HONEYPOT_FIELD]: String(data.get(HONEYPOT_FIELD) ?? ""),
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      // success only once the server confirms the email was accepted for delivery
      const result = (await res.json().catch(() => null)) as { ok?: boolean; errors?: Record<string, string[]> } | null;
      if (res.status === 400 && result?.errors && Object.keys(result.errors).length) {
        const fieldErrors = Object.fromEntries(Object.entries(result.errors).map(([k, v]) => [k, v[0]]));
        setErrors(fieldErrors);
        setStatus({ kind: "error", text: "Please fix the highlighted fields." });
        form.querySelector<HTMLElement>(`[name="${Object.keys(fieldErrors)[0]}"]`)?.focus();
        return;
      }
      if (res.status === 429) {
        setStatus({ kind: "error", text: "You've sent several enquiries in the last few minutes. Please wait a little, or reach us directly:", contact: true });
        return;
      }
      if (!res.ok || !result?.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "ok", text: "Thanks — your enquiry is with our export team. Expect a reply within 48 hours." });
    } catch {
      // nothing was delivered: keep the visitor's text in the form, and give them a direct way to reach us
      setStatus({ kind: "error", text: "Your message didn't go through. Please try again, or reach us directly:", contact: true });
    } finally {
      inFlight.current = false;
    }
  }

  const fieldProps = (name: string) => ({
    name,
    id: `enq-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enq-${name}-err` : undefined,
    className: `field ${errors[name] ? "!border-error focus:!ring-error/15" : ""}`,
  });
  const err = (name: string) =>
    errors[name] && (
      <span id={`enq-${name}-err`} className="flex items-center gap-1 text-xs font-medium text-error">
        <AlertCircle className="size-3.5" /> {errors[name]}
      </span>
    );
  const label = "t-label grid gap-1.5 text-ink";
  const req = <span className="text-error" aria-hidden>*</span>;

  if (status.kind === "ok") {
    return (
      <div role="status" className="grid place-items-center gap-4 self-start rounded-[4px] bg-surface p-10 text-center text-ink">
        <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-success">
          <CheckCircle2 className="size-8" strokeWidth={1.5} />
        </span>
        <h3 className="t-sub text-ink">Enquiry received</h3>
        <p className="max-w-[36ch] text-muted">{status.text}</p>
        <button type="button" className="btn btn-outline mt-2" onClick={() => setStatus({ kind: "idle" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      key={formKey}
      onSubmit={onSubmit}
      // start fetching the validation code as soon as the visitor begins filling the form
      onFocusCapture={() => void import("@/lib/enquiry")}
      noValidate
      className="grid gap-4 self-start rounded-[4px] bg-surface p-6 text-ink sm:p-8"
    >
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <h3 className="t-sub text-ink">Request a quote</h3>
        <span className="chip">
          <Clock className="size-3.5" /> Reply within 48h
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}><span>Name {req}</span><input {...fieldProps("name")} autoComplete="name" />{err("name")}</label>
        <label className={label}>Company<input {...fieldProps("company")} autoComplete="organization" /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}><span>Email {req}</span><input {...fieldProps("email")} type="email" autoComplete="email" />{err("email")}</label>
        <label className={label}><span>Phone / WhatsApp {req}</span><input {...fieldProps("phone")} type="tel" autoComplete="tel" />{err("phone")}</label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}><span>Country {req}</span><input {...fieldProps("country")} autoComplete="country-name" />{err("country")}</label>
        <label className={label}>Enquiry type
          <select {...fieldProps("type")} defaultValue={defaultType}>
            {ENQUIRY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className={label}><span>Interested in {req}</span>
        <select {...fieldProps("interest")} defaultValue={defaultInterest ?? ""}>
          <option value="">Select a product…</option>
          {INTERESTS.map(i => <option key={i}>{i}</option>)}
        </select>
        {err("interest")}
      </label>
      <label className={label}>Message
        <textarea
          {...fieldProps("message")}
          rows={4}
          defaultValue={message}
          placeholder="Size, quantity (sq.m / containers), destination port"
        />
      </label>
      {/* spam trap: invisible to people (and skipped by keyboard and screen readers); bots tend to fill it */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-label text-xs text-muted"><span className="text-error">*</span> Required fields</p>
        <button className="btn w-full sm:w-auto" disabled={status.kind === "sending"} aria-busy={status.kind === "sending" || undefined}>
          {status.kind === "sending" ? (
            <><Loader2 className="animate-spin" /> Sending…</>
          ) : (
            <>Send enquiry <ArrowRight /></>
          )}
        </button>
      </div>
      {status.kind === "error" && status.text && (
        <p role="alert" className="flex items-start gap-2 rounded-[3px] bg-error-soft px-4 py-3 text-sm font-medium text-error">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>
            {status.text}
            {status.contact && (
              <>
                {" "}
                <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-2">{CONTACT.email}</a>
                {" · "}
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">WhatsApp {CONTACT.phone}</a>
              </>
            )}
          </span>
        </p>
      )}
    </form>
  );
}
