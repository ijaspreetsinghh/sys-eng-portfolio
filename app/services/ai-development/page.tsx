import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema, faqSchema } from "@/lib/jsonld";
import { serviceFaqs } from "@/lib/serviceExtras";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "ai-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "AI & ML Integration — AI Assistants, LLM Workflows & Predictive Analytics",
  description:
    "Practical AI and ML integration by Jaspreet Singh — AI assistants grounded in your business data, OpenAI and Gemini integration, document processing, predictive analytics, and LLM-backed automation. India and worldwide.",
  keywords: ["AI development India", "AI ML integration", "AI integration developer", "AI chatbot for business", "LLM integration", "Gemini developer India", "OpenAI developer India", "AI automation developer", "AI software development Punjab"],
  alternates: { canonical: `${SITE_URL}/services/ai-development` },
  openGraph: {
    images: ["/services/opengraph-image"],
    type: "website",
    title: "AI & ML Integration Services — Jaspreet Singh",
    description: "Practical AI and ML integration where it has real impact, not as a feature checkbox.",
    url: "/services/ai-development",
  },
};

export default function AIDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "ai-development", href: "/services/ai-development" }]}
      badge="Service"
      heading={svc.title}
      subheading={svc.fullDesc}
      jsonLdSlots={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(servicePageSchema(SITE_URL, svc)) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(serviceFaqs[svc.id] ?? [])) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: svc.title, path: svc.href }])) }} />
        </>
      }
    >
      <ServiceDetail svc={svc} relatedProjects={relatedProjects} />
    </PageShell>
  );
}
