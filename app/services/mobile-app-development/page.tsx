import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ServiceDetail from "@/components/ServiceDetail";
import { services, projects } from "@/lib/data";
import { safeJsonLd, breadcrumbSchema, servicePageSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const svc = services.find((s) => s.id === "mobile-app-development")!;
const relatedProjects = projects.filter((p) => svc.relatedProjects.includes(p.id));

export const metadata: Metadata = {
  title: "Mobile App Development — iOS & Android with Flutter",
  description:
    "Cross-platform mobile app development by Jaspreet Singh — Flutter iOS and Android apps, React Native, offline-first architecture, and Play Store / App Store deployment. India and worldwide.",
  keywords: ["mobile app development India", "Flutter developer India", "iOS Android app developer", "cross-platform app development", "Flutter developer Punjab", "mobile app developer Hoshiarpur"],
  alternates: { canonical: `${SITE_URL}/services/mobile-app-development` },
  openGraph: {
    type: "website",
    title: "Mobile App Development — Jaspreet Singh",
    description: "Cross-platform iOS and Android apps that feel native, backed by production-grade APIs.",
    url: "/services/mobile-app-development",
    images: [{ url: `${SITE_URL}/jaspreetsingh.jpeg`, width: 800, height: 800, alt: "Mobile App Development" }],
  },
};

export default function MobileAppDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ label: "services", href: "/services" }, { label: "mobile-app-development", href: "/services/mobile-app-development" }]}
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
