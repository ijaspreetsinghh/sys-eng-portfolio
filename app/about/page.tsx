import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About — dev.portfolio",
};

const timeline = [
  { year: "2024–now", role: "Senior Full-Stack Engineer", place: "Freelance / Contract" },
  { year: "2022–24",  role: "Full-Stack Developer",       place: "Product Startup" },
  { year: "2020–22",  role: "Frontend Engineer",          place: "Agency" },
  { year: "2019",     role: "B.Tech Computer Science",    place: "University" },
];

export default function AboutPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Nav />

      <div className="page-wrap-prose">
        {/* Header */}
        <p
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.72rem",
            color: "var(--muted)",
            marginBottom: 32,
          }}
        >
          ~/about
        </p>

        <h1
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 600,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          Jaspreet Singh
        </h1>

        <p
          style={{
            fontSize: "0.95rem",
            color: "var(--muted)",
            lineHeight: 1.8,
            maxWidth: 560,
            marginBottom: 16,
          }}
        >
          Full-stack systems engineer with 5+ years building production-grade
          applications. I care about architecture, reliability, and shipping
          things that actually work at scale.
        </p>
        <p
          style={{
            fontSize: "0.95rem",
            color: "var(--muted)",
            lineHeight: 1.8,
            maxWidth: 560,
            marginBottom: 48,
          }}
        >
          I work across the full stack — from database schema design to CI/CD
          pipelines to React UIs. I&apos;m comfortable owning a feature end-to-end
          and making the right tradeoffs under real constraints.
        </p>

        <hr className="term" style={{ marginBottom: 40 }} />

        {/* Timeline */}
        <div style={{ marginBottom: 48 }}>
          <p className="section-label" style={{ marginBottom: 20 }}>experience</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {timeline.map((t, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "90px 1fr",
                  gap: "0 20px",
                  padding: "14px 0",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--muted)",
                    paddingTop: 2,
                  }}
                >
                  {t.year}
                </span>
                <div>
                  <p style={{ fontSize: "0.9rem", color: "var(--fg)", fontWeight: 500 }}>
                    {t.role}
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 }}>
                    {t.place}
                  </p>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </div>

        <hr className="term" style={{ marginBottom: 40 }} />

        {/* Contact */}
        <div>
          <p className="section-label" style={{ marginBottom: 20 }}>contact</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "email",    value: "hello@example.com",          href: "mailto:hello@example.com" },
              { label: "github",   value: "github.com/username",        href: "https://github.com" },
              { label: "linkedin", value: "linkedin.com/in/username",   href: "https://linkedin.com" },
            ].map((c) => (
              <div
                key={c.label}
                style={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.8rem",
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
                <span style={{ color: "var(--muted)", minWidth: 72 }}>{c.label}</span>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ color: "var(--green)", textDecoration: "none" }}
                >
                  {c.value}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="term" />
      <Footer />
    </main>
  );
}
