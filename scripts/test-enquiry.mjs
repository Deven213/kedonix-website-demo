// End-to-end tests for the enquiry form API (/api/enquiry) against the production build, with a local SMTP sink.
// Nothing is delivered anywhere: the sink only records messages in memory. Run after `next build`:
//   node scripts/test-enquiry.mjs
// Three server configurations are exercised: email not configured, a working SMTP server, a rejecting SMTP server.
import { spawn } from "node:child_process";
import net from "node:net";

const PORT = 3210, SMTP_PORT = 2526;
const BASE = `http://127.0.0.1:${PORT}`;
let failures = 0, passes = 0;
const check = (name, ok, detail = "") => {
  if (ok) passes++;
  else failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || !detail ? "" : `  — ${detail}`}`);
};

// ── minimal SMTP sink ───────────────────────────────────────────────────────────────────────────────────────────────
const inbox = [];
let rejectAll = false;
const sink = net.createServer(sock => {
  let buf = "", inData = false, data = "", rcpt = [];
  const send = l => sock.write(l + "\r\n");
  send("220 test sink");
  sock.on("data", chunk => {
    buf += chunk.toString("utf8");
    let i;
    while ((i = buf.indexOf("\r\n")) >= 0) {
      const line = buf.slice(0, i);
      buf = buf.slice(i + 2);
      if (inData) {
        if (line === ".") {
          inData = false;
          if (rejectAll) send("554 5.7.1 test sink: message rejected");
          else { inbox.push({ rcpt, data }); send("250 2.0.0 queued"); }
          data = ""; rcpt = [];
        } else data += (line.startsWith("..") ? line.slice(1) : line) + "\n";
        continue;
      }
      const cmd = line.slice(0, 4).toUpperCase();
      if (cmd === "EHLO") sock.write("250-localhost\r\n250-8BITMIME\r\n250-SMTPUTF8\r\n250 SIZE 10485760\r\n");
      else if (cmd === "HELO") send("250 localhost");
      else if (cmd === "MAIL") send("250 OK");
      else if (cmd === "RCPT") { rcpt.push(line.slice(8).replace(/[<>]/g, "")); send("250 OK"); }
      else if (cmd === "DATA") { inData = true; send("354 go ahead"); }
      else if (cmd === "RSET") { rcpt = []; data = ""; send("250 OK"); }
      else if (cmd === "QUIT") { send("221 bye"); sock.end(); }
      else send("250 OK");
    }
  });
  sock.on("error", () => {});
});
await new Promise(r => sink.listen(SMTP_PORT, "127.0.0.1", r));

// ── server control ──────────────────────────────────────────────────────────────────────────────────────────────────
async function startServer(env) {
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    env: { ...process.env, SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "", ...env },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const logs = [];
  child.stdout.on("data", d => logs.push(String(d)));
  child.stderr.on("data", d => logs.push(String(d)));
  for (let i = 0; i < 60; i++) {
    try { await fetch(`${BASE}/api/enquiry`); return { child, logs }; } catch { await new Promise(r => setTimeout(r, 500)); }
  }
  child.kill();
  throw new Error("server did not start:\n" + logs.join(""));
}
const stop = ({ child }) => new Promise(r => { child.once("exit", r); child.kill(); });

let ipCounter = 0;
const valid = (over = {}) => ({
  name: "Test Buyer", company: "Test Imports", email: "buyer@example.test", phone: "+44 20 7946 0958",
  country: "United Kingdom", type: "Price Quote", interest: "Ceramic Tiles", message: "600x1200, 2 containers, Felixstowe",
  website: "", elapsedMs: 9000, ...over,
});
async function post(body, { ip = `10.0.0.${++ipCounter}`, origin = BASE } = {}) {
  const res = await fetch(`${BASE}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, "X-Forwarded-For": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}

