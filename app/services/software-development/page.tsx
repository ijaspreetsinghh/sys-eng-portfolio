import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "software-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "Custom Software Development — India & Worldwide",
  description:
    "Custom software development by Jaspreet Singh. Internal tools, workflow systems, REST APIs, database design, and legacy modernisation. Serving businesses across India and remotely worldwide.",
  keywords: ["custom software development India", "software developer Punjab", "internal tools developer", "business software development", "custom web application developer"],
  alternates: { canonical: `${SITE_URL}/services/software-development` },
  openGraph: {
    type: "website",
    title: "Custom Software Development — Jaspreet Singh",
    description: "Custom software built around your exact operational requirements — not off-the-shelf compromises.",
    url: "/services/software-development",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Software Development Services" }],
  },
};

export default function SoftwareDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "software-development", href: "/services/software-development" }]}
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
