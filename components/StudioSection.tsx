import { studio } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function StudioSection() {
  return (
    <section id="studio" className="page-wrap">
      <Reveal direction="up">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 40,
          alignItems: "start",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "24px",
        }} className="studio-card">
          <div>
            <p className="section-label" style={{ marginBottom: 12 }}>Studio</p>
            <h2 style={{
              fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
              marginBottom: 8,
            }}>
              Building beyond individual projects
            </h2>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.8rem",
              color: "var(--green)",
              letterSpacing: "0.04em",
              marginBottom: 16,
            }}>
              {studio.name} — {studio.tagline}
            </p>
            <p style={{
              fontSize: "0.88rem",
              color: "var(--fg-dim)",
              lineHeight: 1.75,
              maxWidth: 520,
              marginBottom: 16,
            }}>
              {studio.description}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 24 }}>
              {[
                { name: "LoopPack", desc: "Packaging enterprise network — marketplace, procurement, compliance", url: studio.looppackUrl },
                { name: "ProofCheck", desc: "Automated pre-press artwork verification for manufacturers", url: studio.proofcheckUrl },
                { name: "Ink Kitchen", desc: "Ink and waste management for packaging production", url: null },
              ].map((p) => (
                <div key={p.name} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ color: "var(--green)", fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem", marginTop: 2, flexShrink: 0 }}>→</span>
                  <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>
                    <strong style={{ color: "var(--fg)", fontWeight: 600 }}>{p.name}</strong>
                    {" — "}{p.desc}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              Visit {studio.name} ↗
            </a>
          </div>

          {/* Visual accent */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            alignItems: "flex-end",
            paddingTop: 4,
          }} className="studio-meta">
            {[
              { label: "Founded", value: "2024" },
              { label: "Focus", value: "Software" },
              { label: "Location", value: "Punjab, IN" },
            ].map((item) => (
              <div key={item.label} style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.68rem",
                textAlign: "right",
              }}>
                <span style={{ color: "var(--muted)", display: "block", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>
                  {item.label}
                </span>
                <span style={{ color: "var(--fg-dim)" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
