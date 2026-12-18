import { projects } from "@/lib/data";
import Reveal from "@/components/Reveal";

const FEATURED = projects.slice(0, 5);

export default function Projects() {
  return (
    <section id="work" className="page-wrap">
      {/* Header */}
      <Reveal direction="up">
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 28,
          flexWrap: "wrap",
          gap: 10,
        }}>
          <div>
            <p className="section-label" style={{ marginBottom: 6 }}>Selected Work</p>
            <h2 style={{
              fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
            }}>
              Production systems
            </h2>
            <p style={{
              fontSize: "0.83rem",
              color: "var(--fg-dim)",
              marginTop: 5,
              maxWidth: 480,
              lineHeight: 1.6,
            }}>
              Real projects, real problems, real outcomes — from idea through to deployment.
            </p>
          </div>
          <a href="/work" className="nav-link" style={{ whiteSpace: "nowrap" }}>
            view all →
          </a>
        </div>
      </Reveal>

      {/* Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {FEATURED.map((p, i) => (
          <Reveal key={p.id} delay={i * 70}>
            <a href={`/work/${p.id}`} className="project-card">
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "start" }}>
                <div style={{ flex: 1 }}>
                  {/* Type + flagship badges */}
                  <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.65rem",
                      color: "var(--green)",
                      background: "rgb(var(--accent-rgb) / 0.08)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.2)",
                      padding: "2px 8px",
                      borderRadius: 4,
                      letterSpacing: "0.04em",
                    }}>
                      {p.type}
                    </span>
                    {(p.index === "01" || p.index === "02") && (
                      <span style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.65rem",
                        color: "var(--warn)",
                        background: "color-mix(in srgb, var(--warn) 8%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--warn) 20%, transparent)",
                        padding: "2px 8px",
                        borderRadius: 4,
                      }}>
                        ★ Flagship
                      </span>
                    )}
                  </div>

                  <h3 style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "var(--fg)",
                    marginBottom: 10,
                    letterSpacing: "-0.01em",
                  }}>
                    {p.name}
                  </h3>

                  {/* Problem → Outcome inline summary */}
                  <div style={{
                    display: "grid",
                    gap: 8,
                    marginBottom: 12,
                  }} className="project-card-meta">
                    <div style={{
                      background: "rgb(var(--tint-rgb) / 0.02)",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      padding: "10px 12px",
                    }}>
                      <p style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.58rem",
                        color: "var(--muted)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 5,
                      }}>
                        Problem
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "var(--fg-dim)", lineHeight: 1.55 }}>
                        {p.problem.split(".")[0]}.
                      </p>
                    </div>
                    <div style={{
                      background: "rgb(var(--accent-rgb) / 0.03)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.1)",
                      borderRadius: 6,
                      padding: "10px 12px",
                    }}>
                      <p style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.58rem",
                        color: "var(--green)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 5,
                      }}>
                        Outcome
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "var(--fg-dim)", lineHeight: 1.55 }}>
                        {p.outcome.split(".")[0]}.
                      </p>
                    </div>
                  </div>

                  {/* Stack tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.9rem",
                  color: "var(--muted)",
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  ↗
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
