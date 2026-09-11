import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "business-automation")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "Business Automation — Replace Manual Processes with Reliable Software",
  description:
    "Business automation development by Jaspreet Singh — workflow automation, scheduled jobs, data sync, automated reporting, and document processing. Replacing spreadsheets and manual work with software.",
  keywords: ["business automation India", "workflow automation developer", "process automation software", "business automation Punjab", "automated reporting developer", "automation software development India"],
  alternates: { canonical: `${SITE_URL}/services/business-automation` },
  openGraph: {
    type: "website",
    title: "Business Automation Services — Jaspreet Singh",
    description: "Turn manual, repetitive work into automated, reliable software processes.",
    url: "/services/business-automation",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Business Automation Services" }],
  },
};

export default function BusinessAutomationPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "business-automation", href: "/services/business-automation" }]}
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
