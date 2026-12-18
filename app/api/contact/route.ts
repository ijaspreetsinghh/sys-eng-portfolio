import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ENQUIRY_TYPES, BUDGETS, TIMELINES } from "@/lib/contactFields";

let _resend: Resend | null = null;
function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY ?? "";
const OWNER = "hi@jaspreetsingh.dev";
const CAL_URL = "https://cal.com/jsx8ra1/discovery";

const TYPE_VALUES = ENQUIRY_TYPES.map((t) => t.value);

async function verifyCaptcha(token: string): Promise<boolean> {
  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: RECAPTCHA_SECRET, response: token }),
  });
  const data = await res.json();
  // v3 returns a score 0.0–1.0; >= 0.5 is considered human
  return data.success === true && (data.score ?? 0) >= 0.5;
}

/** Escape user input before it goes into the HTML email. */
function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = <T extends readonly string[]>(v: string, list: T): T[number] => (list.includes(v) ? v : list[0]) as T[number];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Single-line fields: strip newlines so they can't inject email headers or break the subject.
  const name = str(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = str(body.email, 200).replace(/[\r\n]+/g, "");
  const company = str(body.company, 120).replace(/[\r\n]+/g, " ");
  const message = str(body.message, 5000);
  const type = oneOf(str(body.type, 20), TYPE_VALUES);
  const budget = oneOf(str(body.budget, 30), BUDGETS);
  const timeline = oneOf(str(body.timeline, 30), TIMELINES);
  const captchaToken = str(body.captchaToken, 4000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!captchaToken) {
    return NextResponse.json({ error: "Captcha token missing." }, { status: 400 });
  }
  if (!(await verifyCaptcha(captchaToken))) {
    return NextResponse.json({ error: "reCAPTCHA verification failed. Please try again." }, { status: 400 });
  }

  const typeLabel = type === "role" ? "Job / role" : type === "project" ? "Project" : "Other";
  const details: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company || "—"],
    ["Enquiry", typeLabel],
    ["Budget", budget || "—"],
    ["Timeline", timeline || "—"],
  ];

  try {
    await getResend().emails.send({
      from: `Portfolio Contact <${OWNER}>`,
      to: OWNER,
      replyTo: email,
      subject: `[${typeLabel}] ${name}${company ? ` · ${company}` : ""}`,
      text: `${details.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`,
      html:
        `<table cellpadding="4">${details.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v)}</td></tr>`).join("")}</table>` +
        `<hr/><p>${esc(message).replace(/\n/g, "<br/>")}</p>`,
    });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Failed to send. Please email me directly." }, { status: 500 });
  }

  // Auto-reply. Fixed content only (nothing the visitor typed except their first name),
  // so the form can't be used to send arbitrary content to third parties.
  try {
    const first = esc(name.split(" ")[0].slice(0, 40));
    await getResend().emails.send({
      from: `Jaspreet Singh <${OWNER}>`,
      to: email,
      replyTo: OWNER,
      subject: "Thanks — I've got your message",
      text:
        `Hi ${name.split(" ")[0]},\n\nThanks for getting in touch. I read every message myself and usually reply within 24 hours.\n\n` +
        `If it's easier to talk, you can book a free 30-minute call here: ${CAL_URL}\n\n— Jaspreet Singh\nAI Engineer · jaspreetsingh.dev`,
      html:
        `<p>Hi ${first},</p><p>Thanks for getting in touch. I read every message myself and usually reply within 24 hours.</p>` +
        `<p>If it's easier to talk, you can <a href="${CAL_URL}">book a free 30-minute call</a>.</p>` +
        `<p>— Jaspreet Singh<br/>AI Engineer · <a href="https://jaspreetsingh.dev">jaspreetsingh.dev</a></p>`,
    });
  } catch (err) {
    // The enquiry was delivered; a failed auto-reply should not show an error to the visitor.
    console.error("Auto-reply failed:", err);
  }

  return NextResponse.json({ ok: true });
}
