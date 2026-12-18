import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { studio, about, projects, services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, organizationSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: `${studio.name} — Custom Software Studio`,
  description:
    `${studio.name} is a custom software studio founded by ${about.name}. We design, build, and run web apps, mobile apps, SaaS platforms, ERP systems, and AI-powered tools for businesses.`,
  alternates: { canonical: `${SITE_URL}/studio` },
  openGraph: {
    type: "website",
    title: `${studio.name} — Custom Software Studio`,
    description: studio.description,
    url: "/studio",
    images: [{ url: `${SITE_URL}/jaspreetsingh.png`, width: 800, height: 800, alt: `${studio.name}` }],
  },
};

const studioHost = studio.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const facts = [
  { label: "Founded", value: "2024" },
  { label: "Industry", value: "IT & Software" },
  { label: "Focus", value: "Custom software" },
  { label: "Based in", value: "Punjab, IN" },
];

const steps = [
  { role: "Understand", text: "We map the workflow, the people, and the data before any code is written." },
  { role: "Design", text: "Architecture and scope are agreed up front, so the system can scale and stay maintainable." },
  { role: "Build & ship", text: "Working software is delivered in stages, tested on real usage, and deployed with CI/CD." },
  { role: "Run & improve", text: "We stay on after launch for maintenance, monitoring, and new features." },
];
const studioProducts = [
  {
    name: "LoopPack",
    tagline: "Packaging enterprise network",
    desc: "B2B marketplace connecting packaging customers, manufacturers, and certified auditors. Procurement, proof approvals, order tracking, and reorder history, with CO2 and plastic emission traceability built in.",
    url: studio.looppackUrl,
    icon: "⬡",
    status: "Live — onboarding pilot vendors",
    live: true,
  },
  {
    name: "ProofCheck",
    tagline: "Automated pre-press verification",
    desc: "Catches text, colour, barcode, and regulatory copy errors in artwork before the plate is made. Eliminates costly reprints and production delays.",
    url: studio.proofcheckUrl,
    icon: "◈",
    status: "In active development",
    live: false,
  },
  {
    name: "Ink Kitchen",
    tagline: "Ink & waste management",
    desc: "Tracks ink usage, waste, and cost per job so production teams get real visibility into material costs.",
    url: null,
    icon: "△",
    status: "In active development",
    live: false,
  },
];

const mono = "var(--font-geist-mono)";

