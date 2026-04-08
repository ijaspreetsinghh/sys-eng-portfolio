import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

export const dynamic = "force-static";
export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };
  return {
    title: `${project.name} — Case Study`,
    description: `${project.desc} Built by Jaspreet Singh.`,
    keywords: [...project.tags, "case study", "Jaspreet Singh", project.type],
    alternates: { canonical: `${SITE_URL}/projects/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | Jaspreet Singh`,
      description: project.desc,
      url: `/projects/${slug}`,
      images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Jaspreet Singh`,
      description: project.desc,
      images: [`${SITE_URL}/jaspreetsingh.jpeg`],
    },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.id === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(breadcrumbSchema(SITE_URL, [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.name, path: `/projects/${project.id}` },
          ])),
        }}
      />
      <Nav />

      <article className="page-wrap-prose">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: 36 }}>
          <ol style={{
            display: "flex", alignItems: "center", gap: 6,
            listStyle: "none", padding: 0, margin: 0,
            fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem",
          }}>
            <li><a href="/" className="nav-link" style={{ color: "var(--green)" }}>~/</a></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><a href="/projects" className="nav-link">projects</a></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><span style={{ color: "var(--fg-dim)" }}>{project.id}</span></li>
          </ol>
        </nav>

        {/* Hero */}
        <Reveal direction="up">
          <div style={{ marginBottom: 48 }}>
            <span style={{
              fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem",
              color: "var(--green)", background: "rgba(0,255,136,0.08)",
              border: "1px solid rgba(0,255,136,0.2)", padding: "3px 10px",
              borderRadius: 4, letterSpacing: "0.06em",
              display: "inline-block", marginBottom: 16,
            }}>
              {project.type}
            </span>
            <h1 style={{
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700,
              color: "var(--fg)", letterSpacing: "-0.03em",
              lineHeight: 1.15, marginBottom: 16,
            }}>
              {project.name}
            </h1>
            <p style={{ fontSize: "1rem", color: "var(--fg-dim)", lineHeight: 1.75, maxWidth: 600, marginBottom: 20 }}>
              {project.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: project.liveUrl ? 16 : 0 }}>
              {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            {project.liveUrl && (
              <div style={{ marginTop: 16 }}>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="btn-primary" style={{ fontSize: "0.78rem" }}>
                  ↗ View Live
                </a>
              </div>
            )}
          </div>
        </Reveal>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Problem → Solution */}
        <Reveal direction="up">
          <div className="case-grid-2" style={{ marginBottom: 48 }}>
            <Block label="The Problem" icon="△">
              {project.problem}
            </Block>
            <Block label="The Solution" icon="◇">
              {project.solution}
            </Block>
          </div>
        </Reveal>

        {/* What I Built */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 48 }}>
            <SectionHeading icon="⬡" label="What I Built" />
            <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>
              {project.implementation}
            </p>
          </div>
        </Reveal>

        {/* Outcome */}
        <Reveal direction="up" delay={60}>
          <div style={{
            background: "rgba(0,255,136,0.04)",
            border: "1px solid rgba(0,255,136,0.15)",
            borderLeft: "3px solid var(--green)",
            borderRadius: 8, padding: "24px 28px", marginBottom: 48,
          }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem",
              color: "var(--green)", letterSpacing: "0.12em",
              textTransform: "uppercase", marginBottom: 10,
            }}>
              Outcome
            </p>
            <p style={{ fontSize: "0.92rem", color: "var(--fg)", lineHeight: 1.8 }}>
              {project.outcome}
            </p>
          </div>
        </Reveal>

        {/* Future Scope */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 48 }}>
            <SectionHeading icon="→" label="Future Scope" />
            <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>
              {project.futureScope}
            </p>
          </div>
        </Reveal>

        <hr className="term" style={{ margin: "0 0 36px" }} />

        {/* Prev / Next */}
        <Reveal direction="up">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
            {prev
              ? <a href={`/projects/${prev.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>← {prev.name}</a>
              : <span />}
            {next && (
              <a href={`/projects/${next.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>{next.name} →</a>
            )}
          </div>
        </Reveal>

      </article>

      <hr className="term" />
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}

/* ── Sub-components ── */

function SectionHeading({ icon, label }: { icon: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
      <span style={{
        fontFamily: "var(--font-geist-mono)", fontSize: "0.75rem",
        color: "var(--green)", background: "rgba(0,255,136,0.08)",
        border: "1px solid rgba(0,255,136,0.15)",
        width: 28, height: 28, borderRadius: 6,
        display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        {icon}
      </span>
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.01em" }}>
        {label}
      </h2>
    </div>
  );
}

function Block({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "24px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{
          fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem",
          color: "var(--green)", background: "rgba(0,255,136,0.08)",
          border: "1px solid rgba(0,255,136,0.15)",
          width: 24, height: 24, borderRadius: 5,
          display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          {icon}
        </span>
        <p style={{
          fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem",
          color: "var(--green)", letterSpacing: "0.12em", textTransform: "uppercase",
        }}>
          {label}
        </p>
      </div>
      <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
        {children}
      </p>
    </div>
  );
}

function DeployCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "16px 20px",
    }}>
      <p style={{
        fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem",
        color: "var(--green)", letterSpacing: "0.12em",
        textTransform: "uppercase", marginBottom: 6,
      }}>
        {label}
      </p>
      <p style={{ fontSize: "0.85rem", color: "var(--fg)", lineHeight: 1.6 }}>{value}</p>
    </div>
  );
}
