import { YEARS_AND_PROJECTS, YEARS, PROJECTS } from "@/lib/site-stats";
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import CalButton from "@/components/CalButton";
import { about, projects, skills, SOCIAL_LINKS, studio } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Hire a Freelance AI Engineer — Jaspreet Singh (Remote, India)",
  description:
    `Work directly with Jaspreet Singh, a freelance AI Engineer with a full-stack background, ${YEARS_AND_PROJECTS}. LLM integration, AI workflows, Next.js, Python. Also open to the right remote role. CV, LinkedIn and call booking.`,
  keywords: ["hire freelance AI engineer", "AI Engineer remote India", "LLM engineer for hire", "AI engineer CV", "Jaspreet Singh resume"],
  alternates: { canonical: `${SITE_URL}/hire` },
  openGraph: {
    images: ["/opengraph-image"],
    type: "profile",
    title: "Hire a Freelance AI Engineer — Jaspreet Singh",
    description: "Freelance AI Engineer with a full-stack background. Available for direct client projects.",
    url: "/hire",
  },
};

const FACTS = [
  { label: "Available for", value: "Freelance projects · direct with the client · remote" },
  { label: "Experience", value: `${YEARS} years · ${PROJECTS} projects delivered` },
  { label: "Location", value: `${about.location} · IST (UTC+5:30)` },
  { label: "Clients served", value: "UK, USA, India and Canada · open to all" },
];

const AI_WORK_IDS = ["bookdrive", "petspos", "proofcheck", "voicify"];

export default function HirePage() {
  const aiWork = AI_WORK_IDS.map((id) => projects.find((p) => p.id === id)).filter((p): p is (typeof projects)[number] => Boolean(p));
  const HIRE_SKILLS = ["AI / ML", "AI Integration", "Python & Automation", "Backend"];
  const topSkills = HIRE_SKILLS.map((c) => skills.find((s) => s.category === c)).filter((s): s is (typeof skills)[number] => Boolean(s));

  return (
    <PageShell
      crumbs={[{ label: "hire", href: "/hire" }]}
      badge="Work with me"
      heading="Need an AI Engineer?"
      subheading="Everything you need on one page: what I take on, what I've built, and how to reach me. You work directly with me, and a call is one click away. Recruiters are welcome too."
      jsonLdSlots={
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Hire", path: "/hire" }])) }}
        />
      }
    >
      <div className="page-body-wrap">
        {/* Fast lane */}
        <Reveal direction="up">
          <div className="offer-card" style={{ marginBottom: 36 }}>
            <div className="hire-facts">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <p className="work-meta-label">{f.label}</p>
                  <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)" }}>{f.value}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
              <a href="/jaspreetcv.pdf" download className="btn-primary">↓ Download CV</a>
              <CalButton className="btn-secondary" label="Book a call →" style={{}} />
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">LinkedIn ↗</a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub ↗</a>
            </div>
          </div>
        </Reveal>

        {/* Summary */}
        <Reveal direction="up">
          <section style={{ marginBottom: 36 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>In short</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 760 }}>
              {about.bio.slice(0, 3).map((p) => (
                <p key={p} style={{ fontSize: "0.95rem", color: "var(--fg-dim)", lineHeight: 1.8 }}>{p}</p>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Skills */}
        <Reveal direction="up">
          <section style={{ marginBottom: 36 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Core skills</p>
            <div className="grid-auto-260">
              {topSkills.map((s) => (
                <div key={s.category} className="card" style={{ padding: 20 }}>
                  <p style={{ fontWeight: 600, color: "var(--fg)", marginBottom: 10 }}>{s.category}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {s.items.map((i) => <span key={i} className="tag">{i}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* AI work */}
        <Reveal direction="up">
          <section style={{ marginBottom: 36 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>AI work</p>
            <div className="work-grid">
              {aiWork.map((p) => (
                <Link key={p.id} href={`/work/${p.id}`} className="project-card work-card">
                  <div className="work-badges"><span className="work-badge is-ai">✦ {p.type}</span></div>
                  <h2 className="work-title">{p.name}</h2>
                  <p className="work-desc">{p.desc}</p>
                  <span className="work-cta" style={{ marginTop: "auto" }}>Case study →</span>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Recent roles */}
        <Reveal direction="up">
          <section>
            <p className="section-label" style={{ marginBottom: 14 }}>Recent roles</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {about.experience.slice(0, 4).map((e) => (
                <div key={`${e.company}-${e.period}`} className="card" style={{ padding: "16px 20px" }}>
                  <p style={{ fontWeight: 600, color: "var(--fg)" }}>{e.role}</p>
                  <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)" }}>{e.company} · {e.period} · {e.location}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "0.86rem", color: "var(--fg-dim)", marginTop: 16 }}>
              Also founder of <Link href="/studio" style={{ color: "var(--accent)" }}>{studio.name}</Link>. Full history on the{" "}
              <Link href="/about" style={{ color: "var(--accent)" }}>About page</Link> and in the CV.
            </p>
          </section>
        </Reveal>
      </div>
    </PageShell>
  );
}
