import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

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
    type: "website",
    title: "AI Product Stabilisation — Jaspreet Singh",
    description: "Take a half-built AI product to production: predictable costs, reliable answers, and a UX users trust.",
    url: "/services/ai-product-stabilization",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "AI Product Stabilisation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Product Stabilisation — Jaspreet Singh",
    description: "Take a half-built AI product to production: predictable costs, reliable answers, and a UX users trust.",
    images: [`${SITE_URL}/jaspreetsingh.jpeg`],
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
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema(SITE_URL, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: svc.title, path: svc.href }])) }} />
        </>
      }
    >
      <ServiceDetail svc={svc} relatedProjects={relatedProjects} />
    </PageShell>
  );
}
