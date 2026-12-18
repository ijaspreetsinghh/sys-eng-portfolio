import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Metrics from "@/components/Metrics";
import { projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, softwareApplicationSchema } from "@/lib/jsonld";

export const dynamic = "force-static";
export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };
  return {
    title: `${project.name} — Case Study`,
    description: `${project.desc} Built by Jaspreet Singh. ${project.businessValue ?? ""}`.trim(),
    keywords: [...project.tags, "case study", "Jaspreet Singh", project.type, "software developer India"],
    alternates: { canonical: `${SITE_URL}/work/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | Jaspreet Singh`,
      description: project.desc,
      url: `/work/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Jaspreet Singh`,
      description: project.desc,
    },
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
          __html: safeJsonLd(
            breadcrumbSchema(SITE_URL, [
              { name: "Home", path: "/" },
              { name: "Work", path: "/work" },
              { name: project.name, path: `/work/${project.id}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(softwareApplicationSchema(SITE_URL, project)),
        }}
      />
      <Nav />

      <article className="page-wrap-prose">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: 36 }}>
          <ol style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            listStyle: "none",
            padding: 0,
            margin: 0,
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            flexWrap: "wrap",
          }}>
            <li><Link href="/" className="crumb-home">Home</Link></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><Link href="/work" className="nav-link">work</Link></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><span style={{ color: "var(--fg-dim)" }}>{project.id}</span></li>
          </ol>
        </nav>

        {/* Hero */}
        <Reveal direction="up">
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
              <span style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.68rem",
                color: "var(--green)",
                background: "rgb(var(--accent-rgb) / 0.08)",
                border: "1px solid rgb(var(--accent-rgb) / 0.2)",
                padding: "3px 10px",
                borderRadius: 4,
                letterSpacing: "0.06em",
              }}>
                {project.type}
              </span>
              {project.role && (
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.68rem",
                  color: "var(--fg-dim)",
                  background: "rgb(var(--tint-rgb) / 0.04)",
                  border: "1px solid var(--border-bright)",
                  padding: "3px 10px",
                  borderRadius: 4,
                  letterSpacing: "0.04em",
                }}>
                  {project.role}
                </span>
              )}
            </div>
            <h1 style={{
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              marginBottom: 16,
            }}>
              {project.name}
            </h1>
            <p style={{
              fontSize: "1rem",
              color: "var(--fg-dim)",
              lineHeight: 1.75,
              maxWidth: 600,
              marginBottom: 20,
            }}>
              {project.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
              {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            {project.liveUrl && project.liveUrl !== "Under NDA" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "0.78rem" }}
              >
                ↗ View Live
              </a>
            )}
          </div>
        </Reveal>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* Problem → Solution */}
        <Reveal direction="up">
          <div className="case-grid-2" style={{ marginBottom: 48 }}>
            <CaseBlock label="The Problem" icon="△">
              {project.problem}
            </CaseBlock>
            <CaseBlock label="The Solution" icon="◇">
              {project.solution}
            </CaseBlock>
          </div>
        </Reveal>

        {/* What I Built */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 48 }}>
            <SectionHeading icon="⬡" label="What I built" />
            <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>
              {project.implementation}
            </p>
          </div>
        </Reveal>

        {/* Business value */}
        {project.businessValue && (
          <Reveal direction="up" delay={60}>
            <div style={{
              background: "rgb(var(--accent-rgb) / 0.04)",
              border: "1px solid rgb(var(--accent-rgb) / 0.15)",
              borderLeft: "3px solid var(--green)",
              borderRadius: 8,
              padding: "20px 24px",
              marginBottom: 48,
            }}>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.62rem",
                color: "var(--green)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}>
                Business value
              </p>
              <p style={{ fontSize: "0.92rem", color: "var(--fg)", lineHeight: 1.75 }}>
                {project.businessValue}
              </p>
            </div>
          </Reveal>
        )}

        {/* Measured results (only when real numbers exist) */}
        <Metrics projectId={project.id} />

        {/* Outcome */}
        <Reveal direction="up" delay={60}>
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "24px 28px",
            marginBottom: 48,
          }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.62rem",
              color: "var(--muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              Outcome
            </p>
            <p style={{ fontSize: "0.92rem", color: "var(--fg)", lineHeight: 1.8 }}>
              {project.outcome}
            </p>
          </div>
        </Reveal>

        {/* Deployment + CI/CD */}
        {(project.deployment || project.cicd) && (
          <Reveal direction="up" delay={60}>
            <div style={{ marginBottom: 48 }}>
              <SectionHeading icon="↗" label="Deployment" />
              <div className="grid-2">
                {project.deployment && (
                  <DeployCard label="Infrastructure" value={project.deployment} />
                )}
                {project.cicd && (
                  <DeployCard label="CI / CD" value={project.cicd} />
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* Future Scope */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 48 }}>
            <SectionHeading icon="→" label="Future scope" />
            <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>
              {project.futureScope}
            </p>
          </div>
        </Reveal>

        <hr className="term" style={{ margin: "0 0 40px" }} />

        {/* Prev / Next */}
        <Reveal direction="up">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
            {prev
              ? <a href={`/work/${prev.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>← {prev.name}</a>
              : <span />}
            {next && (
              <a href={`/work/${next.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>{next.name} →</a>
            )}
          </div>
        </Reveal>
      </article>

      <hr className="term" />
      <CTASection />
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
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.75rem",
        color: "var(--green)",
        background: "rgb(var(--accent-rgb) / 0.08)",
        border: "1px solid rgb(var(--accent-rgb) / 0.15)",
        width: 28,
        height: 28,
        borderRadius: 6,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}>
        {icon}
      </span>
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.01em" }}>
        {label}
      </h2>
    </div>
  );
}

function CaseBlock({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 8,
      padding: "24px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.7rem",
          color: "var(--green)",
          background: "rgb(var(--accent-rgb) / 0.08)",
          border: "1px solid rgb(var(--accent-rgb) / 0.15)",
          width: 24,
          height: 24,
          borderRadius: 5,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          {icon}
        </span>
        <p style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.62rem",
          color: "var(--green)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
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
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 8,
      padding: "16px 20px",
    }}>
      <p style={{
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.62rem",
        color: "var(--green)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        marginBottom: 6,
      }}>
        {label}
      </p>
      <p style={{ fontSize: "0.85rem", color: "var(--fg)", lineHeight: 1.6 }}>{value}</p>
    </div>
  );
}
