import Reveal from "@/components/Reveal";
import { services, projects } from "@/lib/data";

type Service = (typeof services)[number];
type Project = (typeof projects)[number];

export default function ServiceDetail({
  svc,
  relatedProjects,
}: {
  svc: Service;
  relatedProjects: Project[];
}) {
  return (
    <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
      <div className="service-detail-grid">
        {/* Main column */}
        <div>
          {/* Capabilities */}
          <Reveal direction="up">
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Capabilities</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {svc.capabilities.map((c) => (
                  <div key={c} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: "14px 16px",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                  }}>
                    <span style={{ color: "var(--green)", fontSize: "0.8rem", marginTop: 1, flexShrink: 0 }}>✓</span>
                    <p style={{ fontSize: "0.88rem", color: "var(--fg)", lineHeight: 1.5 }}>{c}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* How the engagement works */}
          <Reveal direction="up" delay={40}>
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>How it works</p>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  { step: "01", title: "Discovery call", desc: "We talk through your requirements, constraints, and goals. No obligation — I want to understand the problem before proposing a solution." },
                  { step: "02", title: "Proposal & architecture", desc: "I outline the technical approach, timeline, and cost. You see the architecture before a single line of code is written." },
                  { step: "03", title: "Build & deliver", desc: "Incremental delivery with regular check-ins. You see progress throughout — not just at the end." },
                  { step: "04", title: "Deploy & maintain", desc: "Production deployment with monitoring, CI/CD, and ongoing support. Software doesn't end at launch." },
                ].map((item, i) => (
                  <div key={item.step} style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr",
                    gap: "0 16px",
                    borderTop: "1px solid var(--border)",
                    padding: "20px 0",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.65rem",
                      color: "var(--green)",
                      paddingTop: 3,
                    }}>
                      {item.step}
                    </span>
                    <div>
                      <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{item.title}</p>
                      <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid var(--border)" }} />
              </div>
            </div>
          </Reveal>

          {/* Related work */}
          {relatedProjects.length > 0 && (
            <Reveal direction="up" delay={60}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Related work</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {relatedProjects.map((p) => (
                    <a key={p.id} href={`/work/${p.id}`} className="project-card">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                        <div>
                          <span style={{
                            fontFamily: "var(--font-geist-mono)",
                            fontSize: "0.65rem",
                            color: "var(--green)",
                            display: "block",
                            marginBottom: 6,
                          }}>
                            {p.type}
                          </span>
                          <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{p.name}</h3>
                          <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.55, marginBottom: 10 }}>{p.desc}</p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                            {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                          </div>
                        </div>
                        <span style={{ color: "var(--muted)", flexShrink: 0, marginTop: 2 }}>↗</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {/* Related industries */}
          {svc.relatedIndustries.length > 0 && (
            <Reveal direction="up" delay={80}>
              <div>
                <p className="section-label" style={{ marginBottom: 12 }}>Industries</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {svc.relatedIndustries.map((ind) => (
                    <a key={ind} href={`/industries/${ind}`} className="btn-secondary" style={{
                      fontSize: "0.75rem",
                      padding: "6px 14px",
                      minHeight: 32,
                    }}>
                      {ind.replace(/-/g, " ")} →
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Sidebar */}
        <aside>
          <Reveal direction="right" delay={100}>
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "24px",
              position: "sticky",
              top: 72,
            }}>
              <p className="section-label" style={{ marginBottom: 14 }}>Tech stack</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                {svc.stack.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>

              <hr className="term" style={{ marginBottom: 20 }} />

              <div style={{ marginBottom: 20 }}>
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}>
                  What you get
                </p>
                {[
                  "Direct access to the developer",
                  "Architecture before code",
                  "Production-grade deployment",
                  "CI/CD and monitoring",
                  "Post-launch support",
                ].map((item) => (
                  <p key={item} className="list-item" style={{ fontSize: "0.8rem", marginBottom: 6 }}>{item}</p>
                ))}
              </div>

              <hr className="term" style={{ marginBottom: 20 }} />

              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 16 }}>
                Ready to discuss your project?
              </p>
              <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }}>
                Start a conversation
              </a>
              <a href="/services" className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                ← All services
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
