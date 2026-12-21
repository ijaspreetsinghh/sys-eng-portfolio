import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import RecommendCard from "@/components/RecommendCard";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "web-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "Web Development — Business Websites, Portals & Web Apps",
  description:
    "Professional web development by Jaspreet Singh — Next.js, TypeScript, and Tailwind. Fast, accessible, SEO-optimised websites and web applications for businesses in India and worldwide.",
  keywords: ["web development India", "Next.js developer", "business website development", "web app developer Punjab", "custom website developer Hoshiarpur"],
  alternates: { canonical: `${SITE_URL}/services/web-development` },
  openGraph: {
    images: ["/services/opengraph-image"],
    type: "website",
    title: "Web Development Services — Jaspreet Singh",
    description: "Fast, accessible, production-ready websites and web applications. Next.js, TypeScript, Tailwind CSS.",
    url: "/services/web-development",
  },
};

export default function WebDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "web-development", href: "/services/web-development" }]}
      badge="Service"
      heading={svc.title}
      subheading={svc.fullDesc}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(servicePageSchema(SITE_URL, svc)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: svc.title, path: svc.href }])) }} />
        </>
      }
    >
      <ServicePageBody svc={svc} relatedProjects={relatedProjects} />
    </PageShell>
  );
}

function ServicePageBody({ svc, relatedProjects }: { svc: typeof services[number]; relatedProjects: typeof projects }) {
  return (
    <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
      <div className="service-detail-grid">
        {/* Main */}
        <div>
          <Reveal direction="up">
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Capabilities</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {svc.capabilities.map((c) => (
                  <div key={c} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: "14px 16px",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                  }}>
                    <span style={{ color: "var(--green)", fontSize: "0.8rem", marginTop: 1, flexShrink: 0 }}>✓</span>
                    <p style={{ fontSize: "0.88rem", color: "var(--fg)", lineHeight: 1.5 }}>{c}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {relatedProjects.length > 0 && (
            <Reveal direction="up" delay={60}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Related work</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {relatedProjects.map((p) => (
                    <a key={p.id} href={`/work/${p.id}`} className="project-card">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                        <div>
                          <p style={{
                            fontFamily: "var(--font-geist-mono)",
                            fontSize: "0.65rem",
                            color: "var(--green)",
                            marginBottom: 6,
                            letterSpacing: "0.04em",
                          }}>
                            {p.type}
                          </p>
                          <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{p.name}</h3>
                          <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.55 }}>{p.desc}</p>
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
          <Reveal direction="right" delay={80}>
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "24px",
              marginBottom: 20,
              position: "sticky",
              top: 72,
            }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Tech stack</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                {svc.stack.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <hr className="term" style={{ marginBottom: 20 }} />
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 20 }}>
                Ready to discuss your project?
              </p>
              <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Start a conversation
              </a>
              <a href="/services" className="btn-secondary" style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
                ← All services
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
      <div style={{ marginTop: 32 }}>
        <RecommendCard />
      </div>
    </div>
  );
}
