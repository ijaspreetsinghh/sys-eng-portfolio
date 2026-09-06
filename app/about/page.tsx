import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { about, SOCIAL_LINKS } from "@/lib/data";
import ContactSection from "@/components/ContactSection";
import { safeJsonLd, profilePageSchema, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "About Jaspreet Singh — Hire a Full-Stack Engineer",
  description:
    "Jaspreet Singh — full-stack systems engineer with 6+ years experience. Available for remote full-time roles and freelance projects. Expert in Next.js, Flutter, Python, DevOps, and AI integration. Based in Punjab, India.",
  keywords: [
    "hire full-stack developer",
    "full-stack engineer available for hire",
    "remote software engineer India",
    "Next.js developer available",
    "Flutter developer for hire",
    "Jaspreet Singh",
    "full-stack developer Punjab India",
    "software engineer 6 years experience",
  ],
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    type: "profile",
    title: "About Jaspreet Singh — Hire a Full-Stack Engineer",
    description:
      "Full-stack systems engineer with 6+ years experience. Available for remote roles. Expert in Next.js, Flutter, Python, DevOps, and AI integration.",
    url: "/about",
    images: [
      {
        url: `${SITE_URL}/jaspreetsingh.jpeg`,
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — Full-Stack Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Jaspreet Singh — Hire a Full-Stack Engineer",
    description:
      "Full-stack systems engineer with 6+ years experience. Available for remote roles. Expert in Next.js, Flutter, Python, DevOps, and AI integration.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
  },
};

export default function AboutPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(profilePageSchema(SITE_URL)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbSchema(SITE_URL, [
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ])
          ),
        }}
      />
      <Nav />

      {/* ── Profile hero — black bg ── */}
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
            border: "1px solid rgba(0,255,136,0.35)",
            borderBottom: "none",
            boxShadow: "0 0 24px rgba(0,255,136,0.08)",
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
          <Reveal direction="left">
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
                fontSize: "0.72rem",
                color: "var(--green)",
                letterSpacing: "0.04em",
                marginBottom: 6,
              }}>
                pronounced &ldquo;{about.pronunciation}&rdquo;
              </p>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.7rem",
                color: "var(--muted)",
                marginBottom: 20,
              }}>
                📍 {about.location}
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Full-Stack Engineer", "6+ yrs", "Open to remote"].map((chip) => (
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
          </Reveal>
        </div>
      </div>

      <div className="page-wrap-prose">

        {/* Bio */}
        <Reveal direction="up">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 56 }}>
            {about.bio.map((para, i) => (
              <p key={i} style={{ fontSize: "0.92rem", color: "var(--fg-dim)", lineHeight: 1.8, maxWidth: 600 }}>
                {para}
              </p>
            ))}
          </div>
        </Reveal>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Experience */}
        <div style={{ marginBottom: 56 }}>
          <Reveal direction="up"><p className="section-label" style={{ marginBottom: 28 }}>experience</p></Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {about.experience.map((job, i) => (
              <Reveal key={i} delay={i * 60}>
                <div style={{ borderTop: "1px solid var(--border)", padding: "24px 0" }}>
                  {/* Header row */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: (job.bullets?.length ?? 0) > 0 ? 14 : 0,
                  }}>
                    <div>
                      <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 3 }}>
                        {job.role}
                      </p>
                      <p style={{ fontSize: "0.82rem", color: "var(--green)", fontFamily: "var(--font-geist-mono)" }}>
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--green)", textDecoration: "none" }}
                        >
                          {job.company} ↗
                        </a>
                      </p>
                      <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
                        {job.location}
                      </p>
                    </div>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.68rem",
                      color: "var(--muted)",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-bright)",
                      padding: "3px 10px",
                      borderRadius: 20,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}>
                      {job.period}
                    </span>
                  </div>

                  {/* Bullets */}
                  {job.bullets && job.bullets.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                      {job.bullets.map((b, j) => (
                        <p key={j} className="list-item" style={{ fontSize: "0.83rem" }}>{b}</p>
                      ))}
                    </div>
                  )}

                  {/* Stack tags */}
                  {job.stack && job.stack.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                      {job.stack.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </div>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Education */}
        <div style={{ marginBottom: 56 }}>
          <Reveal direction="up"><p className="section-label" style={{ marginBottom: 28 }}>education</p></Reveal>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {about.education.map((edu, i) => (
              <Reveal key={i} delay={i * 60}>
                <div style={{
                  borderTop: "1px solid var(--border)",
                  padding: "18px 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 8,
                }}>
                  <div>
                    <p style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--fg)", marginBottom: 3 }}>
                      {edu.degree}
                    </p>
                    <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{edu.institution}</p>
                  </div>
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.68rem",
                    color: "var(--muted)",
                    flexShrink: 0,
                  }}>
                    {edu.period}
                  </span>
                </div>
              </Reveal>
            ))}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </div>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Certifications */}
        <div style={{ marginBottom: 56 }}>
          <Reveal direction="up"><p className="section-label" style={{ marginBottom: 20 }}>certifications</p></Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {about.certifications.map((cert, i) => (
              <Reveal key={cert} delay={i * 50}>
                <p className="list-item">{cert}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Contact */}
        <div style={{ marginBottom: 16 }}>
          <p className="section-label" style={{ marginBottom: 20 }}>contact</p>
          <a
            href="/jaspreetcv.pdf"
            download
            className="btn-primary"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 24 }}
          >
            ↓ Download Resume
          </a>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "email", value: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
              { label: "github", value: "github.com/ijaspreetsinghh", href: SOCIAL_LINKS.github },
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
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
