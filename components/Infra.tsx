import { infraItems } from "@/lib/data";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { ASSISTANT_FLOW } from "@/lib/diagrams";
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

      {/* Real architecture: the assistant on this site (see lib/diagrams.ts) */}
      <Reveal direction="up" delay={80}>
        <div style={{ marginBottom: 40 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>Real architecture</p>
          <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 560, lineHeight: 1.6, marginBottom: 20 }}>
            How the assistant on this website works, step by step. It is the same pattern I use in client AI products.
          </p>
          <ArchitectureDiagram
            nodes={ASSISTANT_FLOW}
            label="Request flow of the AI assistant on this website"
            caption="Rate limits, input caps, grounded answers and link validation, all in app/api/assistant/route.ts."
          />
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
