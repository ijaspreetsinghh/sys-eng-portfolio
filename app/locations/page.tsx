import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { locations } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Software Developer — Hoshiarpur, Punjab & India",
  description:
    "Jaspreet Singh — full-stack developer based in Hoshiarpur, Punjab. Available for software development projects across Punjab, Chandigarh, Ludhiana, Jalandhar, and remotely across India and worldwide.",
  alternates: { canonical: `${SITE_URL}/locations` },
  openGraph: {
    type: "website",
    title: "Locations — Jaspreet Singh",
    description: "Software developer based in Hoshiarpur, Punjab. Available locally and remotely across India and worldwide.",
    url: "/locations",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Software Developer Punjab India" }],
  },
};

export default function LocationsPage() {
  return (
    <PageShell
      crumbs={[{ label: "locations", href: "/locations" }]}
      badge="Locations"
      heading="Based in Punjab, available worldwide"
      subheading="I'm based in Hoshiarpur, Punjab, and work with clients locally across Punjab and remotely across India and internationally. Remote collaboration is the default — location is rarely a constraint."
      jsonLdSlots={
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }])) }} />
      }
    >
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "56px var(--px)" }}>
        <div className="grid-auto-320" style={{ marginBottom: 56 }}>
          {locations.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 60}>
              <a href={loc.href} className="tech-partner-card">
                <p style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.62rem",
                  color: "var(--green)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}>
                  {loc.region}
                </p>
                <h2 style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--fg)", marginBottom: 8 }}>
                  {loc.name}
                </h2>
                <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>
                  {loc.desc}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up">
          <div style={{
            background: "var(--card)", border: "1px solid var(--border)",
            borderRadius: 8, padding: "32px 36px",
          }}>
            <p className="section-label" style={{ marginBottom: 12 }}>How remote collaboration works</p>
            <h2 style={{
              fontSize: "1.2rem", fontWeight: 700, color: "var(--fg)",
              letterSpacing: "-0.02em", marginBottom: 16,
            }}>
              Distance is not a barrier
            </h2>
            <div className="grid-2">
              {[
                {
                  title: "Async by default",
                  desc: "I communicate clearly in writing and document decisions. You don't need to be in the same timezone for collaboration to work well.",
                },
                {
                  title: "Video calls when useful",
                  desc: "Discovery, architecture reviews, and demos are better on a call. Everything else is async — no unnecessary meetings.",
                },
                {
                  title: "Transparent progress",
                  desc: "You see work as it progresses — GitHub commits, staging previews, and regular check-ins. No black box.",
                },
                {
                  title: "Local availability in Punjab",
                  desc: "For businesses in Hoshiarpur, Ludhiana, Jalandhar, Chandigarh, or nearby — in-person meetings are available when genuinely useful.",
                },
              ].map((item) => (
                <div key={item.title} style={{ padding: "16px 0", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--fg)", marginBottom: 5 }}>{item.title}</p>
                  <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
