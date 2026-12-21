import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "saas-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "SaaS & ERP Development — Multi-Tenant Platforms, ERP and Business Software",
  description:
    "SaaS and ERP development by Jaspreet Singh — multi-tenant architecture, role-based access, billing, production scheduling and inventory workflows, customer portals and internal tools. Built for India and global markets.",
  keywords: ["SaaS development India", "multi-tenant SaaS developer", "SaaS platform development", "software as a service developer", "SaaS developer Punjab"],
  alternates: { canonical: `${SITE_URL}/services/saas-development` },
  openGraph: {
    images: ["/services/opengraph-image"],
    type: "website",
    title: "SaaS & ERP Development — Jaspreet Singh",
    description: "Multi-tenant SaaS, ERP and custom business software with billing, access control and production-grade architecture.",
    url: "/services/saas-development",
  },
};

export default function SaasDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "saas-development", href: "/services/saas-development" }]}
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