export default function StudioPage() {
  return (
    <PageShell
      crumbs={[{ label: "studio", href: "/studio" }]}
      badge="Studio"
      heading={studio.name}
      subheading={studio.description}
      noCta
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema(SITE_URL)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Studio", path: "/studio" }])) }} />
        </>
      }
    >
      <div className="page-body-wrap">

        {/* Website banner + facts */}
        <Reveal direction="up">
          <div style={{
            background: "rgb(var(--accent-rgb) / 0.04)",
            border: "1px solid rgb(var(--accent-rgb) / 0.18)",
            borderRadius: 12,
            padding: "24px 28px",
            marginBottom: 48,
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              flexWrap: "wrap",
              marginBottom: 22,
            }}>
              <div>
                <p style={{ fontFamily: mono, fontSize: "0.65rem", color: "var(--green)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
                  Company website
                </p>
                <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--fg)", marginBottom: 2 }}>
                  {studio.name}
                </p>
                <p style={{ fontFamily: mono, fontSize: "0.74rem", color: "var(--fg-dim)" }}>{studioHost}</p>
              </div>
              <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit {studio.name} ↗
              </a>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: 16,
              paddingTop: 18,
              borderTop: "1px solid var(--border)",
            }}>
              {facts.map((f) => (
                <div key={f.label}>
                  <span style={{ display: "block", fontFamily: mono, fontSize: "0.62rem", color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 3 }}>
                    {f.label}
                  </span>
                  <span style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--fg)" }}>{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Problem */}
        <Reveal direction="up" delay={30}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>What we do</p>
            <h2 style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.6rem)", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: 12, maxWidth: 620 }}>
              Off-the-shelf software makes your business bend around it.
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--fg-dim)", lineHeight: 1.8, maxWidth: 640 }}>
              {studio.extendedDescription[0]} {studio.extendedDescription[1]}
            </p>
          </div>
        </Reveal>

        {/* What we build */}
        <Reveal direction="up" delay={50}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>What we build</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
              {services.map((s) => (
                <a key={s.id} href={`/services/${s.id}`} className="project-card" style={{ display: "block" }}>
                  <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>{s.title}</p>
                  <p style={{ fontSize: "0.81rem", color: "var(--fg-dim)", lineHeight: 1.6 }}>{s.shortDesc}</p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* How we work */}
        <Reveal direction="up" delay={60}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>How we work</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              {steps.map((p, i) => (
                <div key={p.role} style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "20px",
                }}>
                  <span style={{ fontFamily: mono, fontSize: "0.65rem", color: "var(--green)", letterSpacing: "0.08em" }}>
                    0{i + 1}
                  </span>
                  <p style={{ fontSize: "0.98rem", fontWeight: 600, color: "var(--fg)", margin: "6px 0 8px" }}>{p.role}</p>
                  <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        {/* Products */}
        <Reveal direction="up" delay={70}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 6 }}>Our own products</p>
            <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", marginBottom: 14 }}>Software we build and operate ourselves for the packaging industry.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
              {studioProducts.map((product) => (
                <div key={product.name} style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <span style={{
                      fontFamily: mono,
                      color: "var(--green)",
                      background: "rgb(var(--accent-rgb) / 0.08)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                      width: 38, height: 38, borderRadius: 8,
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }} aria-hidden="true">
                      {product.icon}
                    </span>
                    <div>
                      <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--fg)", lineHeight: 1.2 }}>{product.name}</p>
                      <p style={{ fontFamily: mono, fontSize: "0.64rem", color: "var(--muted)", marginTop: 2 }}>{product.tagline}</p>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.7, marginBottom: 16, flexGrow: 1 }}>
                    {product.desc}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                    <span style={{
                      fontFamily: mono,
                      fontSize: "0.62rem",
                      color: product.live ? "var(--green)" : "var(--muted)",
                      background: product.live ? "rgb(var(--accent-rgb) / 0.08)" : "rgb(var(--tint-rgb) / 0.04)",
                      border: `1px solid ${product.live ? "rgb(var(--accent-rgb) / 0.2)" : "var(--border-bright)"}`,
                      padding: "2px 8px",
                      borderRadius: 4,
                      letterSpacing: "0.04em",
                    }}>
                      {product.status}
                    </span>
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
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Founder */}
        <Reveal direction="up" delay={90}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Founder</p>
            <div style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "22px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              flexWrap: "wrap",
            }}>
              <div style={{ maxWidth: 520 }}>
                <p style={{ fontSize: "0.98rem", fontWeight: 600, color: "var(--fg)", marginBottom: 2 }}>{about.name}</p>
                <p style={{ fontFamily: mono, fontSize: "0.68rem", color: "var(--green)", marginBottom: 10 }}>
                  Founder &amp; sole architect and developer
                </p>
                <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>
                  Leads architecture and engineering on every {studio.name} project, from first design to production.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/about" className="btn-secondary" style={{ fontSize: "0.74rem" }}>About me</a>
                <a href="/contact" className="btn-secondary" style={{ fontSize: "0.74rem" }}>Contact</a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Other work */}
        <Reveal direction="up" delay={100}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Client work</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {projects.filter((p) => ["multi-tenant-erp", "bookdrive"].includes(p.id)).map((p) => (
                <a key={p.id} href={`/work/${p.id}`} className="project-card">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <span style={{ fontFamily: mono, fontSize: "0.65rem", color: "var(--green)", display: "block", marginBottom: 5 }}>{p.type}</span>
                      <h3 style={{ fontSize: "0.93rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{p.name}</h3>
                      <p style={{ fontSize: "0.81rem", color: "var(--fg-dim)", lineHeight: 1.55, marginBottom: 8 }}>{p.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                        {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                    <span style={{ color: "var(--muted)", flexShrink: 0, marginTop: 2 }}>→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal direction="up" delay={110}>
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
                Need custom software built?
              </p>
              <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)" }}>
                Have a system in mind? Visit the website or get in touch directly.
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
