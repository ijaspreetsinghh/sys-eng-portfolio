import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { infraItems, skills, stackSections } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Tech Stack — Next.js, Flutter, DevOps & AI",
  description:
    "Full technical stack of Jaspreet Singh — Next.js, React, TypeScript, Flutter, Python, Node.js, PostgreSQL, Supabase, Docker, GitHub Actions, and AI integration. Available for hire.",
  keywords: [
    "Next.js developer stack",
    "Flutter developer skills",
    "full-stack developer tools",
    "React TypeScript developer",
    "DevOps engineer skills",
    "AI integration developer",
    "PostgreSQL Supabase developer",
    "Node.js Python developer",
    "GitHub Actions CI/CD",
    "Jaspreet Singh tech stack",
  ],
  alternates: { canonical: `${SITE_URL}/stack` },
  openGraph: {
    type: "website",
    title: "Tech Stack — Next.js, Flutter, DevOps & AI | Jaspreet Singh",
    description:
      "Full technical stack — Next.js, React, TypeScript, Flutter, Python, Node.js, PostgreSQL, Supabase, Docker, GitHub Actions, and AI integration.",
    url: "/stack",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Jaspreet Singh Tech Stack" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Stack — Next.js, Flutter, DevOps & AI | Jaspreet Singh",
    description:
      "Full technical stack — Next.js, React, TypeScript, Flutter, Python, Node.js, PostgreSQL, Supabase, Docker, GitHub Actions, and AI integration.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
  },
};

function SectionCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="card" style={{ padding: "20px 22px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.78rem",
          color: "var(--green)",
          background: "rgb(var(--accent-rgb) / 0.08)",
          border: "1px solid rgb(var(--accent-rgb) / 0.15)",
          width: 28,
          height: 28,
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          {icon}
        </span>
        <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg)" }}>{title}</p>
      </div>
      <p style={{ fontSize: "0.81rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

export default function StackPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbSchema(SITE_URL, [
              { name: "Home", path: "/" },
              { name: "Stack", path: "/stack" },
            ])
          ),
        }}
      />
      <Nav />

      <div className="page-wrap">
        <p style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.72rem",
          color: "var(--muted)",
          marginBottom: 32,
        }}>
          ~/stack
        </p>

        <Reveal>
          <div>
            <h1 style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}>
              Tools, Infrastructure &amp; AI
            </h1>
            <p style={{
              fontSize: "0.85rem",
              color: "var(--fg-dim)",
              maxWidth: 560,
              lineHeight: 1.7,
              marginBottom: 64,
            }}>
              Everything I use to design, build, ship, and maintain production systems.
              AI-accelerated across the full cycle — from architecture to deployment to monitoring.
            </p>
          </div>
        </Reveal>

        {/* ── Skills grid ── */}
        <section style={{ marginBottom: 72 }}>
          <Reveal direction="up">
            <p className="section-label" style={{ marginBottom: 24 }}>skills &amp; technologies</p>
          </Reveal>
          <div className="grid-auto-260">
            {skills.map((s, i) => (
              <Reveal key={s.category} delay={i * 60}>
              <div className="card" style={{ padding: "20px 22px" }}>
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--green)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}>
                  {s.category}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {s.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </section>

        <hr className="term" style={{ marginBottom: 72 }} />

        {/* ── AI-Accelerated Engineering ── */}
        {stackSections.filter(s => s.id === "ai-engineering").map((sec) => (
          <section key={sec.id} style={{ marginBottom: 72 }}>
            <Reveal direction="up">
            <div>
            <p className="section-label" style={{ marginBottom: 8 }}>{sec.label}</p>
            <h2 style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}>
              {sec.heading}
            </h2>
            <p style={{
              fontSize: "0.85rem",
              color: "var(--fg-dim)",
              maxWidth: 560,
              lineHeight: 1.7,
              marginBottom: 32,
            }}>
              {sec.desc}
            </p>
            </div>
            </Reveal>

            {/* AI vs Traditional comparison banner */}
            <Reveal direction="up" delay={80}>
            <div style={{
              background: "rgb(var(--accent-rgb) / 0.04)",
              border: "1px solid rgb(var(--accent-rgb) / 0.15)",
              borderRadius: 8,
              padding: "20px 24px",
              marginBottom: 28,
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              gap: 16,
            }}
              className="ai-compare"
            >
              <div style={{}}>
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}>Traditional approach</p>
                {["Days of boilerplate setup", "Manual code review cycles", "Slow debugging loops", "Docs written after the fact"].map((t) => (
                  <p key={t} style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.8, display: "flex", gap: 8 }}>
                    <span style={{ color: "var(--danger)" }}>✕</span> {t}
                  </p>
                ))}
              </div>
              <div style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.7rem",
                color: "var(--green)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                vs
              </div>
              <div style={{}}>
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--green)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}>AI-accelerated</p>
                {["Scaffold in minutes, ship same day", "AI review catches issues in PR", "Root cause in seconds with AI debug", "Docs generated alongside code"].map((t) => (
                  <p key={t} style={{ fontSize: "0.8rem", color: "var(--fg-dim)", lineHeight: 1.8, display: "flex", gap: 8 }}>
                    <span style={{ color: "var(--green)" }}>✓</span> {t}
                  </p>
                ))}
              </div>
            </div>
            </Reveal>

            <div className="grid-auto-260">
              {sec.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <SectionCard {...item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <hr className="term" style={{ marginBottom: 72 }} />

        {/* ── Infrastructure ── */}
        <section style={{ marginBottom: 72 }}>
          <Reveal direction="up">
          <div>
          <p className="section-label" style={{ marginBottom: 8 }}>infrastructure</p>
          <h2 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>
            How I Ship
          </h2>
          <p style={{
            fontSize: "0.85rem",
            color: "var(--fg-dim)",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: 32,
          }}>
            Systems thinking from local dev to production. Every project ships with a real deployment strategy.
          </p>
          </div>
          </Reveal>

          <div className="grid-auto-280" style={{ marginBottom: 28 }}>
            {infraItems.map((item, i) => (
              <Reveal key={item.label} delay={i * 60}>
              <div className="infra-item">
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--green)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}>
                  {item.label}
                </p>
                <p style={{ fontSize: "0.9rem", color: "var(--fg)", fontWeight: 600, marginBottom: 4 }}>
                  {item.value}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--fg-dim)", lineHeight: 1.55 }}>
                  {item.detail}
                </p>
              </div>
              </Reveal>
            ))}
          </div>

          {/* Terminal log */}
          <Reveal direction="up" delay={80}>
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "16px 20px",
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            lineHeight: 1.9,
            color: "var(--fg-dim)",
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
        </section>

        <hr className="term" style={{ marginBottom: 72 }} />

        {/* ── Monitoring ── */}
        {stackSections.filter(s => s.id === "monitoring").map((sec) => (
          <section key={sec.id} style={{ marginBottom: 72 }}>
            <Reveal direction="up">
            <div>
            <p className="section-label" style={{ marginBottom: 8 }}>{sec.label}</p>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", marginBottom: 8 }}>{sec.heading}</h2>
            <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 560, lineHeight: 1.7, marginBottom: 32 }}>{sec.desc}</p>
            </div>
            </Reveal>
            <div className="grid-auto-260">
              {sec.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <SectionCard {...item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <hr className="term" style={{ marginBottom: 72 }} />

        {/* ── CMS ── */}
        {stackSections.filter(s => s.id === "cms").map((sec) => (
          <section key={sec.id} style={{ marginBottom: 72 }}>
            <Reveal direction="up">
            <div>
            <p className="section-label" style={{ marginBottom: 8 }}>{sec.label}</p>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", marginBottom: 8 }}>{sec.heading}</h2>
            <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 560, lineHeight: 1.7, marginBottom: 32 }}>{sec.desc}</p>
            </div>
            </Reveal>
            <div className="grid-auto-260">
              {sec.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <SectionCard {...item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <hr className="term" style={{ marginBottom: 72 }} />

        {/* ── Server Actions ── */}
        {stackSections.filter(s => s.id === "server-actions").map((sec) => (
          <section key={sec.id} style={{ marginBottom: 16 }}>
            <Reveal direction="up">
            <div>
            <p className="section-label" style={{ marginBottom: 8 }}>{sec.label}</p>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", marginBottom: 8 }}>{sec.heading}</h2>
            <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 560, lineHeight: 1.7, marginBottom: 32 }}>{sec.desc}</p>
            </div>
            </Reveal>
            <div className="grid-auto-260">
              {sec.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <SectionCard {...item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <hr className="term" />
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
