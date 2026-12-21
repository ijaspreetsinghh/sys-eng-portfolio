import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstile, clientIp } from "@/lib/captcha";
import { DESK_COOKIE, DESK_TTL_S, issueToken, safeEqual, cookieOptions } from "@/lib/session";

// Brute-force guard: 5 attempts per 15 minutes per IP (best-effort, per instance).
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60_000;
const attempts = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_ATTEMPTS;
}

export async function POST(req: NextRequest) {
  const expected = process.env.DESK_PASSWORD ?? "";
  if (expected.length < 12) {
    return NextResponse.json({ error: "The private workspace isn't configured yet." }, { status: 503 });
  }

  const ip = clientIp(req);
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }

  let body: { password?: unknown; captchaToken?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  const captchaToken = typeof body.captchaToken === "string" ? body.captchaToken.slice(0, 4000) : "";

  if (!captchaToken || !(await verifyTurnstile(captchaToken, ip))) {
    return NextResponse.json({ error: "Security check failed. Please retry it." }, { status: 400 });
  }
  if (!password || !safeEqual(password, expected)) {
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }

  const token = issueToken("desk", DESK_TTL_S);
  if (!token) {
    return NextResponse.json({ error: "AUTH_SECRET is missing or too weak (use 32+ random characters)." }, { status: 503 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DESK_COOKIE, token, cookieOptions(DESK_TTL_S));
  return res;
}
