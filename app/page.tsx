import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Mindset from "@/components/Mindset";
import Projects from "@/components/Projects";
import Infra from "@/components/Infra";
import AI from "@/components/AI";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { safeJsonLd } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: {
    absolute:
      "Jaspreet Singh — Full-Stack Engineer for Hire | Next.js · Flutter · DevOps",
  },
  description:
    "Jaspreet Singh — full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles. Expert in Next.js, Flutter, TypeScript, PostgreSQL, and AI integration.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: "/",
    title: "Jaspreet Singh — Full-Stack Engineer for Hire | Next.js · Flutter · DevOps",
    description:
      "Full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles globally.",
    images: [
      {
        url: `${SITE_URL}/jaspreetsingh.jpeg`,
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — Full-Stack Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full-Stack Engineer for Hire",
    description:
      "Full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles globally.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
  },
};

// WebPage schema with speakable — helps Google's voice search and rich results
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Jaspreet Singh — Full-Stack Engineer for Hire",
  url: SITE_URL,
  description:
    "Portfolio of Jaspreet Singh — full-stack systems engineer specializing in Next.js, Flutter, DevOps, and AI integration. Available for remote roles.",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".hero-section", "#projects"],
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    ],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageSchema) }}
      />
      <Nav />
      <Hero />
      <hr className="term" />
      <Mindset />
      <hr className="term" />
      <Projects />
      <hr className="term" />
      <Infra />
      <hr className="term" />
      <AI />
      <hr className="term" />
      <ContactSection />
      <hr className="term" />
      <Footer />
    </main>
  );
}
