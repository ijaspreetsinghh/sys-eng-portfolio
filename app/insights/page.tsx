import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { articles } from "@/lib/insights";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Insights — Practical AI Engineering for Production",
  description:
    "Practical articles by Jaspreet Singh on taking AI to production: controlling LLM costs, AI MVP checklists, RAG vs fine-tuning, and grounded AI assistants.",
  alternates: {
    canonical: `${SITE_URL}/insights`,
    types: { "application/rss+xml": `${SITE_URL}/insights/feed.xml` },
  },
  openGraph: {
    images: ["/opengraph-image"],
    type: "website",
    title: "Insights — Jaspreet Singh, AI Engineer",
    description: "Practical AI engineering: costs, reliability, and assistants that work in production.",
    url: "/insights",
  },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function InsightsPage() {
  return (
    <PageShell
      crumbs={[{ label: "insights", href: "/insights" }]}
      badge="Insights"
      heading="Practical AI engineering"
      subheading="Short, practical guides on taking AI from demo to production: cost, reliability, and assistants people can trust."
      jsonLdSlots={
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }])) }}
        />
      }
    >
      <div className="page-body-wrap">
        <div className="work-grid">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <Link href={`/insights/${a.slug}`} className="project-card work-card">
                <div className="work-badges">
                  {a.tags.slice(0, 2).map((t) => <span key={t} className="work-badge is-ai">{t}</span>)}
                </div>
                <h2 className="work-title">{a.title}</h2>
                <p className="work-desc">{a.description}</p>
                <div className="work-foot">
                  <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{fmt(a.date)} · {a.readMins} min read</span>
                  <span className="work-cta">Read →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
