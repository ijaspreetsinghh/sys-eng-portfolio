import { YEARS_AND_PROJECTS } from "@/lib/site-stats";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CredibilityBar from "@/components/CredibilityBar";
import Testimonials from "@/components/Testimonials";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import LatestInsights from "@/components/LatestInsights";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import StudioCard from "@/components/StudioCard";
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
    cssSelector: [".hero", "#work", "#services"],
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

      {/* 1 — Hero: one audience (businesses hiring a freelance AI engineer), one primary action (book a call) */}
      <Hero />

      {/* 2 — Proof strip: the only place the headline numbers appear on this page */}
      <CredibilityBar />

      <hr className="term" />

      {/* 3 — Selected work (shipped first, early-stage under "Currently building") */}
      <Projects />

      <hr className="term" />

      {/* 4 — Services (four) */}
      <Services />

      <hr className="term" />

      {/* 4b — Studio highlight */}
      <section className="page-wrap">
        <StudioCard />
      </section>

      <hr className="term" />

      {/* 5 — Client quotes and logos (hidden until real entries exist in lib/proof.ts) */}
      <Testimonials />

      {/* 6 — Insights */}
      <LatestInsights />

      <hr className="term" />

      {/* 7 — CTA */}
      <CTASection />

      <hr className="term" />

      <Footer />    </main>
  );
}
