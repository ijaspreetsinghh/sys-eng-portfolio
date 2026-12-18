import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

const relatedProjects = projects.filter((p) => ["urban-route-nemt"].includes(p.id));
const relatedServices = services.filter((s) => ["mobile-app-development", "software-development"].includes(s.id));

export const metadata: Metadata = {
  title: "Software Development for Logistics & Transport — Fleet Management & Dispatch",
  description:
    "Fleet management, real-time tracking, and dispatch software for logistics and transport businesses. Cross-platform mobile apps for drivers, admins, and passengers. Jaspreet Singh.",
  keywords: ["logistics software development India", "fleet management software", "transport management system developer", "dispatch software developer", "real-time tracking app developer India"],
  alternates: { canonical: `${SITE_URL}/industries/logistics` },
  openGraph: {
    type: "website",
    title: "Logistics & Transport Software — Jaspreet Singh",
    description: "Fleet management, real-time tracking, and dispatch software for logistics businesses.",
    url: "/industries/logistics",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Logistics Software" }],
  },
};

export default function LogisticsPage() {
  return (
    <PageShell
      crumbs={[{ label: "industries", href: "/industries" }, { label: "logistics", href: "/industries/logistics" }]}
      badge="Industry"
      heading="Logistics & Transport"
      subheading="I've built a complete fleet management suite for non-emergency medical transport — real-time tracking, driver apps, passenger booking, and admin dispatch — deployed across web, iOS, and Android."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: "Logistics", path: "/industries/logistics" }])) }} />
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
                    "Dispatch managed by phone calls — no live tracking, no audit trail",
                    "Drivers have no digital tool for trip management or navigation guidance",
                    "Passengers can't self-book or track their ride in real time",
                    "No visibility into fleet location or trip status for operations managers",
                    "Missed pickups and communication failures between drivers and passengers",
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
                    "Cross-platform driver, passenger, and admin apps from a single codebase",
                    "Real-time ride and location sync across all three apps",
                    "Self-service booking and live ride tracking for passengers",
                    "Fleet overview dashboard for dispatchers and operations managers",
                    "Battery-optimised location updates — adaptive frequency based on motion state",
                    "Trip lifecycle management from booking through completion",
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
