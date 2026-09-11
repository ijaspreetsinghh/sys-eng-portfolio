import { services } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Services() {
  return (
    <section id="services" className="page-wrap">
      <Reveal direction="up">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap", gap: 12 }}>
          <div>
            <p className="section-label" style={{ marginBottom: 8 }}>Services</p>
            <h2 style={{
              fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
            }}>
              What I build
            </h2>
            <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", marginTop: 6, maxWidth: 480, lineHeight: 1.6 }}>
              End-to-end software development — from architecture to deployment.
            </p>
          </div>
          <a href="/services" className="nav-link" style={{ whiteSpace: "nowrap" }}>
            all services →
          </a>
        </div>
      </Reveal>

      <div className="grid-auto-280">
        {services.map((svc, i) => (
          <Reveal key={svc.id} delay={i * 50}>
            <a href={svc.href} className="service-card">
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.62rem",
                color: "var(--green)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 style={{
                fontSize: "0.92rem",
                fontWeight: 600,
                color: "var(--fg)",
                marginBottom: 8,
                letterSpacing: "-0.01em",
              }}>
                {svc.title}
              </h3>
              <p style={{
                fontSize: "0.81rem",
                color: "var(--fg-dim)",
                lineHeight: 1.65,
                marginBottom: 16,
              }}>
                {svc.shortDesc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {svc.stack.slice(0, 3).map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
