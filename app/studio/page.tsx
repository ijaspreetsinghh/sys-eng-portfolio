import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { studio, about, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, organizationSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: `${studio.name} — Packaging Technology Company`,
  description:
    `${studio.name} is a packaging technology company founded by ${about.name}, building a full enterprise network connecting packaging customers, manufacturers, and auditors — with software tools to automate every layer of the supply chain.`,
  alternates: { canonical: `${SITE_URL}/studio` },
  openGraph: {
    type: "website",
    title: `${studio.name} — Packaging Technology`,
    description: studio.description,
    url: "/studio",
    images: [{ url: `${SITE_URL}/jaspreetsingh.png`, width: 800, height: 800, alt: `${studio.name}` }],
  },
};

const studioProducts = [
  {
    name: "LoopPack",
    tagline: "Packaging Enterprise Network",
    desc: "B2B marketplace connecting packaging customers, manufacturers, and auditors. Customer portal for procurement, proof approvals, and reorder history. Sustainability and CO2/emissions traceability built in.",
    url: studio.looppackUrl,
    icon: "⬡",
    status: "Live — onboarding pilot vendors",
  },
  {
    name: "ProofCheck",
    tagline: "Automated Pre-Press Verification",
    desc: "Standalone software that automates artwork verification for packaging manufacturers — checking text, colour, barcodes, and regulatory copy before the plate is made. Eliminates costly reprints.",
    url: studio.proofcheckUrl,
    icon: "◈",
    status: "In active development",
  },
  {
    name: "Ink Kitchen",
    tagline: "Ink & Waste Management",
    desc: "Ink management software for packaging manufacturers — tracking ink usage, waste, and cost per job. Reduces material waste and gives manufacturers real visibility into production costs.",
    url: null,
    icon: "△",
    status: "In active development",
  },
];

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
      <div className="page-body-wrap">

        {/* The problem Qooper Labs solves */}
        <Reveal direction="up">
          <div style={{ marginBottom: 40 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>The problem</p>
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "24px",
            }}>
              {studio.extendedDescription.map((para, i) => (
                <p key={i} style={{
                  fontSize: "0.88rem",
                  color: "var(--fg-dim)",
                  lineHeight: 1.8,
                  marginBottom: i < studio.extendedDescription.length - 1 ? 14 : 0,
                }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Products */}
        <Reveal direction="up" delay={40}>
          <div style={{ marginBottom: 40 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Products</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {studioProducts.map((product) => (
                <div key={product.name} style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  padding: "22px 24px",
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "0 20px",
                  alignItems: "start",
                }} className="studio-product-row">
                  {/* Icon */}
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    color: "var(--green)",
                    background: "rgb(var(--accent-rgb) / 0.08)",
                    border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                    width: 36, height: 36, borderRadius: 8,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "0.9rem",
                  }}>
                    {product.icon}
                  </span>

                  {/* Content */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
                      <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--fg)" }}>
                        {product.name}
                      </p>
                      <span style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.62rem",
                        color: "var(--muted)",
                        letterSpacing: "0.06em",
                      }}>
                        — {product.tagline}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 8 }}>
                      {product.desc}
                    </p>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.62rem",
                      color: product.status.startsWith("Live") ? "var(--green)" : "var(--muted)",
                      background: product.status.startsWith("Live") ? "rgb(var(--accent-rgb) / 0.08)" : "rgb(var(--tint-rgb) / 0.04)",
                      border: `1px solid ${product.status.startsWith("Live") ? "rgb(var(--accent-rgb) / 0.2)" : "var(--border-bright)"}`,
                      padding: "2px 8px",
                      borderRadius: 4,
                      letterSpacing: "0.04em",
                    }}>
                      {product.status}
                    </span>
                  </div>

                  {/* Link */}
                  {product.url && (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ fontSize: "0.72rem", padding: "6px 12px", minHeight: 32, whiteSpace: "nowrap" }}
                    >
                      Visit ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Personal ↔ Studio distinction */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 40 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Brand distinction</p>
            <div className="grid-2">
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "22px" }}>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
                  Personal
                </p>
                <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{about.name}</p>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--green)", marginBottom: 10 }}>AI Engineer · Founder</p>
                <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 14 }}>
                  The individual developer behind the work. For recruiters, engineering teams, and businesses who want to hire Jaspreet directly.
                </p>
                <Link href="/" className="btn-secondary" style={{ fontSize: "0.72rem", padding: "6px 14px", minHeight: 32 }}>Personal site →</Link>
              </div>
              <div style={{ background: "rgb(var(--accent-rgb) / 0.03)", border: "1px solid rgb(var(--accent-rgb) / 0.15)", borderRadius: 8, padding: "22px" }}>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", color: "var(--green)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
                  Company
                </p>
                <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{studio.name}</p>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--green)", marginBottom: 10 }}>{studio.tagline}</p>
                <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 14 }}>
                  The company building the packaging industry platform. Separate brand, separate product roadmap.
                </p>
                <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.72rem", padding: "6px 14px", minHeight: 32 }}>
                  Visit {studio.name} ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Other work built through the studio */}
        <Reveal direction="up" delay={80}>
          <div style={{ marginBottom: 40 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Other work under {studio.name}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {projects.filter((p) => ["multi-tenant-erp", "bookdrive"].includes(p.id)).map((p) => (
                <a key={p.id} href={`/work/${p.id}`} className="project-card">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.65rem", color: "var(--green)", display: "block", marginBottom: 5 }}>{p.type}</span>
                      <h3 style={{ fontSize: "0.93rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{p.name}</h3>
                      <p style={{ fontSize: "0.81rem", color: "var(--fg-dim)", lineHeight: 1.55, marginBottom: 8 }}>{p.desc}</p>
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

        {/* CTA */}
        <Reveal direction="up" delay={100}>
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
          }}>
            <div>
              <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--fg)", marginBottom: 4 }}>
                Interested in {studio.name}?
              </p>
              <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)" }}>
                Visit the company website or get in touch directly.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit {studio.name} ↗
              </a>
              <a href="/contact" className="btn-secondary">Contact Jaspreet</a>
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
