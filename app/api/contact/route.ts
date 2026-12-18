import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ENQUIRY_TYPES, BUDGETS, TIMELINES } from "@/lib/contactFields";
import { ownerEmail, visitorEmail } from "@/lib/email/templates";

let _resend: Resend | null = null;
function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY ?? "";
const OWNER = "hi@jaspreetsingh.dev";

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

  const mail = ownerEmail({ type, name, email, company, budget, timeline, message });
  try {
    await getResend().emails.send({
      from: `Portfolio Contact <${OWNER}>`,
      to: OWNER,
      replyTo: email,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Failed to send. Please email me directly." }, { status: 500 });
  }

  // Auto-reply. Fixed content only (nothing the visitor typed except their first name),
  // so the form can't be used to send arbitrary content to third parties.
  try {
    const reply = visitorEmail(type, name);
    await getResend().emails.send({
      from: `Jaspreet Singh <${OWNER}>`,
      to: email,
      replyTo: OWNER,
      subject: reply.subject,
      text: reply.text,
      html: reply.html,
    });
  } catch (err) {
    // The enquiry was delivered; a failed auto-reply should not show an error to the visitor.
    console.error("Auto-reply failed:", err);
  }

  return NextResponse.json({ ok: true });
}
