import { projects as allProjects, about, SOCIAL_LINKS } from "@/lib/data";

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
    jobTitle: "Full-Stack Systems Engineer",
    description:
      "Independent full-stack systems engineer with 6+ years building production-grade SaaS platforms, ERP systems, and cross-platform mobile apps. Available for remote work globally.",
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
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Systems Engineer",
      occupationLocation: {
        "@type": "Country",
        name: "India",
      },
      skills:
        "Next.js, React, TypeScript, Flutter, Python, Node.js, PostgreSQL, Supabase, Docker, CI/CD, AI Integration",
    },
    seeks: {
      "@type": "Demand",
      name: "Full-Stack Engineer / Software Engineer roles",
      description:
        "Open to full-time remote roles, contract work, and high-impact freelance projects globally.",
    },
  };
}

export function websiteSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jaspreet Singh — Full-Stack Systems Engineer",
    url: siteUrl,
    description:
      "Portfolio of Jaspreet Singh — full-stack systems engineer specializing in Next.js, Flutter, DevOps, and AI integration.",
    author: {
      "@type": "Person",
      name: about.name,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/projects?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function profilePageSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${about.name} — Full-Stack Systems Engineer`,
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: about.name,
      jobTitle: "Full-Stack Systems Engineer",
      url: siteUrl,
      sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    },
  };
}

export function itemListSchema(siteUrl: string, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Jaspreet Singh",
    description:
      "Production systems built by Jaspreet Singh — full-stack engineer specializing in Next.js, Flutter, and AI integration.",
    url: `${siteUrl}/projects`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      description: p.desc,
      url: `${siteUrl}/projects/${p.id}`,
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
    url: project.liveUrl ?? `${siteUrl}/projects/${project.id}`,
    ...(project.liveUrl ? { installUrl: project.liveUrl } : {}),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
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
