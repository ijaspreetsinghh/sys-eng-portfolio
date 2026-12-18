import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

const relatedProjects = projects.filter((p) => ["traineasy", "traineasy-mobile"].includes(p.id));
const relatedServices = services.filter((s) => ["saas-development", "mobile-app-development"].includes(s.id));

export const metadata: Metadata = {
  title: "Software Development for Fitness & Wellness — Gym Management & Coaching Platforms",
  description:
    "Fitness platform and gym management software by Jaspreet Singh — coaching dashboards, member tracking, mobile apps, and membership management. India and worldwide.",
  keywords: ["fitness software development", "gym management software India", "fitness app developer", "coaching platform developer", "fitness SaaS development India"],
  alternates: { canonical: `${SITE_URL}/industries/fitness` },
  openGraph: {
    type: "website",
    title: "Fitness & Wellness Software — Jaspreet Singh",
    description: "Gym management, coaching platforms, and fitness mobile apps.",
    url: "/industries/fitness",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Fitness Software" }],
  },
};

export default function FitnessPage() {
  return (
    <PageShell
      crumbs={[{ label: "industries", href: "/industries" }, { label: "fitness", href: "/industries/fitness" }]}
      badge="Industry"
      heading="Fitness & Wellness"
      subheading="I've built two production fitness products — a web-based coaching platform and a Play Store mobile app — both in active use by real coaches and members."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "Fitness", path: "/industries/fitness" }])) }} />
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="service-detail-grid">
          <div>
            <Reveal direction="up">
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Common problems</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Coaches managing clients across WhatsApp, spreadsheets, and multiple apps with no single view",
                    "No way for clients to track progress over time and see historical data",
                    "Gym owners manually managing memberships, plans, and payments without software",
                    "Trainers spending hours on admin instead of coaching",
                    "No branded app — relying on generic third-party tools",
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
                <p className="section-label" style={{ marginBottom: 16 }}>What I build</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Coaching dashboards where trainers manage all clients in one place",
                    "Client-facing apps for tracking workouts, meals, measurements, and progress",
                    "Membership management with subscription billing and plan assignment",
                    "PWA and native mobile app options — no App Store required for web delivery",
                    "In-app messaging and plan sharing between coach and client",
                    "Historical progress charts and body measurement tracking",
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
