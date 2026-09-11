import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "erp-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "ERP Development — Custom ERP & Internal Systems for Manufacturing & Operations",
  description:
    "Custom ERP development by Jaspreet Singh — multi-tenant ERP, inventory management, production scheduling, and operations software. Built for manufacturers and operations teams in Punjab, India and worldwide.",
  keywords: ["ERP development India", "custom ERP developer", "ERP software Punjab", "manufacturing ERP development", "inventory management software developer", "ERP developer Hoshiarpur"],
  alternates: { canonical: `${SITE_URL}/services/erp-development` },
  openGraph: {
    type: "website",
    title: "ERP Development Services — Jaspreet Singh",
    description: "Custom ERP and operations software that maps precisely to how your business works.",
    url: "/services/erp-development",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "ERP Development Services" }],
  },
};

export default function ERPDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "erp-development", href: "/services/erp-development" }]}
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
