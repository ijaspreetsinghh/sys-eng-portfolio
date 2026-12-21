import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { services, projects, locations } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, locationPageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const location = locations.find((l) => l.id === "india")!;
const desc = "Full-stack developer available for remote software development projects across India — custom software, SaaS platforms, ERP systems, mobile apps, AI development, and web development.";

export const metadata: Metadata = {
  title: "AI Engineer & Software Developer India — AI, SaaS, ERP & Mobile",
  description:
    "Jaspreet Singh — AI Engineer and full-stack developer available remotely across India. AI and ML integration, AI product stabilisation, SaaS platforms, ERP systems, mobile apps, and business automation.",
  keywords: [
    "AI Engineer India", "AI developer India", "hire AI engineer India", "LLM developer India",
    "software developer India", "software development company India", "full stack developer India",
    "SaaS development India", "ERP development India", "AI development India",
    "mobile app development India", "custom software development India",
    "remote software developer India", "business automation India", "web developer India",
  ],
  alternates: { canonical: `${SITE_URL}/locations/india` },
  openGraph: {
    images: ["/opengraph-image"],
    type: "website",
    title: "Software Developer India — Jaspreet Singh",
    description: "Full-stack developer available remotely across India — SaaS, ERP, AI, mobile apps, and business software.",
    url: "/locations/india",
  },
};

export default function IndiaPage() {
  return (
    <PageShell
      crumbs={[{ label: "locations", href: "/locations" }, { label: "india", href: "/locations/india" }]}
      badge="India — Remote"
      heading="Software development across India"
      subheading={desc}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(locationPageSchema(SITE_URL, location, desc)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }, { name: "India", path: "/locations/india" }])) }} />
        </>
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="service-detail-grid">
          <div>
            <Reveal direction="up">
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>Working with businesses across India</p>
                <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8, marginBottom: 20 }}>
                  I work remotely with businesses across India — from early-stage startups in Bangalore and Mumbai, to established manufacturers and logistics companies in tier-2 cities. Remote collaboration is the default, and it works well for most software projects.
                </p>
                <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>
                  What makes working with me different from a larger agency or offshore team: you work directly with the developer who architects and builds the system, not a project manager who relays your requirements. That means faster decisions, no information loss, and accountability for the outcome.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={40}>
              <div style={{ marginBottom: 48 }}>
                <p className="section-label" style={{ marginBottom: 16 }}>What I build for Indian businesses</p>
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
                  {projects.slice(0, 5).map((p) => (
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
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px" }}>
                <p className="section-label" style={{ marginBottom: 12 }}>Working across timezones</p>
                <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.75 }}>
                  Based in IST — aligned with Indian business hours by default. For international clients, I maintain overlap windows for calls and async communication for everything else. I also work with clients in the UK, US, and Europe regularly.
                </p>
              </div>
            </Reveal>
          </div>

          <aside>
            <Reveal direction="right" delay={100}>
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px", position: "sticky", top: 72 }}>
                <p className="section-label" style={{ marginBottom: 14 }}>Availability</p>
                <div style={{ marginBottom: 20 }}>
                  {[
                    { label: "Remote", value: "All of India" },
                    { label: "In-person", value: "Punjab & nearby" },
                    { label: "Timezone", value: "IST (UTC+5:30)" },
                    { label: "Languages", value: "English, Punjabi, Hindi" },
                  ].map((item) => (
                    <div key={item.label} style={{
                      display: "flex", justifyContent: "space-between",
                      padding: "10px 0", borderBottom: "1px solid var(--border)",
                      fontSize: "0.82rem",
                    }}>
                      <span style={{ color: "var(--muted)", fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem" }}>{item.label}</span>
                      <span style={{ color: "var(--fg-dim)" }}>{item.value}</span>
                    </div>
                  ))}
                </div>
                <a href="/contact" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }}>
                  Start a conversation
                </a>
                <ContactTrigger channel="email" className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                  Write an email
                </ContactTrigger>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
