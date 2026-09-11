import { credibilityStats } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function CredibilityBar() {
  return (
    <section
      aria-label="Experience highlights"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "0 var(--px)",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 0,
      }} className="credibility-grid">
        {credibilityStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 60}>
            <div style={{
              padding: "24px 16px",
              borderRight: i < credibilityStats.length - 1 ? "1px solid var(--border)" : "none",
              textAlign: "center",
            }} className="credibility-item">
              <p style={{
                fontSize: "clamp(1.1rem, 2vw, 1.75rem)",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                marginBottom: 6,
                fontFamily: "var(--font-geist-mono)",
                wordBreak: "break-word",
                hyphens: "auto",
              }}>
                {stat.value}
              </p>
              <p style={{
                fontSize: "0.75rem",
                color: "var(--fg-dim)",
                lineHeight: 1.4,
                maxWidth: 140,
                margin: "0 auto",
              }}>
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