// ── 1. email NOT configured (the production state found on 3 Dec 2026) ─────────────────────────────────────────────
let s = await startServer({});
{
  const h = await (await fetch(`${BASE}/api/enquiry`)).json();
  check("health check reports configured=false when SMTP is missing", h.configured === false, JSON.stringify(h));
  const r = await post(valid());
  check("valid enquiry without SMTP → 503 not_configured (form shows an error, never success)", r.status === 503 && r.body?.error === "not_configured", JSON.stringify(r));
  const logged = s.logs.join("");
  check("server log names the missing variables", /missing:.*SMTP_HOST/s.test(logged) && /SMTP_PASS/.test(logged), logged.slice(-300));
  check("server log contains no customer data", !logged.includes("buyer@example.test") && !logged.includes("Test Buyer"));

  // validation (same Zod schema as the form)
  const bad = await post(valid({ name: "", email: "not-an-email", phone: "abc", country: "", interest: "Bricks" }));
  check("invalid fields → 400 with a message per field", bad.status === 400 && ["name", "email", "phone", "country", "interest"].every(k => bad.body?.errors?.[k]), JSON.stringify(bad.body));
  const fast = await post(valid({ elapsedMs: 200 }));
  check("instant (scripted) submission → 400 too_fast", fast.status === 400 && fast.body?.error === "too_fast");
  const junk = await post("{not json");
  check("malformed body → 400", junk.status === 400);
  const cross = await post(valid(), { origin: "https://evil.example" });
  check("cross-site POST → 403", cross.status === 403);
  const get = await fetch(`${BASE}/api/enquiry`, { method: "PUT" });
  check("other methods → 405", get.status === 405);
  const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await post(valid({ elapsedMs: 100 }), { ip: "10.9.9.9" })).status);
  check("6th request from one IP within 10 min → 429", statuses[5] === 429, statuses.join(","));
}
await stop(s);

// ── 2. working SMTP server ──────────────────────────────────────────────────────────────────────────────────────────
s = await startServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(SMTP_PORT), SMTP_SECURE: "false", ENQUIRY_TO: "team@kedonix.test", ENQUIRY_FROM: '"KEDONIX Website" <website@kedonix.test>', ENQUIRY_SEND_ACK: "true" });
{
  const h = await (await fetch(`${BASE}/api/enquiry`)).json();
  check("health check reports configured=true", h.configured === true);
  inbox.length = 0;
  const r = await post(valid());
  check("valid enquiry → 200 ok", r.status === 200 && r.body?.ok === true, JSON.stringify(r));
  const team = inbox.find(m => m.rcpt.includes("team@kedonix.test"));
  const ack = inbox.find(m => m.rcpt.includes("buyer@example.test"));
  check("admin notification sent to ENQUIRY_TO", !!team);
  check("admin email subject is 'New Website Enquiry – KEDONIX'", !!team && /Subject: .*New Website Enquiry/i.test(team.data.replace(/=\?UTF-8\?Q\?|_|=E2=80=93|\?=/g, " ")), team?.data.match(/^Subject:.*$/m)?.[0]);
  check("admin email has every field and Reply-To the customer", !!team && ["Test Buyer", "Test Imports", "buyer@example.test", "7946 0958", "United Kingdom", "Price Quote", "Ceramic Tiles", "Felixstowe"].every(v => team.data.includes(v)) && /Reply-To: .*buyer@example\.test/i.test(team.data));
  check("customer acknowledgement sent to the customer's address", !!ack);
  check("exactly two emails, nothing else", inbox.length === 2, `${inbox.length} messages`);

  inbox.length = 0;
  const hp = await post(valid({ website: "http://spam.example" }));
  check("honeypot filled → looks like success to the bot, but nothing is sent", hp.status === 200 && inbox.length === 0);
}
await stop(s);

// ── 3. SMTP server rejects the message ──────────────────────────────────────────────────────────────────────────────
s = await startServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(SMTP_PORT), SMTP_SECURE: "false", ENQUIRY_TO: "team@kedonix.test" });
{
  rejectAll = true;
  inbox.length = 0;
  const r = await post(valid());
  check("rejected by the mail server → 502 send_failed (no false success)", r.status === 502 && r.body?.error === "send_failed", JSON.stringify(r));
  const logged = s.logs.join("");
  check("rejection is logged with the SMTP response code", /responseCode: 554/.test(logged), logged.slice(-300));
  rejectAll = false;
}
await stop(s);
sink.close();

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
