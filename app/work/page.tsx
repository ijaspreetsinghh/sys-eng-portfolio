import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectList from "@/components/ProjectList";
import CTASection from "@/components/CTASection";
import FeaturedRepos from "@/components/FeaturedRepos";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
import { safeJsonLd, itemListSchema, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Work — Production Systems, SaaS, Mobile Apps & ERP",
  description:
    "Production systems built by Jaspreet Singh — multi-tenant ERP, AI-powered SaaS, Flutter mobile apps, fleet management, fitness platforms, and Next.js web applications. Real architecture, real challenges, real outcomes.",
  keywords: [
    "AI engineer portfolio", "full-stack developer portfolio",
    "Next.js projects",
    "Flutter app portfolio",
    "AI SaaS projects",
    "ERP development",
    "Jaspreet Singh projects",
    "software developer portfolio India",
  ],
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    images: ["/opengraph-image"],
    type: "website",
    title: "Work — Jaspreet Singh",
    description:
      "Production systems built by Jaspreet Singh — ERP, SaaS, Flutter mobile apps, and Next.js web platforms.",
    url: "/work",
  },
  twitter: {
    images: ["/opengraph-image"],
    card: "summary_large_image",
    title: "Work — Jaspreet Singh",
    description:
      "Production systems: ERP, SaaS, Flutter mobile apps, fleet management, AI software.",
  },
};

export default function WorkPage() {
  const jsonLd = safeJsonLd(itemListSchema(SITE_URL, projects));
  const breadcrumb = safeJsonLd(breadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ]));

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <Nav />

      {/* Page header */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "48px var(--px) 40px",
        }}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <ol style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.72rem",
            }}>
              <li><Link href="/" className="crumb-home">Home</Link></li>
              <li style={{ color: "var(--muted)" }}>/</li>
              <li><span style={{ color: "var(--fg-dim)" }}>work</span></li>
            </ol>
          </nav>

          <Reveal>
            <div>
              <h1 style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.03em",
                marginBottom: 12,
              }}>
                Selected work
              </h1>
              <p style={{ fontSize: "0.92rem", color: "var(--fg-dim)", maxWidth: 520, lineHeight: 1.75 }}>
                Production systems I&apos;ve designed, built, and shipped. Each project includes the
                problem, solution, architecture decisions, and real business outcomes.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "48px var(--px)" }}>
        <ProjectList basePath="/work" />
      </div>

      <hr className="term" />
      <FeaturedRepos />
      <hr className="term" />
      <CTASection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
