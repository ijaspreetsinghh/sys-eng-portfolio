import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { infraItems, aiItems, skills } from "@/lib/data";

export const metadata = {
  title: "Stack — dev.jaspreetsingh",
};

export default function StackPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Nav />

      <div className="page-wrap">
        <p
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.72rem",
            color: "var(--muted)",
            marginBottom: 32,
          }}
        >
          ~/stack
        </p>

        <h1
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 600,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          Tools, Infrastructure & AI
        </h1>
        <p
          style={{
            fontSize: "0.85rem",
            color: "var(--muted)",
            maxWidth: 480,
            lineHeight: 1.6,
            marginBottom: 56,
          }}
        >
          How I build, ship, and maintain systems. No fluff — just what I
          actually use in production.
        </p>

        {/* ── Skills ── */}
        <section style={{ marginBottom: 56 }}>
          <p className="section-label" style={{ marginBottom: 24 }}>skills</p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 32,
            }}
          >
            {skills.map((s) => (
              <div key={s.category}>
                <p
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--green)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  {s.category}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {s.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--fg)",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: "var(--border-bright)",
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="term" style={{ marginBottom: 56 }} />

        {/* ── Infrastructure ── */}
        <section style={{ marginBottom: 56 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>infrastructure</p>
          <h2
            style={{
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "var(--fg)",
              marginBottom: 8,
            }}
          >
            How I Ship
          </h2>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--muted)",
              maxWidth: 480,
              lineHeight: 1.6,
              marginBottom: 32,
            }}
          >
            Systems thinking from local dev to production. Every project ships
            with a real deployment strategy.
          </p>

          <div className="grid-auto-280" style={{ marginBottom: 32 }}>
            {infraItems.map((item) => (
              <div key={item.label} className="infra-item">
                <p
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--green)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--fg)",
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  {item.value}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.5 }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Terminal log */}
          <div
            style={{
              background: "#0f0f0f",
              border: "1px solid var(--border-bright)",
              padding: "16px 20px",
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.72rem",
              lineHeight: 1.8,
              color: "var(--muted)",
              borderRadius: 2,
            }}
            aria-label="Sample deployment log"
          >
            <p><span style={{ color: "var(--green)" }}>✓</span> Build completed in 23s</p>
            <p><span style={{ color: "var(--green)" }}>✓</span> Tests passed (142 passing, 0 failing)</p>
            <p><span style={{ color: "var(--green)" }}>✓</span> Docker image pushed → registry</p>
            <p><span style={{ color: "var(--green)" }}>✓</span> Deployed to production · 0 downtime</p>
            <p style={{ marginTop: 4 }}>
              <span style={{ color: "var(--muted)" }}>$</span>{" "}
              <span style={{ color: "var(--fg)" }}>_</span>
              <span className="cursor" aria-hidden="true" />
            </p>
          </div>
        </section>

        <hr className="term" style={{ marginBottom: 56 }} />

        {/* ── AI ── */}
        <section style={{ marginBottom: 16 }}>
          <p className="section-label" style={{ marginBottom: 8 }}>artificial intelligence</p>
          <h2
            style={{
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "var(--fg)",
              marginBottom: 8,
            }}
          >
            AI in Practice
          </h2>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--muted)",
              maxWidth: 480,
              lineHeight: 1.6,
              marginBottom: 32,
            }}
          >
            Not hype. Real integrations that ship to production and solve actual
            problems.
          </p>

          <div className="grid-auto-260" style={{ marginBottom: 0 }}>
            {aiItems.map((item, i) => (
              <div
                key={item.name}
                style={{
                  padding: "20px 24px",
                  borderRight: i % 2 === 0 ? "1px solid var(--border)" : "none",
                  borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.8rem",
                    color: "var(--fg)",
                    fontWeight: 500,
                    marginBottom: 6,
                  }}
                >
                  <span style={{ color: "var(--green)", marginRight: 6 }}>›</span>
                  {item.name}
                </p>
                <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <hr className="term" />
      <Footer />
    </main>
  );
}
