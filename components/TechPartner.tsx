import { techPartnerServices } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function TechPartner() {
  return (
    <section id="partner" className="page-wrap">
      {/* Header */}
      <Reveal direction="up">
        <div style={{ marginBottom: 36 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>Technology Partner</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            marginBottom: 12,
            maxWidth: 520,
          }}>
            Technology partner for businesses
          </h2>
          <p style={{
            fontSize: "0.88rem",
            color: "var(--fg-dim)",
            lineHeight: 1.7,
            maxWidth: 520,
          }}>
            I&apos;m not just available to write code. I help businesses turn ideas, operational problems,
            and manual processes into reliable software — from initial architecture through to production
            deployment and long-term maintenance.
          </p>
        </div>
      </Reveal>

      {/* Service cards */}
      <div className="grid-auto-320">
        {techPartnerServices.map((svc, i) => (
          <Reveal key={svc.id} delay={i * 60}>
            <a
              href={svc.href}
              className="tech-partner-card"
              aria-label={`Learn more about ${svc.title}`}
            >
              {/* Icon */}
              <span style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "1rem",
                color: "var(--green)",
                background: "rgb(var(--accent-rgb) / 0.08)",
                border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                width: 36,
                height: 36,
                borderRadius: 8,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
                flexShrink: 0,
              }}>
                {svc.icon}
              </span>

              <h3 style={{
                fontSize: "0.97rem",
                fontWeight: 600,
                color: "var(--fg)",
                marginBottom: 8,
                letterSpacing: "-0.01em",
              }}>
                {svc.title}
              </h3>
              <p style={{
                fontSize: "0.83rem",
                color: "var(--fg-dim)",
                lineHeight: 1.65,
              }}>
                {svc.desc}
              </p>

              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                marginTop: 16,
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.72rem",
                color: "var(--green)",
                opacity: 0,
                transition: "opacity 0.2s",
              }} className="card-arrow">
                Learn more →
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Bottom CTA */}
      <Reveal direction="up" delay={100}>
        <div style={{
          marginTop: 28,
          padding: "20px 24px",
          background: "rgb(var(--accent-rgb) / 0.03)",
          border: "1px solid rgb(var(--accent-rgb) / 0.12)",
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}>
          <div>
            <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>
              Not sure which service fits your problem?
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)" }}>
              Tell me what you&apos;re trying to build — I&apos;ll tell you what&apos;s needed.
            </p>
          </div>
          <a href="/contact" className="btn-primary" style={{ whiteSpace: "nowrap" }}>
            Start a conversation
          </a>
        </div>
      </Reveal>
    </section>
  );
}
