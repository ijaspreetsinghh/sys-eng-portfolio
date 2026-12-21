// Server-only: tiny HMAC-signed cookie tokens.
//  - "human" cookie: set after a Turnstile check passes, so a chat doesn't need a new challenge per message.
//  - "desk" cookie:  set after the private-page password check passes.
import { createHmac, timingSafeEqual } from "node:crypto";

export const HUMAN_COOKIE = "human_ok";
export const DESK_COOKIE = "desk_session";
export const HUMAN_TTL_S = 30 * 60;
export const DESK_TTL_S = 8 * 60 * 60;

function secret(): string | null {
  const s = process.env.AUTH_SECRET ?? "";
  // Reject missing, short, or obviously placeholder values (e.g. all zeros).
  if (s.length < 32 || /^(.)\1*$/.test(s)) return null;
  return s;
}

const sign = (payload: string, key: string) => createHmac("sha256", key).update(payload).digest("base64url");

/** Returns a signed token "scope.expiry.signature", or null if AUTH_SECRET isn't configured safely. */
export function issueToken(scope: string, ttlSeconds: number): string | null {
  const key = secret();
  if (!key) return null;
  const payload = `${scope}.${Math.floor(Date.now() / 1000) + ttlSeconds}`;
  return `${payload}.${sign(payload, key)}`;
}

export function verifyToken(token: string | undefined, scope: string): boolean {
  const key = secret();
  if (!key || !token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const [s, exp] = payload.split(".");
  if (s !== scope || !(Number(exp) > Date.now() / 1000)) return false;
  const given = Buffer.from(token.slice(i + 1));
  const expected = Buffer.from(sign(payload, key));
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Constant-time string comparison for passwords. */
export function safeEqual(a: string, b: string): boolean {
  const ka = createHmac("sha256", "cmp").update(a).digest();
  const kb = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(ka, kb) && a.length === b.length;
}

export const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge,
});
