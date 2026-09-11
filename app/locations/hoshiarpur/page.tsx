import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { services, projects, locations, SOCIAL_LINKS } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, locationPageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const location = locations.find((l) => l.id === "hoshiarpur")!;
const desc = "Full-stack developer based in Hoshiarpur — building custom software, websites, SaaS, ERP systems, and mobile apps for businesses in Hoshiarpur and across Punjab.";

export const metadata: Metadata = {
  title: "Software Developer Hoshiarpur — Custom Software, Web & Mobile Apps",
  description:
    "Jaspreet Singh — full-stack developer and founder based in Hoshiarpur, Punjab. Custom software development, web development, SaaS, ERP, and mobile apps for businesses in Hoshiarpur and Punjab.",
  keywords: ["software developer Hoshiarpur", "web developer Hoshiarpur", "software development company Hoshiarpur", "custom software Hoshiarpur", "mobile app developer Hoshiarpur", "full stack developer Hoshiarpur Punjab"],
  alternates: { canonical: `${SITE_URL}/locations/hoshiarpur` },
  openGraph: {
    type: "website",
    title: "Software Developer Hoshiarpur — Jaspreet Singh",
    description: "Full-stack developer based in Hoshiarpur — custom software, web, SaaS, ERP, and mobile apps.",
    url: "/locations/hoshiarpur",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Software Developer Hoshiarpur" }],
  },
};

export default function HoshiarpurPage() {
  return (
    <PageShell
      crumbs={[{ label: "locations", href: "/locations" }, { label: "hoshiarpur", href: "/locations/hoshiarpur" }]}
      badge="Hoshiarpur, Punjab"
      heading="Software developer based in Hoshiarpur"
      subheading={desc}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationPageSchema(SITE_URL, location, desc)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }, { name: "Hoshiarpur", path: "/locations/hoshiarpur" }])) }} />
        </>
      }
    >
      <LocationPageBody
        cityName="Hoshiarpur"
        region="Punjab, India"
        whoIHelp={[
          "Manufacturing and production businesses in and around Hoshiarpur looking to replace manual processes with software",
          "Local businesses that want a professional web presence and inbound lead generation",
          "Startups and entrepreneurs in the region building their first product",
          "Established businesses that have outgrown spreadsheets and need custom internal tools",
          "Companies looking for a technology partner who is geographically accessible",
        ]}
        servicesAvailable={services}
        relatedProjects={projects.filter((p) => ["multi-tenant-erp", "sanandin-infotech", "vision-immigration"].includes(p.id))}
        remoteNote="Most of my projects run fully remotely — video calls, async communication, and shared tools. For clients in Hoshiarpur and the surrounding area, in-person meetings are available when genuinely useful."
        areasServed={["Hoshiarpur", "Tanda", "Garhshankar", "Mukerian", "Dasuya", "Phagwara", "Nawanshahr"]}
        contact={SOCIAL_LINKS.email}
      />
    </PageShell>
  );
}

function LocationPageBody({
  cityName, region, whoIHelp, servicesAvailable, relatedProjects, remoteNote, areasServed, contact,
}: {
  cityName: string;
  region: string;
  whoIHelp: string[];
  servicesAvailable: typeof services;
  relatedProjects: typeof projects;
  remoteNote: string;
  areasServed: string[];
  contact: string;
}) {
  return (
    <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
      <div className="service-detail-grid">
        <div>
          <Reveal direction="up">
            <div style={{ marginBottom: 48 }}>
              <p className="section-label" style={{ marginBottom: 16 }}>Who I help in {cityName}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {whoIHelp.map((item) => (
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
              <p className="section-label" style={{ marginBottom: 16 }}>Services available in {cityName}</p>
              <div className="grid-2">
                {servicesAvailable.map((s) => (
                  <a key={s.id} href={s.href} style={{
                    display: "block", padding: "14px 16px",
                    background: "var(--card)", border: "1px solid var(--border)",
                    borderRadius: 6, textDecoration: "none",
                    transition: "border-color 0.15s",
                  }}>
                    <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{s.title}</p>
                    <p style={{ fontSize: "0.78rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{s.shortDesc}</p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {relatedProjects.length > 0 && (
            <Reveal direction="up" delay={60}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Relevant work</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {relatedProjects.map((p) => (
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
          )}

          <Reveal direction="up" delay={80}>
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: 8, padding: "24px", marginBottom: 48,
            }}>
              <p className="section-label" style={{ marginBottom: 12 }}>Remote & local collaboration</p>
              <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>{remoteNote}</p>
            </div>
          </Reveal>
        </div>

        <aside>
          <Reveal direction="right" delay={100}>
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px", position: "sticky", top: 72 }}>
              <p className="section-label" style={{ marginBottom: 14 }}>Areas served</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                {areasServed.map((area) => (
                  <span key={area} className="tag">{area}</span>
                ))}
              </div>
              <hr className="term" style={{ marginBottom: 20 }} />
              <p style={{
                fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem",
                color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase",
                marginBottom: 8,
              }}>
                Location
              </p>
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", marginBottom: 20 }}>{region}</p>
              <hr className="term" style={{ marginBottom: 20 }} />
              <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }}>
                Get in touch
              </a>
              <a href={`mailto:${contact}`} className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                {contact}
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
