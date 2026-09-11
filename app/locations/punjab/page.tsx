import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { services, projects, locations, SOCIAL_LINKS } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, locationPageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const location = locations.find((l) => l.id === "punjab")!;
const desc = "Full-stack developer serving businesses across Punjab — custom software, SaaS platforms, ERP systems, mobile apps, and web development. Based in Hoshiarpur, available statewide.";

export const metadata: Metadata = {
  title: "Software Developer Punjab — Custom Software, SaaS, ERP & Mobile Apps",
  description:
    "Jaspreet Singh — full-stack developer and founder serving businesses across Punjab. Custom software development, web development, SaaS platforms, ERP systems, and mobile app development.",
  keywords: [
    "software developer Punjab", "software development company Punjab", "full stack developer Punjab",
    "web development company Punjab", "ERP development Punjab", "mobile app development Punjab",
    "custom software development Punjab", "SaaS development Punjab", "business automation Punjab",
    "software developer Ludhiana", "software developer Jalandhar", "software developer Chandigarh",
    "software developer Amritsar",
  ],
  alternates: { canonical: `${SITE_URL}/locations/punjab` },
  openGraph: {
    type: "website",
    title: "Software Developer Punjab — Jaspreet Singh",
    description: "Custom software, SaaS, ERP, and mobile apps for businesses across Punjab.",
    url: "/locations/punjab",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Software Developer Punjab" }],
  },
};

export default function PunjabPage() {
  return (
    <PageShell
      crumbs={[{ label: "locations", href: "/locations" }, { label: "punjab", href: "/locations/punjab" }]}
      badge="Punjab, India"
      heading="Software development across Punjab"
      subheading={desc}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationPageSchema(SITE_URL, location, desc)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }, { name: "Punjab", path: "/locations/punjab" }])) }} />
        </>
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="service-detail-grid">
          <div>
            <Reveal direction="up">
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Who I work with in Punjab</p>
                <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8, marginBottom: 20 }}>
                  Punjab has a strong and growing base of manufacturing, agriculture, logistics, retail, and service businesses. Many of these businesses are at the stage where manual processes — spreadsheets, WhatsApp groups, paper records — are becoming a bottleneck. That&apos;s exactly the kind of problem I help solve.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Manufacturing companies in the Baddi-Nalagarh industrial belt and Ludhiana",
                    "Logistics and transport operators needing fleet management or dispatch software",
                    "Service businesses in Chandigarh, Jalandhar, and Amritsar building client portals or booking systems",
                    "Startups and entrepreneurs across Punjab building their first software product",
                    "Established businesses in any city that have outgrown generic software",
                  ].map((item) => (
                    <div key={item} style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "12px 16px", background: "var(--card)",
                      border: "1px solid var(--border)", borderRadius: 6,
                    }}>
                      <span style={{ color: "var(--green)", flexShrink: 0, marginTop: 1 }}>→</span>
                      <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={40}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Services available across Punjab</p>
                <div className="grid-2">
                  {services.map((s) => (
                    <a key={s.id} href={s.href} style={{
                      display: "block", padding: "14px 16px",
                      background: "var(--card)", border: "1px solid var(--border)",
                      borderRadius: 6, textDecoration: "none",
                    }}>
                      <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{s.title}</p>
                      <p style={{ fontSize: "0.78rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{s.shortDesc}</p>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={60}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Relevant work</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {projects.filter((p) => ["multi-tenant-erp", "sanandin-infotech", "vision-immigration"].includes(p.id)).map((p) => (
                    <a key={p.id} href={`/work/${p.id}`} className="project-card">
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                        <div>
                          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.65rem", color: "var(--green)", display: "block", marginBottom: 6 }}>{p.type}</span>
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

            <Reveal direction="up" delay={80}>
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px", marginBottom: 0 }}>
                <p className="section-label" style={{ marginBottom: 12 }}>How we work together</p>
                <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
                  Most projects run remotely — calls, async communication, GitHub, and shared project management. For businesses in Punjab, in-person meetings are available for discovery, requirements review, or demos when that&apos;s genuinely useful. I&apos;m based in Hoshiarpur and regularly travel across the state.
                </p>
              </div>
            </Reveal>
          </div>

          <aside>
            <Reveal direction="right" delay={100}>
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px", position: "sticky", top: 72 }}>
                <p className="section-label" style={{ marginBottom: 14 }}>Cities served</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                  {["Hoshiarpur", "Ludhiana", "Jalandhar", "Chandigarh", "Amritsar", "Patiala", "Mohali", "Bathinda", "Pathankot", "Phagwara"].map((c) => (
                    <span key={c} className="tag">{c}</span>
                  ))}
                </div>
                <hr className="term" style={{ marginBottom: 20 }} />
                <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }}>
                  Start a conversation
                </a>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                  {SOCIAL_LINKS.email}
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
