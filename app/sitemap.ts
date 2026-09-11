import type { MetadataRoute } from "next";
import { projects, services, industries, locations } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";
const LAST_MODIFIED = new Date("2026-09-11");

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/work/${p.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE_URL}${s.href}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const industryEntries: MetadataRoute.Sitemap = industries.map((i) => ({
    url: `${SITE_URL}${i.href}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const locationEntries: MetadataRoute.Sitemap = locations.map((l) => ({
    url: `${SITE_URL}${l.href}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [
    { url: SITE_URL,                          lastModified: LAST_MODIFIED, changeFrequency: "monthly",  priority: 1.0 },
    { url: `${SITE_URL}/work`,                lastModified: LAST_MODIFIED, changeFrequency: "monthly",  priority: 0.9 },
    { url: `${SITE_URL}/services`,            lastModified: LAST_MODIFIED, changeFrequency: "monthly",  priority: 0.9 },
    { url: `${SITE_URL}/about`,               lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.8 },
    { url: `${SITE_URL}/contact`,             lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.8 },
    { url: `${SITE_URL}/stack`,               lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.7 },
    { url: `${SITE_URL}/studio`,              lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.7 },
    { url: `${SITE_URL}/industries`,          lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.7 },
    { url: `${SITE_URL}/locations`,           lastModified: LAST_MODIFIED, changeFrequency: "yearly",   priority: 0.6 },
    ...serviceEntries,
    ...industryEntries,
    ...locationEntries,
    ...projectEntries,
  ];
}
