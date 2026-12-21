import { YEARS_AND_PROJECTS } from "@/lib/site-stats";
import { projects as allProjects, about, SOCIAL_LINKS, studio, services, locations, COUNTRIES_SERVED } from "@/lib/data";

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
    jobTitle: "AI Engineer & Full-Stack Developer",
    description:
      `AI Engineer and full-stack developer with ${YEARS_AND_PROJECTS} delivered for clients in the United Kingdom, United States, India and Canada: LLM integration, AI assistants, AI workflows, SaaS platforms, ERP systems and mobile apps. Available for freelance AI and software projects.`,
    url: siteUrl,
    email: SOCIAL_LINKS.email,
    image: `${siteUrl}/jaspreetsingh.webp`,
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
      "AI Engineering",
      "Generative AI",
      "LLM Integration",
      "Google Gemini API",
      "Prompt Engineering",
      "AI Workflow Automation",
      "Machine Learning Integration",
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
      name: "AI Engineer",
      occupationLocation: {
        "@type": "Country",
        name: "India",
      },
      skills:
        "LLM integration, Google Gemini API, OpenAI API, prompt engineering, AI workflows, Python, Next.js, React, TypeScript, Node.js, PostgreSQL, Supabase, Flutter, Docker, CI/CD, SaaS architecture",
    },
    founder: {
      "@type": "Organization",
      name: studio.name,
      url: studio.url,
    },
    seeks: {
      "@type": "Demand",
      name: "Freelance AI projects and technology partnerships",
      description:
        "Available for freelance AI and software projects, long-term client work, and technology partnerships with businesses that need AI or custom software.",
    },
  };
}

export function websiteSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    url: siteUrl,
    description:
      "Portfolio of Jaspreet Singh — AI Engineer and full-stack developer specialising in LLM integration, AI workflows, Next.js, Python and Flutter. Available for freelance AI and software projects.",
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
    name: `${about.name} — AI Engineer & Full-Stack Developer`,
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: about.name,
      jobTitle: "AI Engineer & Full-Stack Developer",
      url: siteUrl,
      sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    },
  };
}

export function professionalServiceSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Jaspreet Singh — AI & Software Development Services",
    url: siteUrl,
    description:
      "AI and ML integration, AI product stabilisation, and custom software development including web, SaaS, ERP, mobile apps and business automation. Serving businesses in the UK, USA, India and Canada, and open to clients worldwide.",
    provider: {
      "@type": "Person",
      name: about.name,
      url: siteUrl,
    },
    areaServed: [
      ...COUNTRIES_SERVED.map((name) => ({ "@type": "Country", name })),
      { "@type": "AdministrativeArea", name: "Punjab" },
      { "@type": "City", name: "Hoshiarpur" },
      { "@type": "AdministrativeArea", name: "Worldwide (Remote)" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI & Software Development Services",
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
      ...COUNTRIES_SERVED.map((name) => ({ "@type": "Country", name })),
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
      "Production systems built by Jaspreet Singh — AI Engineer and full-stack developer: AI products, SaaS, ERP and mobile apps.",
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

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(
  siteUrl: string,
  a: { slug: string; title: string; description: string; date: string; updated?: string }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    url: `${siteUrl}/insights/${a.slug}`,
    mainEntityOfPage: `${siteUrl}/insights/${a.slug}`,
    image: `${siteUrl}/insights/${a.slug}/opengraph-image`,
    author: { "@type": "Person", name: about.name, url: siteUrl, jobTitle: "AI Engineer" },
    publisher: { "@type": "Person", name: about.name, url: siteUrl },
  };
}
