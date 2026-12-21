import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import StudioCard from "@/components/StudioCard";
import RecommendCard from "@/components/RecommendCard";
import { services } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, professionalServiceSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Services — AI & ML Integration, AI Product Stabilisation, SaaS, ERP & Mobile",
  description:
    "Services by Jaspreet Singh — AI and ML integration, stabilising half-built AI products, SaaS platforms, ERP systems, web and mobile apps, and business automation. Serving clients in India and worldwide.",
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    type: "website",
    title: "Services — Jaspreet Singh",
    description:
      "AI & ML integration, AI product stabilisation, and end-to-end software: SaaS, ERP, web and mobile apps.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Jaspreet Singh",
    description: "AI & ML integration, AI product stabilisation, and end-to-end software: SaaS, ERP, web and mobile apps.",
  },
};

export default function ServicesPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }]}
      badge="Services"
      heading="What I build"
      subheading="AI and ML integration first, on top of end-to-end software engineering — from architecture and data design through to deployment and maintenance. Each engagement is direct with me, not delegated to a junior team."
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(professionalServiceSchema(SITE_URL)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])) }} />
        </>
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>

        {/* Services grid */}
        <div className="grid-auto-320" style={{ marginBottom: 64 }}>
          {services.map((svc, i) => (
            <Reveal key={svc.id} delay={i * 50}>
              <a href={svc.href} className="service-card service-card-lg">
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.72rem",
                  color: "var(--green)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 style={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  color: "var(--fg)",
                  marginBottom: 10,
                  letterSpacing: "-0.01em",
                }}>
                  {svc.title}
                </h2>
                <p style={{
                  fontSize: "0.84rem",
                  color: "var(--fg-dim)",
                  lineHeight: 1.7,
                  marginBottom: 16,
                  flex: 1,
                }}>
                  {svc.fullDesc}
                </p>

                <div style={{ marginBottom: 16 }}>
                  <p style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}>
                    Capabilities
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {svc.capabilities.slice(0, 3).map((c) => (
                      <p key={c} className="list-item" style={{ fontSize: "0.8rem" }}>{c}</p>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                  {svc.stack.slice(0, 4).map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.75rem",
                  color: "var(--green)",
                }}>
                  Learn more →
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Fit / not fit — sets expectations and qualifies leads */}
        <Reveal direction="up">
          <div style={{ marginBottom: 48 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Is this a fit?</p>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Who I work best with</h2>
            <div className="fit-grid">
              <div className="fit-card is-yes">
                <h3>A great fit if you…</h3>
                <ul>
                  <li>Want AI in your product or operations to solve a specific, measurable problem</li>
                  <li>Have an AI prototype or MVP that works in demos but struggles with real users or costs</li>
                  <li>Run operations on spreadsheets and manual steps and want them automated properly</li>
                  <li>Want one senior engineer who owns the work end to end, from architecture to production</li>
                </ul>
              </div>
              <div className="fit-card is-no">
                <h3>Probably not a fit if you…</h3>
                <ul>
                  <li>Are looking for the lowest hourly rate above all else</li>
                  <li>Want &quot;AI&quot; added as a feature checkbox, without a problem it should solve</li>
                  <li>Need a large agency team or round-the-clock staffing</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Why work with me */}
        <Reveal direction="up">
          <div style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "40px 40px",
          }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Why work with me directly</p>
            <h2 style={{
              fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.025em",
              marginBottom: 24,
            }}>
              Senior-level engineering, no intermediary
            </h2>
            <div className="grid-2">
              {[
                {
                  title: "You work with the person who writes the code",
                  desc: "Every project I take on is architected and built personally. Your requirements go directly to the developer, not through a project manager.",
                },
                {
                  title: "Architecture-first thinking",
                  desc: "I design data models, system boundaries, and technical decisions before writing code — avoiding the expensive mistakes that happen when you build before you plan.",
                },
                {
                  title: "Production-grade from day one",
                  desc: "Every project ships with CI/CD, monitoring, error tracking, and deployment automation — not as an afterthought, but as part of the build.",
                },
                {
                  title: "Long-term technology partner",
                  desc: "I remain available after launch for maintenance, new features, and integrations. Software is not a one-time project.",
                },
              ].map((item) => (
                <div key={item.title} style={{ padding: "20px 0", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>
                    {item.title}
                  </p>
                  <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <div style={{ marginTop: 32 }}>
          <StudioCard />
        </div>
        <Reveal direction="up">
          <div style={{ marginTop: 32 }}>
            <RecommendCard />
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
