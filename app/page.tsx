import { YEARS_AND_PROJECTS } from "@/lib/site-stats";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CredibilityBar from "@/components/CredibilityBar";
import AIHighlight from "@/components/AIHighlight";
import Testimonials from "@/components/Testimonials";
import Projects from "@/components/Projects";
import Infra from "@/components/Infra";
import TechPartner from "@/components/TechPartner";
import Services from "@/components/Services";
import StudioSection from "@/components/StudioSection";
import Mindset from "@/components/Mindset";
import LatestInsights from "@/components/LatestInsights";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import RecommendCard from "@/components/RecommendCard";
import Footer from "@/components/Footer";
import { safeJsonLd, professionalServiceSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: {
    absolute: "Jaspreet Singh — AI Engineer & Full-Stack Developer | LLM Integration · AI Workflows · SaaS",
  },
  description:
    `AI Engineer and full-stack developer with ${YEARS_AND_PROJECTS} delivered: LLM integration, AI assistants and AI workflows, SaaS, web and mobile apps for clients in the UK, USA, India and Canada. Available for freelance AI and software projects worldwide.`,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: "/",
    title: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer and full-stack developer building AI assistants, AI workflows, SaaS, web and mobile products for clients in India and worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer and full-stack developer building AI assistants, AI workflows, SaaS, web and mobile products for clients in India and worldwide.",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
  url: SITE_URL,
  description:
    "Portfolio of Jaspreet Singh — AI Engineer and full-stack developer building AI assistants, AI workflows, SaaS, ERP and mobile apps.",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".hero-section", "#ai", "#work", "#partner"],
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

      {/* 2b — AI engineering highlight */}
      <AIHighlight />

      <hr className="term" />

      {/* 3 — Selected work */}
      <Projects />

      <hr className="term" />

      {/* 3b — Client quotes (hidden until lib/proof.ts has entries) */}
      <Testimonials />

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

      {/* 9b — Latest insights */}
      <LatestInsights />

      <hr className="term" />

      {/* 10 — CTA */}
      <section className="page-wrap">
        <RecommendCard />
      </section>
      <hr className="term" />
      <CTASection />

      <hr className="term" />

      <Footer />
    </main>
  );
}
