import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "saas-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "SaaS Development — Multi-Tenant Platforms & Subscription Software",
  description:
    "SaaS development by Jaspreet Singh — multi-tenant architecture, role-based access, billing integration, and AI-powered features. Production-grade SaaS built for India and global markets.",
  keywords: ["SaaS development India", "multi-tenant SaaS developer", "SaaS platform development", "software as a service developer", "SaaS developer Punjab"],
  alternates: { canonical: `${SITE_URL}/services/saas-development` },
  openGraph: {
    type: "website",
    title: "SaaS Development — Jaspreet Singh",
    description: "Multi-tenant SaaS platforms with billing, access control, and production-grade architecture. Built right from the start.",
    url: "/services/saas-development",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "SaaS Development Services" }],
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
