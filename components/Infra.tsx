import { infraItems } from "@/lib/data";
import Reveal from "@/components/Reveal";

const principles = [
  {
    num: "01",
    title: "Understand the system",
    desc: "Before writing code, I map data flows, user journeys, and failure modes. Architecture diagrams come before component trees.",
  },
  {
    num: "02",
    title: "Ship incrementally",
    desc: "I break every feature into deployable increments. Each PR is a complete, tested unit. Big-bang releases are a code smell.",
  },
  {
    num: "03",
    title: "Automate everything repeatable",
    desc: "If I do something twice, the third time is automated. CI/CD, data backups, alerts — machines handle the repetitive work.",
  },
  {
    num: "04",
    title: "Optimize with evidence",
    desc: "I profile before optimizing. Lighthouse scores, query plans, and real user metrics drive performance decisions — not intuition.",
  },
];

export default function Infra() {
  return (
    <section id="infra" className="page-wrap">

      {/* ── How I Ship ── */}
      <Reveal direction="up">
        <div style={{ marginBottom: 24 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>Infrastructure</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 3vw, 1.7rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 6,
          }}>
            How I Ship
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 480, lineHeight: 1.6 }}>
            Systems thinking from local dev to production. Every project ships with a real deployment strategy.
          </p>
        </div>
      </Reveal>

      {/* Infra cards grid */}
      <div className="grid-auto-280" style={{ marginBottom: 16 }}>
        {infraItems.map((item, i) => (
          <Reveal key={item.label} delay={i * 70}>
            <div className="infra-item">
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.65rem",
                color: "var(--green)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}>
                {item.label}
              </p>
              <p style={{ fontSize: "0.88rem", color: "var(--fg)", fontWeight: 600, marginBottom: 4 }}>
                {item.value}
              </p>
              <p style={{ fontSize: "0.79rem", color: "var(--fg-dim)", lineHeight: 1.55 }}>
                {item.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Terminal deploy log */}
      <Reveal direction="up" delay={80}>
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: "14px 16px",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.72rem",
          lineHeight: 1.8,
          color: "var(--fg-dim)",
          marginBottom: 40,
        }} aria-label="Sample deployment log">
          <p><span style={{ color: "var(--green)" }}>✓</span> Build completed in 23s</p>
          <p><span style={{ color: "var(--green)" }}>✓</span> Tests passed (142 passing, 0 failing)</p>
          <p><span style={{ color: "var(--green)" }}>✓</span> Docker image pushed → registry</p>
          <p><span style={{ color: "var(--green)" }}>✓</span> Deployed to production · 0 downtime</p>
          <p style={{ marginTop: 4 }}>
            <span style={{ color: "var(--muted)" }}>$</span>{" "}
            <span className="cursor" aria-hidden="true" />
          </p>
        </div>
      </Reveal>

      {/* ── How I Think ── */}
      <Reveal direction="up">
        <div style={{ marginBottom: 24 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>Engineering Philosophy</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 3vw, 1.7rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 6,
          }}>
            How I Think
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 480, lineHeight: 1.6 }}>
            Engineering isn&apos;t just about writing code. It&apos;s about making the right decisions under constraints.
          </p>
        </div>
      </Reveal>

      <div className="grid-auto-280">
        {principles.map((p, i) => (
          <Reveal key={p.num} delay={i * 70}>
            <div className="card" style={{ padding: "20px" }}>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "1.2rem",
                fontWeight: 700,
                color: "var(--border-bright)",
                marginBottom: 8,
                letterSpacing: "-0.02em",
              }}>
                {p.num}
              </p>
              <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>
                {p.title}
              </p>
              <p style={{ fontSize: "0.81rem", color: "var(--fg-dim)", lineHeight: 1.6 }}>
                {p.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
