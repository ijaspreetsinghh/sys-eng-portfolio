import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema, faqSchema } from "@/lib/jsonld";
import { serviceFaqs } from "@/lib/serviceExtras";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "ai-product-stabilization")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "AI Product Stabilisation — Fix Half-Built AI Apps, Control LLM Costs",
  description:
    "Jaspreet Singh takes over partially developed AI products and makes them production-ready: predictable LLM costs with no billing spikes, reliable structured answers, graceful failures, and a user-friendly experience. India and worldwide.",
  keywords: [
    "AI product stabilization", "fix AI app", "finish AI MVP", "LLM cost optimization",
    "reduce OpenAI bill", "Gemini API cost control", "AI app rescue", "production AI engineer India",
  ],
  alternates: { canonical: `${SITE_URL}/services/ai-product-stabilization` },
  openGraph: {
    images: ["/services/opengraph-image"],
    type: "website",
    title: "AI Product Stabilisation — Jaspreet Singh",
    description: "Take a half-built AI product to production: cost-optimised, reliable, and a UX users trust.",
    url: "/services/ai-product-stabilization",
  },
  twitter: {
    images: ["/services/opengraph-image"],
    card: "summary_large_image",
    title: "AI Product Stabilisation — Jaspreet Singh",
    description: "Take a half-built AI product to production: cost-optimised, reliable, and a UX users trust.",
  },
};

export default function AIProductStabilizationPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "ai-product-stabilization", href: "/services/ai-product-stabilization" }]}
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
