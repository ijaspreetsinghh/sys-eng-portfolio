import { projects } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section id="projects" className="page-wrap">
      {/* Header */}
      <Reveal direction="up">
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
        <div>
          <p className="section-label" style={{ marginBottom: 8 }}>Featured Work</p>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em" }}>
            Production Systems
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", marginTop: 6, maxWidth: 480, lineHeight: 1.6 }}>
            Systems I&apos;ve designed, built, and shipped to production. Each project includes architecture
            decisions, deployment strategy, and real engineering challenges.
          </p>
        </div>
        <a href="/projects" className="nav-link" style={{ whiteSpace: "nowrap" }}>view all →</a>
      </div>
      </Reveal>

      {/* Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {projects.slice(0, 3).map((p, i) => (
          <Reveal key={p.id} delay={i * 80}>
            <a href={`/projects/${p.id}`} className="project-card">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div style={{ flex: 1 }}>
                {/* Type badge + optional flagship */}
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.65rem",
                    color: "var(--green)",
                    background: "rgba(0,255,136,0.08)",
                    border: "1px solid rgba(0,255,136,0.2)",
                    padding: "2px 8px",
                    borderRadius: 4,
                    letterSpacing: "0.04em",
                  }}>
                    {p.type}
                  </span>
                  {(p.index === "01"||p.index === "02") && (
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.65rem",
                      color: "#f59e0b",
                      background: "rgba(245,158,11,0.08)",
                      border: "1px solid rgba(245,158,11,0.2)",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}>
                      ★ Flagship
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>
                  {p.name}
                </h3>
                <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.6, marginBottom: 12 }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>

              {/* Arrow */}
              <span style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.9rem",
                color: "var(--muted)",
                flexShrink: 0,
                marginTop: 2,
              }}>↗</span>
            </div>
          </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
