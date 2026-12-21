import { YEARS_AND_PROJECTS, YEARS, PROJECTS } from "@/lib/site-stats";
import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import RecommendCard from "@/components/RecommendCard";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { about, SOCIAL_LINKS, studio } from "@/lib/data";
import { safeJsonLd, profilePageSchema, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "About — Jaspreet Singh, AI Engineer & Full-Stack Developer",
  description:
    `Jaspreet Singh — AI Engineer and full-stack developer with ${YEARS_AND_PROJECTS} delivered: LLM integration, AI workflows, SaaS, web and mobile apps for clients in the UK, USA, India and Canada. Available for freelance and direct client projects.`,
  keywords: [
    "Jaspreet Singh developer", "AI Engineer India", "AI engineer portfolio", "full-stack developer Punjab India",
    "software developer founder India", "hire full-stack developer",
    "remote software engineer India", "Next.js Flutter developer",
  ],
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    images: ["/opengraph-image"],
    type: "profile",
    title: "About Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description: `AI Engineer and full-stack developer with ${YEARS_AND_PROJECTS} delivered.`,
    url: "/about",
  },
  twitter: {
    images: ["/opengraph-image"],
    card: "summary_large_image",
    title: "About Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description: `AI Engineer and full-stack developer with ${YEARS_AND_PROJECTS} delivered.`,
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
          __html: safeJsonLd(breadcrumbSchema(SITE_URL, [
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ])),
        }}
      />
      <Nav />

      {/* Profile hero */}
      <div style={{ background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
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
            border: "1px solid rgb(var(--accent-rgb) / 0.35)",
            borderBottom: "none",
            boxShadow: "0 0 24px rgb(var(--accent-rgb) / 0.08)",
          }}>
            <Image
              src="/jaspreetsingh.png"
              alt="Jaspreet Singh — AI Engineer & Full-Stack Developer"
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
                color: "var(--fg)",
                letterSpacing: "-0.03em",
                marginBottom: 8,
                lineHeight: 1.1,
              }}>
                {about.name}
              </h1>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                color: "var(--green)",
                letterSpacing: "0.04em",
                marginBottom: 6,
              }}>
                AI Engineer · Full-Stack Developer · Founder
              </p>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.7rem",
                color: "var(--muted)",
                marginBottom: 16,
              }}>
                📍 {about.location}
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["AI Engineer", `${PROJECTS} projects`, `${YEARS} yrs`, "Available for projects"].map((chip) => (
                  <span key={chip} style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.65rem",
                    color: "var(--fg-dim)",
                    background: "rgb(var(--tint-rgb) / 0.05)",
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

        {/* Dual positioning statement */}
        <Reveal direction="up">
          <div style={{ marginBottom: 48 }}>
            <div className="grid-2" style={{ marginBottom: 24 }}>
              <div style={{ padding: "20px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }}>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>For recruiters &amp; teams</p>
                <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>AI Engineer with a full-stack foundation: {YEARS_AND_PROJECTS} across web, mobile and backend, now focused on LLM integration, AI assistants and AI workflows in production. Also open to the right remote AI Engineer role. Experienced with the Gemini and OpenAI APIs, Python, Next.js, TypeScript, PostgreSQL, Flutter and production DevOps.</p>
                <a href="/jaspreetcv.pdf" download className="btn-secondary" style={{ marginTop: 14, fontSize: "0.75rem" }}>↓ Download Resume</a>
              </div>
              <div style={{ padding: "20px", background: "rgb(var(--accent-rgb) / 0.03)", border: "1px solid rgb(var(--accent-rgb) / 0.12)", borderRadius: 8 }}>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", color: "var(--green)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>For businesses</p>
                <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>I take projects from idea to production — architecture, development, deployment, and maintenance. I add AI where it pays off, and I take over half-built AI products to make them stable, cost-optimised and easy to use.</p>
                <a href="/contact" className="btn-primary" style={{ marginTop: 14, fontSize: "0.75rem" }}>Start a conversation</a>
              </div>
            </div>
          </div>
        </Reveal>

        <hr className="term" style={{ marginBottom: 48 }} />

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
          <Reveal direction="up">
            <p className="section-label" style={{ marginBottom: 28 }}>Experience</p>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {about.experience.map((job, i) => (
              <Reveal key={i} delay={i * 60}>
                <div style={{ borderTop: "1px solid var(--border)", padding: "24px 0" }}>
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
                        {job.url ? (
                          <a href={job.url} target="_blank" rel="noopener noreferrer"
                            style={{ color: "var(--green)", textDecoration: "none" }}>
                            {job.company} ↗
                          </a>
                        ) : job.company}
                      </p>
                      <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>{job.location}</p>
                    </div>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.68rem",
                      color: "var(--muted)",
                      background: "rgb(var(--tint-rgb) / 0.04)",
                      border: "1px solid var(--border-bright)",
                      padding: "3px 10px",
                      borderRadius: 20,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}>
                      {job.period}
                    </span>
                  </div>

                  {job.bullets && job.bullets.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
                      {job.bullets.map((b, j) => (
                        <p key={j} className="list-item" style={{ fontSize: "0.83rem" }}>{b}</p>
                      ))}
                    </div>
                  )}

                  {job.stack && job.stack.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                      {job.stack.map((t) => <span key={t} className="tag">{t}</span>)}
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
          <Reveal direction="up">
            <p className="section-label" style={{ marginBottom: 28 }}>Education</p>
          </Reveal>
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
                    <p style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--fg)", marginBottom: 3 }}>{edu.degree}</p>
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

        {/* Studio */}
        <div style={{ marginBottom: 56 }}>
          <Reveal direction="up">
            <p className="section-label" style={{ marginBottom: 20 }}>Studio</p>
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "24px",
            }}>
              <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>
                {studio.name}
              </h2>
              <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--green)", marginBottom: 12 }}>
                {studio.tagline}
              </p>
              <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.7, marginBottom: 16, maxWidth: 480 }}>
                {studio.description}
              </p>
              <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ fontSize: "0.78rem" }}>
                Visit {studio.name} ↗
              </a>
            </div>
          </Reveal>
        </div>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Recommend */}
        <div style={{ marginBottom: 56 }}>
          <Reveal direction="up">
            <RecommendCard />
          </Reveal>
        </div>
        <hr className="term" style={{ marginBottom: 48 }} />
        {/* Contact */}
        <div style={{ marginBottom: 16 }}>
          <p className="section-label" style={{ marginBottom: 20 }}>Contact</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.8rem", display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span style={{ color: "var(--muted)", minWidth: 72 }}>email</span>
              <ContactTrigger channel="email" className="link-btn" style={{ color: "var(--green)" }}>write an email</ContactTrigger>
            </div>
            {[
              { label: "github", value: "github.com/ijaspreetsinghh", href: SOCIAL_LINKS.github },
              { label: "linkedin", value: "linkedin.com/in/jaspreetsinghdev", href: SOCIAL_LINKS.linkedin },
            ].map((c) => (
              <div key={c.label} style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.8rem",
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
              }}>
                <span style={{ color: "var(--muted)", minWidth: 72 }}>{c.label}</span>
                <a href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ color: "var(--green)", textDecoration: "none" }}>
                  {c.value}
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

      <hr className="term" />
      <CTASection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
