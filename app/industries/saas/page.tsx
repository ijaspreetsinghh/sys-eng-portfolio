import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

const relatedProjects = projects.filter((p) => ["bookdrive", "petspos", "traineasy"].includes(p.id));
const relatedServices = services.filter((s) => ["saas-development", "ai-development", "web-development"].includes(s.id));

export const metadata: Metadata = {
  title: "SaaS & Software Product Development — Multi-Tenant Platforms & AI Features",
  description:
    "SaaS product development by Jaspreet Singh — multi-tenant architecture, AI features, billing, and production-grade engineering for software products. India and worldwide.",
  keywords: ["SaaS development India", "software product development", "multi-tenant SaaS developer", "AI SaaS development India", "SaaS product engineer"],
  alternates: { canonical: `${SITE_URL}/industries/saas` },
  openGraph: {
    type: "website",
    title: "SaaS & Software Products — Jaspreet Singh",
    description: "Multi-tenant SaaS architecture, AI features, billing, and product engineering.",
    url: "/industries/saas",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "SaaS Development" }],
  },
};

export default function SaaSIndustryPage() {
  return (
    <PageShell
      crumbs={[{ label: "industries", href: "/industries" }, { label: "saas", href: "/industries/saas" }]}
      badge="Industry"
      heading="SaaS & Software Products"
      subheading="I've built multiple SaaS products end-to-end — from the data architecture and multi-tenancy decisions, through development and deployment, to AI feature integration."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "SaaS", path: "/industries/saas" }])) }} />
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="service-detail-grid">
          <div>
            <Reveal direction="up">
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Common challenges</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Multi-tenancy decisions made incorrectly at the start are expensive to fix later",
                    "Data isolation between customers not enforced at the database level — a security risk",
                    "Authentication and role-based access bolted on rather than designed in",
                    "AI features added as a checkbox rather than solving a specific, measurable problem",
                    "Scaling infrastructure chosen for today, not for 10x growth",
                  ].map((p) => (
                    <div key={p} style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "12px 16px", background: "var(--card)",
                      border: "1px solid var(--border)", borderRadius: 6,
                    }}>
                      <span style={{ color: "var(--danger)", flexShrink: 0, marginTop: 1 }}>✕</span>
                      <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{p}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={40}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>What I bring</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Multi-tenancy designed correctly at the data layer using Row Level Security",
                    "Authentication with role-based access control built into the schema from day one",
                    "AI integration where it solves a real problem — not as decoration",
                    "Subscription billing with Stripe, metered usage, and customer portal",
                    "Scalable cloud architecture on Vercel and Supabase — grows with your product",
                    "Admin dashboards, analytics, and feature flagging built in",
                  ].map((item) => (
                    <div key={item} style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "12px 16px", background: "rgb(var(--accent-rgb) / 0.03)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.1)", borderRadius: 6,
                    }}>
                      <span style={{ color: "var(--green)", flexShrink: 0, marginTop: 1 }}>✓</span>
                      <p style={{ fontSize: "0.87rem", color: "var(--fg)", lineHeight: 1.5 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {relatedProjects.length > 0 && (
              <Reveal direction="up" delay={60}>
                <div>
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

          <aside>
            <Reveal direction="right" delay={100}>
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px", position: "sticky", top: 72 }}>
                <p className="section-label" style={{ marginBottom: 14 }}>Related services</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                  {relatedServices.map((s) => (
                    <a key={s.id} href={s.href} style={{ fontSize: "0.84rem", color: "var(--fg-dim)", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                      {s.title} <span style={{ color: "var(--green)" }}>→</span>
                    </a>
                  ))}
                </div>
                <hr className="term" style={{ marginBottom: 20 }} />
                <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Start a conversation
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
