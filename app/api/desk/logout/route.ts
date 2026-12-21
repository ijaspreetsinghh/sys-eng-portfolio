import { NextResponse } from "next/server";
import { DESK_COOKIE, cookieOptions } from "@/lib/session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DESK_COOKIE, "", cookieOptions(0));
  return res;
}
