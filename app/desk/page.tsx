import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DESK_COOKIE, verifyToken } from "@/lib/session";
import DeskLogin from "@/components/desk/DeskLogin";
import DeskWorkspace from "@/components/desk/DeskWorkspace";

// Private page: never indexed, never cached.
export const metadata: Metadata = {
  title: "Desk",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

export default async function DeskPage() {
  const store = await cookies();
  const authed = verifyToken(store.get(DESK_COOKIE)?.value, "desk");
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", padding: "40px var(--px)" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>{authed ? <DeskWorkspace /> : <DeskLogin />}</div>
    </main>
  );
}
