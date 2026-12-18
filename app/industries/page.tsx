import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { industries, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Industries — Manufacturing, Logistics, Fitness & SaaS",
  description:
    "Software development experience across manufacturing, logistics, fitness, and SaaS. Real projects, real outcomes — not generic portfolio entries.",
  alternates: { canonical: `${SITE_URL}/industries` },
  openGraph: {
    type: "website",
    title: "Industries — Jaspreet Singh",
    description: "Real software development experience across manufacturing, logistics, fitness, and SaaS.",
    url: "/industries",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Industries" }],
  },
};

export default function IndustriesPage() {
  return (
    <PageShell
      crumbs={[{ label: "industries", href: "/industries" }]}
      badge="Industries"
      heading="Industries I've built for"
      subheading="I work across industries, but I'm not a generalist who learns your domain on your budget. These are areas where I have direct, production experience."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])) }} />
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="grid-auto-320">
          {industries.map((ind, i) => (
            <Reveal key={ind.id} delay={i * 60}>
              <a href={ind.href} className="tech-partner-card">
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "1rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                  width: 36, height: 36, borderRadius: 8,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16,
                }}>
                  {ind.icon}
                </span>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--fg)", marginBottom: 8 }}>
                  {ind.title}
                </h2>
                <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 16 }}>
                  {ind.shortDesc}
                </p>
                {/* Related projects */}
                {ind.relatedProjects.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {ind.relatedProjects.map((pid) => {
                      const p = projects.find((x) => x.id === pid);
                      return p ? (
                        <span key={pid} className="tag">{p.name.split("—")[0].trim()}</span>
                      ) : null;
                    })}
                  </div>
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
