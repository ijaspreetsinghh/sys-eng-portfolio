import { processSteps } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function ProcessSection() {
  return (
    <section id="process" className="page-wrap">
      <Reveal direction="up">
        <div style={{ marginBottom: 28 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>Process</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>
            How I work
          </h2>
          <p style={{
            fontSize: "0.84rem",
            color: "var(--fg-dim)",
            maxWidth: 480,
            lineHeight: 1.6,
          }}>
            From the first conversation to a running production system — a deliberate process
            that avoids the common failure modes of software projects.
          </p>
        </div>
      </Reveal>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {processSteps.map((step, i) => (
          <Reveal key={step.num} delay={i * 60}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "56px 1fr",
              gap: "0 20px",
              borderTop: "1px solid var(--border)",
              padding: "22px 0",
              position: "relative",
            }} className="process-step">
              {/* Step number + vertical line */}
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0,
              }}>
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.68rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.2)",
                  padding: "3px 8px",
                  borderRadius: 4,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}>
                  {step.num}
                </span>
                {i < processSteps.length - 1 && (
                  <div style={{
                    width: 1,
                    flex: 1,
                    background: "var(--border)",
                    marginTop: 8,
                    minHeight: 24,
                  }} aria-hidden="true" />
                )}
              </div>

              {/* Content */}
              <div>
                <h3 style={{
                  fontSize: "0.97rem",
                  fontWeight: 600,
                  color: "var(--fg)",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontSize: "0.84rem",
                  color: "var(--fg-dim)",
                  lineHeight: 1.7,
                  maxWidth: 540,
                }}>
                  {step.desc}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: "1px solid var(--border)" }} />
      </div>
    </section>
  );
}
