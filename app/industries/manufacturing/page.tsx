import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

const relatedProjects = projects.filter((p) => ["multi-tenant-erp"].includes(p.id));
const relatedServices = services.filter((s) => ["erp-development", "business-automation", "software-development"].includes(s.id));

export const metadata: Metadata = {
  title: "Software Development for Manufacturing — ERP, Scheduling & Operations",
  description:
    "Custom ERP and operations software for manufacturing businesses. Production scheduling, inventory management, multi-location visibility, and workflow automation. Jaspreet Singh — Punjab, India.",
  keywords: ["manufacturing software development India", "ERP development Punjab", "production scheduling software", "manufacturing ERP developer", "inventory management software India"],
  alternates: { canonical: `${SITE_URL}/industries/manufacturing` },
  openGraph: {
    type: "website",
    title: "Manufacturing Software Development — Jaspreet Singh",
    description: "Custom ERP, production scheduling, and operations software for manufacturers.",
    url: "/industries/manufacturing",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Manufacturing Software" }],
  },
};

export default function ManufacturingPage() {
  return (
    <PageShell
      crumbs={[{ label: "industries", href: "/industries" }, { label: "manufacturing", href: "/industries/manufacturing" }]}
      badge="Industry"
      heading="Manufacturing"
      subheading="I've built production-grade ERP and operations software for manufacturing environments — multi-tenant, multi-location, with automated scheduling and real-time visibility."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "Manufacturing", path: "/industries/manufacturing" }])) }} />
      }
    >
      <IndustryPageBody
        problems={[
          "Production orders tracked in spreadsheets across multiple locations with no single view",
          "Manual dispatch and scheduling causing delays and production conflicts",
          "No real-time visibility into machine load, order status, or inventory levels",
          "Data not isolated between business units — cross-contamination risk",
          "Reporting done manually from exported CSVs, days after the fact",
        ]}
        whatIBuild={[
          "Multi-tenant ERP systems with full data isolation between business units",
          "Automated production scheduling engines that balance machine load and priorities",
          "Real-time order dashboards visible across all plant locations",
          "Role-based access control — operators, supervisors, and managers see different views",
          "Inventory tracking with reorder triggers and supplier integration",
          "CSV and PDF reporting, automated on schedule or on demand",
        ]}
        techApproach="I build on Next.js and PostgreSQL with Supabase for the backend — giving you Row Level Security for tenant isolation, real-time subscriptions for live dashboards, and a reliable deployment stack. GitHub Actions handles CI/CD, so deployments are tested and automated."
        relatedProjects={relatedProjects}
        relatedServices={relatedServices}
      />
    </PageShell>
  );
}

function IndustryPageBody({
  problems, whatIBuild, techApproach, relatedProjects, relatedServices,
}: {
  problems: string[];
  whatIBuild: string[];
  techApproach: string;
  relatedProjects: typeof projects;
  relatedServices: typeof services;
}) {
  return (
    <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
      <div className="service-detail-grid">
        {/* Main */}
        <div>
          <Reveal direction="up">
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Common problems</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {problems.map((p) => (
                  <div key={p} style={{
                    display: "flex", alignItems: "flex-start", gap: 12,
                    padding: "12px 16px", background: "var(--card)",
                    border: "1px solid var(--border)", borderRadius: 6,
                  }}>
                    <span style={{ color: "var(--danger)", fontSize: "0.8rem", marginTop: 1, flexShrink: 0 }}>✕</span>
                    <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{p}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={40}>
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>What I build</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {whatIBuild.map((item) => (
                  <div key={item} style={{
                    display: "flex", alignItems: "flex-start", gap: 12,
                    padding: "12px 16px", background: "rgb(var(--accent-rgb) / 0.03)",
                    border: "1px solid rgb(var(--accent-rgb) / 0.1)", borderRadius: 6,
                  }}>
                    <span style={{ color: "var(--green)", fontSize: "0.8rem", marginTop: 1, flexShrink: 0 }}>✓</span>
                    <p style={{ fontSize: "0.87rem", color: "var(--fg)", lineHeight: 1.5 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={60}>
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Technology approach</p>
              <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>{techApproach}</p>
            </div>
          </Reveal>

          {relatedProjects.length > 0 && (
            <Reveal direction="up" delay={80}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Relevant projects</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {relatedProjects.map((p) => (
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
                        <span style={{ color: "var(--muted)", flexShrink: 0 }}>↗</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Sidebar */}
        <aside>
          <Reveal direction="right" delay={100}>
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: 8, padding: "24px", position: "sticky", top: 72,
            }}>
              <p className="section-label" style={{ marginBottom: 14 }}>Related services</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {relatedServices.map((s) => (
                  <a key={s.id} href={s.href} style={{
                    fontSize: "0.84rem", color: "var(--fg-dim)",
                    textDecoration: "none", display: "flex",
                    alignItems: "center", justifyContent: "space-between",
                    padding: "8px 0", borderBottom: "1px solid var(--border)",
                  }}>
                    {s.title} <span style={{ color: "var(--green)" }}>→</span>
                  </a>
                ))}
              </div>
              <hr className="term" style={{ marginBottom: 20 }} />
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 16 }}>
                Building software for manufacturing?
              </p>
              <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Start a conversation
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
