import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectList from "@/components/ProjectList";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
import { safeJsonLd, itemListSchema, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Projects — Full-Stack, AI & Mobile Apps",
  description:
    "Production systems built by Jaspreet Singh — multi-tenant ERP, AI-powered SaaS, Flutter mobile apps, and Next.js web platforms. Real architecture decisions, deployment strategies, and engineering challenges.",
  keywords: [
    "full-stack developer portfolio",
    "Next.js projects",
    "Flutter app portfolio",
    "AI SaaS projects",
    "ERP development",
    "React developer portfolio",
    "TypeScript projects",
    "production web apps",
    "Jaspreet Singh projects",
  ],
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: {
    type: "website",
    title: "Projects — Full-Stack, AI & Mobile Apps | Jaspreet Singh",
    description:
      "Production systems built by Jaspreet Singh — multi-tenant ERP, AI-powered SaaS, Flutter mobile apps, and Next.js web platforms.",
    url: "/projects",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Jaspreet Singh Projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Full-Stack, AI & Mobile Apps | Jaspreet Singh",
    description:
      "Production systems built by Jaspreet Singh — multi-tenant ERP, AI-powered SaaS, Flutter mobile apps, and Next.js web platforms.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
  },
};

export default function ProjectsPage() {
  const jsonLd = safeJsonLd(itemListSchema(SITE_URL, projects));
  const breadcrumb = safeJsonLd(
    breadcrumbSchema(SITE_URL, [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ])
  );

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
      <Nav />

      <div className="page-wrap">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: 40 }}>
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
            <li><a href="/" className="nav-link" style={{ color: "var(--green)" }}>~/</a></li>
            <li style={{ color: "var(--muted)" }}>/</li>
            <li><span style={{ color: "var(--fg-dim)" }}>projects</span></li>
          </ol>
        </nav>

        {/* Header */}
        <Reveal>
          <div style={{ marginBottom: 40 }}>
            <h1 style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
              marginBottom: 10,
            }}>
              All Projects
            </h1>
            <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 480, lineHeight: 1.6 }}>
              Systems I&apos;ve designed, built, and shipped to production. Each includes
              architecture decisions, deployment strategy, and real engineering challenges.
            </p>
          </div>
        </Reveal>

        {/* Client component handles filters + list */}
        <ProjectList />
      </div>

      <hr className="term" />
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
