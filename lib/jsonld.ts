import { projects as allProjects } from "@/lib/data";

type Project = (typeof allProjects)[number];

// XSS-safe serialization — replaces < with \u003c
export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export function personSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jaspreet Singh",
    jobTitle: "Full-Stack Systems Engineer",
    url: siteUrl,
    sameAs: [
      "https://github.com/ijaspreetsinghh",
      "https://www.linkedin.com/in/ijaspreetsinghh/",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Python",
      "PostgreSQL",
      "Supabase",
      "Node.js",
      "DevOps",
      "CI/CD",
      "Docker",
      "AI Integration",
    ],
  };
}

export function itemListSchema(siteUrl: string, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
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
    applicationCategory: "WebApplication",
    author: { "@type": "Person", name: "Jaspreet Singh" },
    url: `${siteUrl}/projects/${project.id}`,
  };
}
