import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CredibilityBar from "@/components/CredibilityBar";
import Projects from "@/components/Projects";
import Infra from "@/components/Infra";
import TechPartner from "@/components/TechPartner";
import Services from "@/components/Services";
import StudioSection from "@/components/StudioSection";
import Mindset from "@/components/Mindset";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { safeJsonLd, professionalServiceSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: {
    absolute: "Jaspreet Singh — Full-Stack Developer & Founder | SaaS · ERP · Mobile Apps",
  },
  description:
    "Full-stack developer and founder with 7+ years building production-grade SaaS, ERP systems, mobile apps, and AI-powered software. Available for remote roles and technology partnerships.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: "/",
    title: "Jaspreet Singh — Full-Stack Developer & Founder",
    description:
      "Full-stack developer and founder building production-grade web, mobile, SaaS, and business systems for companies in India and worldwide.",
    images: [
      {
        url: `${SITE_URL}/jaspreetsingh.jpeg`,
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — Full-Stack Developer & Founder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full-Stack Developer & Founder",
    description:
      "Full-stack developer and founder building production-grade web, mobile, SaaS, and business systems for companies in India and worldwide.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Jaspreet Singh — Full-Stack Developer & Founder",
  url: SITE_URL,
  description:
    "Portfolio of Jaspreet Singh — full-stack developer and founder building SaaS, ERP, mobile apps and AI-powered software.",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".hero-section", "#work", "#partner"],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(professionalServiceSchema(SITE_URL)) }}
      />
      <Nav />

      {/* 1 — Hero */}
      <Hero />

      {/* 2 — Credibility bar */}
      <CredibilityBar />

      <hr className="term" />

      {/* 3 — Selected work */}
      <Projects />

      <hr className="term" />

      {/* 4 — Technology expertise */}
      <Infra />

      <hr className="term" />

      {/* 5 — Technology partner */}
      <TechPartner />

      <hr className="term" />

      {/* 6 — Services */}
      <Services />

      <hr className="term" />

      {/* 7 — Studio */}
      <StudioSection />

      <hr className="term" />

      {/* 8 — About / philosophy */}
      <Mindset />

      <hr className="term" />

      {/* 9 — Process */}
      <ProcessSection />

      <hr className="term" />

      {/* 10 — CTA */}
      <CTASection />

      <hr className="term" />

      <Footer />
    </main>
  );
}
