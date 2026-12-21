"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Turnstile, { type TurnstileHandle } from "@/components/Turnstile";

export default function DeskLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ts = useRef<TurnstileHandle>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) { setError("Wait for the security check to finish."); return; }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/desk/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, captchaToken: token }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Login failed.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
      ts.current?.reset(); // tokens are single-use
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 380, margin: "12vh auto 0", display: "flex", flexDirection: "column", gap: 14 }}>
      <p className="section-label">Private</p>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em" }}>Desk</h1>
      <label htmlFor="desk-pw" className="sr-only">Password</label>
      <input
        id="desk-pw"
        type="password"
        autoComplete="current-password"
        autoFocus
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
        style={{
          width: "100%", background: "rgb(var(--tint-rgb) / 0.03)", border: "1px solid var(--border-bright)",
          borderRadius: 6, padding: "10px 12px", fontSize: "0.85rem", color: "var(--fg)",
          fontFamily: "var(--font-geist-mono), monospace", outline: "none",
        }}
      />
      <Turnstile ref={ts} action="desk_login" onToken={setToken} />
      <button type="submit" className="btn-primary" disabled={busy || !password || !token}>
        {busy ? "checking…" : "unlock →"}
      </button>
      {error && <p role="alert" style={{ color: "var(--danger)", fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem" }}>{error}</p>}
    </form>
  );
}
