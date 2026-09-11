import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { studio, about, projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, organizationSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: `${studio.name} — Technology Studio founded by Jaspreet Singh`,
  description:
    `${studio.name} is the technology studio founded by ${about.name}. We partner with businesses to design, build, and evolve digital products and custom software.`,
  alternates: { canonical: `${SITE_URL}/studio` },
  openGraph: {
    type: "website",
    title: `${studio.name} — Technology Studio`,
    description: studio.description,
    url: "/studio",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: `${studio.name}` }],
  },
};

export default function StudioPage() {
  return (
    <PageShell
      crumbs={[{ label: "studio", href: "/studio" }]}
      badge="Studio"
      heading={studio.name}
      subheading={studio.description}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema(SITE_URL)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Studio", path: "/studio" }])) }} />
        </>
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>

        {/* Personal ↔ Studio distinction */}
        <Reveal direction="up">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginBottom: 56,
          }} className="studio-distinction-grid">
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "28px",
            }}>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.62rem",
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}>
                Personal brand
              </p>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--fg)", marginBottom: 8 }}>
                {about.name}
              </h2>
              <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--green)", marginBottom: 12 }}>
                Full-Stack Developer · Founder
              </p>
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>
                Individual portfolio — showcasing the developer behind the work. Suitable for recruiters,
                engineering teams, and businesses who want to understand Jaspreet&apos;s technical background
                and the work he&apos;s shipped personally.
              </p>
              <a href="/" className="btn-secondary" style={{ marginTop: 16, fontSize: "0.75rem" }}>
                Personal site →
              </a>
            </div>

            <div style={{
              background: "rgba(0,255,136,0.04)",
              border: "1px solid rgba(0,255,136,0.2)",
              borderRadius: 8,
              padding: "28px",
            }}>
              <p style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.62rem",
                color: "var(--green)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}>
                Studio / company
              </p>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--fg)", marginBottom: 8 }}>
                {studio.name}
              </h2>
              <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--green)", marginBottom: 12 }}>
                Technology Studio
              </p>
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>
                The studio entity — for businesses seeking a technology partner relationship, longer-term
                engagements, or projects that benefit from a structured company engagement rather than a
                freelance arrangement.
              </p>
              <a
                href={studio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ marginTop: 16, fontSize: "0.75rem" }}
              >
                Visit {studio.name} ↗
              </a>
            </div>
          </div>
        </Reveal>

        {/* What the studio does */}
        <Reveal direction="up" delay={40}>
          <div style={{ marginBottom: 56 }}>
            <p className="section-label" style={{ marginBottom: 16 }}>What {studio.name} does</p>
            <div className="grid-auto-280">
              {[
                {
                  icon: "◈",
                  title: "Product Engineering",
                  desc: "Designing and building digital products end-to-end — from architecture through to production deployment.",
                },
                {
                  icon: "⬡",
                  title: "Custom Software",
                  desc: "ERP systems, internal tools, SaaS platforms, and business automation built around specific operational requirements.",
                },
                {
                  icon: "△",
                  title: "Technology Partnerships",
                  desc: "Long-term technology partner relationships for businesses that need ongoing development, maintenance, and evolution of their software.",
                },
                {
                  icon: "✦",
                  title: "AI Integration",
                  desc: "Practical AI features — document processing, intelligent automation, LLM-backed workflows — integrated into real products.",
                },
              ].map((item) => (
                <div key={item.title} className="card" style={{ padding: "22px" }}>
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    color: "var(--green)",
                    background: "rgba(0,255,136,0.08)",
                    border: "1px solid rgba(0,255,136,0.15)",
                    width: 32, height: 32, borderRadius: 7,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 14,
                  }}>
                    {item.icon}
                  </span>
                  <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>{item.title}</p>
                  <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Sample work from the studio */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 56 }}>
            <p className="section-label" style={{ marginBottom: 16 }}>Work built through the studio</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {projects.filter((p) => ["multi-tenant-erp", "uk-driving-saas"].includes(p.id)).map((p) => (
                <a key={p.id} href={`/work/${p.id}`} className="project-card">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.65rem", color: "var(--green)", display: "block", marginBottom: 6 }}>{p.type}</span>
                      <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{p.name}</h3>
                      <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.55, marginBottom: 10 }}>{p.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                        {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                    <span style={{ color: "var(--muted)", flexShrink: 0, marginTop: 2 }}>↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CTA to studio website */}
        <Reveal direction="up" delay={80}>
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "36px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            flexWrap: "wrap",
          }}>
            <div>
              <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--fg)", marginBottom: 6 }}>
                Interested in working with {studio.name}?
              </h2>
              <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)" }}>
                Visit the studio website for company information and engagement details.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit {studio.name} ↗
              </a>
              <a href="/contact" className="btn-secondary">
                Contact Jaspreet
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
