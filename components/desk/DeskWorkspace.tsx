"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MODE_OPTIONS, TONES, LENGTHS, type LengthId } from "@/lib/desk/options";

type ModeId = (typeof MODE_OPTIONS)[number]["id"];

const field: React.CSSProperties = {
  width: "100%", background: "rgb(var(--tint-rgb) / 0.03)", border: "1px solid var(--border-bright)",
  borderRadius: 6, padding: "10px 12px", fontSize: "0.82rem", color: "var(--fg)",
  fontFamily: "var(--font-geist-mono), monospace", outline: "none", lineHeight: 1.6,
};
const label: React.CSSProperties = {
  fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--muted)",
  letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 6,
};

export default function DeskWorkspace() {
  const router = useRouter();
  const [mode, setMode] = useState<ModeId>("cover-letter");
  const [tone, setTone] = useState<string>(TONES[0]);
  const [length, setLength] = useState<LengthId>("standard");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [job, setJob] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");
  const [output, setOutput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const current = MODE_OPTIONS.find((m) => m.id === mode)!;

  async function run(revise: boolean) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/desk/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode, tone, length, company, role, job, notes,
          ...(revise ? { previous: output, feedback } : {}),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) { router.refresh(); return; }
      if (!res.ok) throw new Error(json.error || "Generation failed.");
      setOutput(json.text);
      if (revise) setFeedback("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/desk/logout", { method: "POST" });
    router.refresh();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <p className="section-label" style={{ marginBottom: 6 }}>Private</p>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em" }}>Writing desk</h1>
        </div>
        <button type="button" className="btn-ghost" onClick={logout}>log out</button>
      </div>

      <div role="tablist" aria-label="Document type" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {MODE_OPTIONS.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={mode === m.id}
            className={mode === m.id ? "btn-primary" : "btn-secondary"}
            onClick={() => { setMode(m.id); setOutput(""); }}>
            {m.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start" }}>
        {/* Inputs */}
        <form onSubmit={(e) => { e.preventDefault(); run(false); }} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label htmlFor="d-company" style={label}>Company</label>
              <input id="d-company" style={field} value={company} maxLength={120} onChange={(e) => setCompany(e.target.value)} />
            </div>
            <div>
              <label htmlFor="d-role" style={label}>Role</label>
              <input id="d-role" style={field} value={role} maxLength={120} onChange={(e) => setRole(e.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="d-job" style={label}>{current.jobLabel}</label>
            <textarea id="d-job" required rows={10} style={{ ...field, resize: "vertical" }} value={job} maxLength={8000}
              placeholder={current.placeholder} onChange={(e) => setJob(e.target.value)} />
          </div>
          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label htmlFor="d-tone" style={label}>Tone</label>
              <select id="d-tone" style={field} value={tone} onChange={(e) => setTone(e.target.value)}>
                {TONES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="d-length" style={label}>Length</label>
              <select id="d-length" style={field} value={length} onChange={(e) => setLength(e.target.value as LengthId)}>
                {(Object.keys(LENGTHS) as LengthId[]).map((l) => <option key={l} value={l}>{l} ({LENGTHS[l]})</option>)}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="d-notes" style={label}>Extra notes (optional, treated as facts)</label>
            <textarea id="d-notes" rows={3} style={{ ...field, resize: "vertical" }} value={notes} maxLength={2000}
              placeholder="Hiring manager's name, why this company, a detail to mention…" onChange={(e) => setNotes(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary" disabled={busy || !job.trim()}>
            {busy ? "writing…" : `generate ${current.label.toLowerCase()} →`}
          </button>
          {error && <p role="alert" style={{ color: "var(--danger)", fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem" }}>{error}</p>}
        </form>

        {/* Output */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label htmlFor="d-out" style={label}>Draft</label>
            <textarea id="d-out" rows={18} style={{ ...field, resize: "vertical" }} value={output}
              placeholder="Your draft appears here. You can edit it directly." onChange={(e) => setOutput(e.target.value)} />
          </div>
          {output && (
            <>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <button type="button" className="btn-secondary" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
                <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
                  {output.trim().split(/\s+/).length} words
                </span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input aria-label="Revision instructions" style={field} value={feedback} maxLength={600}
                  placeholder="Revise: e.g. mention Python more, shorter opening…" onChange={(e) => setFeedback(e.target.value)} />
                <button type="button" className="btn-secondary" disabled={busy || !feedback.trim()} onClick={() => run(true)}>
                  revise
                </button>
              </div>
            </>
          )}
          <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.66rem", color: "var(--muted)", lineHeight: 1.6 }}>
            Drafts use only your site data (experience, skills, projects, languages). Review every claim before sending.
          </p>
        </div>
      </div>
    </div>
  );
}
