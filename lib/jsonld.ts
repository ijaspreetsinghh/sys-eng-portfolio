import { projects as allProjects, about, SOCIAL_LINKS, studio, services, locations } from "@/lib/data";

type Project = (typeof allProjects)[number];

// XSS-safe serialization — replaces < with \u003c
export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export function personSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: about.name,
    jobTitle: "Full-Stack Developer & Founder",
    description:
      "Full-stack developer and founder with 7+ years building production-grade SaaS platforms, ERP systems, mobile apps, and AI-powered software. Available for remote work globally and technology partnerships with businesses.",
    url: siteUrl,
    email: SOCIAL_LINKS.email,
    image: `${siteUrl}/jaspreetsingh.jpeg`,
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hoshiarpur",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    alumniOf: about.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Dart",
      "Python",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Docker",
      "GitHub Actions",
      "CI/CD Pipelines",
      "DevOps",
      "AI Integration",
      "OpenAI API",
      "LLM Integration",
      "SaaS Architecture",
      "Multi-tenant Systems",
      "ERP Development",
      "Mobile App Development",
      "Full-Stack Development",
      "Business Automation",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: {
        "@type": "Country",
        name: "India",
      },
      skills:
        "Next.js, React, TypeScript, Flutter, Python, Node.js, PostgreSQL, Supabase, Docker, CI/CD, AI Integration, ERP Development, SaaS Architecture",
    },
    founder: {
      "@type": "Organization",
      name: studio.name,
      url: studio.url,
    },
    seeks: {
      "@type": "Demand",
      name: "Full-Stack Developer roles and technology partnerships",
      description:
        "Open to full-time remote roles, contract work, and technology partnerships with businesses needing software development.",
    },
  };
}

export function websiteSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jaspreet Singh — Full-Stack Developer & Founder",
    url: siteUrl,
    description:
      "Portfolio of Jaspreet Singh — full-stack developer and founder specialising in Next.js, Flutter, DevOps, and AI integration. Available for remote roles and technology partnerships.",
    author: {
      "@type": "Person",
      name: about.name,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/work?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function profilePageSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${about.name} — Full-Stack Developer & Founder`,
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: about.name,
      jobTitle: "Full-Stack Developer & Founder",
      url: siteUrl,
      sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    },
  };
}

export function professionalServiceSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Jaspreet Singh — Software Development Services",
    url: siteUrl,
    description:
      "Custom software development services including web, SaaS, ERP, mobile apps, AI integration, and business automation. Serving businesses in India and worldwide.",
    provider: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: "Punjab" },
      { "@type": "City", name: "Hoshiarpur" },
      { "@type": "AdministrativeArea", name: "Worldwide (Remote)" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Development Services",
      itemListElement: services.map((s, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.shortDesc,
          url: `${siteUrl}${s.href}`,
        },
      })),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hoshiarpur",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    telephone: undefined,
    email: SOCIAL_LINKS.email,
  };
}

export function organizationSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: studio.name,
    url: studio.url,
    description: studio.description,
    founder: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
    },
    sameAs: [studio.url],
  };
}

export function servicePageSchema(siteUrl: string, service: (typeof services)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDesc,
    url: `${siteUrl}${service.href}`,
    provider: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: "Worldwide (Remote)" },
    ],
    serviceType: service.title,
  };
}

export function locationPageSchema(
  siteUrl: string,
  location: (typeof locations)[number],
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `Software Developer — ${location.name}`,
    url: `${siteUrl}${location.href}`,
    description,
    provider: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hoshiarpur",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: location.name,
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
    email: SOCIAL_LINKS.email,
  };
}

export function itemListSchema(siteUrl: string, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Jaspreet Singh",
    description:
      "Production systems built by Jaspreet Singh — full-stack developer specialising in Next.js, Flutter, and AI integration.",
    url: `${siteUrl}/work`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      description: p.desc,
      url: `${siteUrl}/work/${p.id}`,
    })),
  };
}

export function softwareApplicationSchema(siteUrl: string, project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.desc,
    applicationCategory: project.type === "Mobile" ? "MobileApplication" : "WebApplication",
    operatingSystem: project.type === "Mobile" ? "Android, iOS" : "Web",
    keywords: project.tags.join(", "),
    author: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
    },
    url: project.liveUrl ?? `${siteUrl}/work/${project.id}`,
    ...(project.liveUrl && project.liveUrl !== "Under NDA" ? { installUrl: project.liveUrl } : {}),
  };
}

export function breadcrumbSchema(
  siteUrl: string,
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.path}`,
    })),
  };
}
