import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstile, clientIp } from "@/lib/captcha";
import { HUMAN_COOKIE, HUMAN_TTL_S, issueToken, verifyToken, cookieOptions } from "@/lib/session";
import { WHATSAPP_NUMBER, CONTACT_EMAIL } from "@/lib/contact/details";

// Returns a contact detail only to visitors who passed Turnstile (now, or in the last 30 minutes via cookie).
const RATE_LIMIT = 30;
const WINDOW_MS = 10 * 60_000;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a few minutes." }, { status: 429 });
  }

  let body: { channel?: unknown; captchaToken?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const channel = body.channel === "whatsapp" || body.channel === "email" ? body.channel : null;
  if (!channel) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  let newCookie: string | null = null;
  if (!verifyToken(req.cookies.get(HUMAN_COOKIE)?.value, "human")) {
    const token = typeof body.captchaToken === "string" ? body.captchaToken.slice(0, 4000) : "";
    if (!token || !(await verifyTurnstile(token, ip))) {
      return NextResponse.json({ error: "Please complete the security check.", code: "captcha" }, { status: 403 });
    }
    newCookie = issueToken("human", HUMAN_TTL_S);
  }

  const res = NextResponse.json({ value: channel === "whatsapp" ? WHATSAPP_NUMBER : CONTACT_EMAIL });
  res.headers.set("Cache-Control", "no-store");
  if (newCookie) res.cookies.set(HUMAN_COOKIE, newCookie, cookieOptions(HUMAN_TTL_S));
  return res;
}
