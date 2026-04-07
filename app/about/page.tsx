import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { about, SOCIAL_LINKS } from "@/lib/data";

export const metadata = {
  title: "About — Jaspreet Singh",
  description:
    "Full-Stack Systems Engineer based in Punjab, India. 5+ years building production-grade systems across web, mobile, and AI.",
};

export default function AboutPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Nav />

      {/* ── Profile hero ── */}
      <div style={{ background: "#000", borderBottom: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: "var(--max-w-prose)",
          margin: "0 auto",
          padding: "64px var(--px) 0",
          display: "flex",
          alignItems: "flex-end",
          gap: 40,
          flexWrap: "wrap",
        }}>
          {/* Photo */}
          <div style={{
            position: "relative",
            width: 200,
            height: 240,
            flexShrink: 0,
            borderRadius: "10px 10px 0 0",
            overflow: "hidden",
            border: "1px solid var(--border-bright)",
            borderBottom: "none",
          }}>
            <Image
              src="/jaspreetsingh.jpeg"
              alt="Jaspreet Singh"
              fill
              sizes="200px"
              style={{ objectFit: "cover", objectPosition: "top center" }}
              priority
            />
          </div>

          {/* Name + meta */}
          <div style={{ paddingBottom: 32 }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.68rem",
              color: "var(--muted)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              ~/about
            </p>
            <h1 style={{
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.03em",
              marginBottom: 8,
              lineHeight: 1.1,
            }}>
              {about.name}
            </h1>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.75rem",
              color: "var(--green)",
              letterSpacing: "0.04em",
              marginBottom: 16,
            }}>
              pronounced &ldquo;{about.pronunciation}&rdquo; · Punjab, India
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Full-Stack Engineer", "5+ yrs", "Open to work"].map((chip) => (
                <span key={chip} style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.65rem",
                  color: "var(--fg-dim)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid var(--border-bright)",
                  padding: "3px 10px",
                  borderRadius: 20,
                  letterSpacing: "0.03em",
                }}>
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="page-wrap-prose">
        {/* Bio */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 48 }}>
          {about.bio.map((para, i) => (
            <p key={i} style={{
              fontSize: "0.92rem",
              color: "var(--fg-dim)",
              lineHeight: 1.8,
              maxWidth: 600,
            }}>
              {para}
            </p>
          ))}
        </div>

        <hr className="term" style={{ marginBottom: 40 }} />

        {/* Timeline */}
        <div style={{ marginBottom: 48 }}>
          <p className="section-label" style={{ marginBottom: 20 }}>experience</p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {about.timeline.map((t, i) => (
              <div key={i} style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr",
                gap: "0 20px",
                padding: "14px 0",
                borderTop: "1px solid var(--border)",
              }}>
                <span style={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  paddingTop: 2,
                }}>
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

        {/* Certifications */}
        <div style={{ marginBottom: 48 }}>
          <p className="section-label" style={{ marginBottom: 20 }}>certifications</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {about.certifications.map((cert) => (
              <p key={cert} className="list-item">{cert}</p>
            ))}
          </div>
        </div>

        <hr className="term" style={{ marginBottom: 40 }} />

        {/* Contact */}
        <div>
          <p className="section-label" style={{ marginBottom: 20 }}>contact</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "email",    value: SOCIAL_LINKS.email,    href: `mailto:${SOCIAL_LINKS.email}` },
              { label: "github",   value: "github.com/ijaspreetsinghh", href: SOCIAL_LINKS.github },
              { label: "linkedin", value: "linkedin.com/in/ijaspreetsinghh", href: SOCIAL_LINKS.linkedin },
            ].map((c) => (
              <div key={c.label} style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.8rem",
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
              }}>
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
