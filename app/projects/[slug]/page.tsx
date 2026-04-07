import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
import { safeJsonLd, softwareApplicationSchema, breadcrumbSchema } from "@/lib/jsonld";

export const dynamic = "force-static";
export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) {
    return { title: "Project Not Found", robots: { index: false } };
  }
  return {
    title: `${project.name} — Case Study`,
    description: `${project.desc} Built by Jaspreet Singh — full-stack systems engineer specializing in ${project.tags.slice(0, 3).join(", ")}.`,
    keywords: [
      ...project.tags,
      "case study",
      "full-stack project",
      "Jaspreet Singh",
      project.type,
    ],
    alternates: { canonical: `${SITE_URL}/projects/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | Jaspreet Singh`,
      description: project.desc,
      url: `/projects/${slug}`,
      images: [
        {
          url: `${SITE_URL}/jaspreetsingh.jpeg`,
          width: 800,
          height: 800,
          alt: project.name,
        },
      ],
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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(softwareApplicationSchema(SITE_URL, project)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbSchema(SITE_URL, [
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: project.name, path: `/projects/${project.id}` },
            ])
          ),
        }}
      />
      <Nav />

      <article className="page-wrap-prose">

        {/* ── Breadcrumb ── */}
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
          }}>
            <li><a href="/" className="nav-link" style={{ color: "var(--green)" }}>~/</a></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><a href="/projects" className="nav-link">projects</a></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><span style={{ color: "var(--fg-dim)" }}>{project.id}</span></li>
          </ol>
        </nav>

        {/* ── Hero block ── */}
        <Reveal direction="up">
        <div style={{ marginBottom: 48 }}>
          <span style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.68rem",
            color: "var(--green)",
            background: "rgba(0,255,136,0.08)",
            border: "1px solid rgba(0,255,136,0.2)",
            padding: "3px 10px",
            borderRadius: 4,
            letterSpacing: "0.06em",
            display: "inline-block",
            marginBottom: 16,
          }}>
            {project.type}
          </span>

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

          <p style={{ fontSize: "1rem", color: "var(--fg-dim)", lineHeight: 1.75, maxWidth: 600, marginBottom: 20 }}>
            {project.desc}
          </p>

          {/* Tags inline under title */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: project.liveUrl ? 16 : 0 }}>
            {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>

          {project.liveUrl && (
            <div style={{ marginTop: 16 }}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "0.78rem" }}
              >
                ↗ Live Demo
              </a>
            </div>
          )}
        </div>
        </Reveal>

        <hr className="term" style={{ marginBottom: 48 }} />

        {/* ── Problem + Solution side by side ── */}
        <Reveal direction="up">
        <div className="case-grid-2">
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "24px",
          }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              color: "var(--green)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              Problem
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
              {project.problem}
            </p>
          </div>

          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "24px",
          }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              color: "var(--green)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              Solution
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
              {project.solution}
            </p>
          </div>
        </div>
        </Reveal>

        {/* ── System Architecture ── */}
        <Reveal direction="up" delay={60}>
        <div style={{ marginBottom: 48 }}>
          <SectionHeading icon="⬡" label="System Architecture" />
          <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.75, marginBottom: 16 }}>
            {project.architecture}
          </p>
          {/* ASCII diagram card */}
          <div style={{
            background: "#0d0d0d",
            border: "1px solid var(--border)",
            borderLeft: "3px solid var(--green)",
            borderRadius: 8,
            padding: "20px 24px",
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.75rem",
            lineHeight: 2,
            color: "var(--fg-dim)",
          }}>
            <p style={{ color: "var(--green)", marginBottom: 8, fontSize: "0.68rem", letterSpacing: "0.08em" }}>
              # system diagram
            </p>
            {project.diagram.map((line, i) => (
              <p key={i} style={line.highlight ? { color: "var(--fg)" } : {}}>
                {line.text}
              </p>
            ))}
          </div>
        </div>
        </Reveal>

        {/* ── DevOps & Deployment ── */}
        <Reveal direction="up" delay={60}>
        <div style={{ marginBottom: 48 }}>
          <SectionHeading icon="↯" label="DevOps & Deployment" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
            <DeployCard label="Deployment" value={project.deployment} />
            <DeployCard label="CI/CD" value={project.cicd} />
          </div>
        </div>
        </Reveal>

        {/* ── Challenges + Learnings ── */}
        <Reveal direction="up" delay={60}>
        <div className="case-grid-2">
          <div>
            <SectionHeading icon="△" label="Challenges" />
            <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
              {project.challenges}
            </p>
          </div>
          <div>
            <SectionHeading icon="◇" label="Key Learnings" />
            <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
              {project.learnings}
            </p>
          </div>
        </div>
        </Reveal>

        <hr className="term" style={{ margin: "48px 0 36px" }} />

        {/* ── Prev / Next ── */}
        <Reveal direction="up">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          {prev ? (
            <a href={`/projects/${prev.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>
              ← {prev.name}
            </a>
          ) : <span />}
          {next && (
            <a href={`/projects/${next.id}`} className="btn-secondary" style={{ fontSize: "0.75rem" }}>
              {next.name} →
            </a>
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
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.75rem",
        color: "var(--green)",
        background: "rgba(0,255,136,0.08)",
        border: "1px solid rgba(0,255,136,0.15)",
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
        fontSize: "0.65rem",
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


