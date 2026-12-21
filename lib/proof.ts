// Proof and trust content. Nothing here is invented. Every section that reads from this file renders
// ONLY when real data exists, so no placeholder text ever reaches the live site.
// In `npm run dev` the empty slots show dashed "TODO" boxes so you can see exactly what to add.
// Full checklist of what to fill in: PLACEHOLDERS.md

/** True only while running `npm run dev`. Used to show TODO boxes for missing proof data. */
export const SHOW_TODOS = process.env.NODE_ENV === "development";

/* ───────────── Testimonials ───────────── */

export type Testimonial = {
  quote: string;
  /** Person's name, or a description if they want to stay anonymous, e.g. "Operations Head". */
  name: string;
  /** Role and company, e.g. "Operations Head, label manufacturer (Baddi)". */
  role: string;
  /** Optional LinkedIn profile or recommendation URL. */
  linkedin?: string;
  /** Optional case study id from lib/data.ts projects, to link the quote to the work. */
  projectId?: string;
  /** Marks a stand-in entry. Hidden in production, shown as a dashed card in dev. Delete the flag once real. */
  todo?: boolean;
};

/** Add real, permitted quotes here. Entries with `todo: true` never appear on the live site. */
export const testimonials: Testimonial[] = [
  {
    todo: true,
    quote: "TODO: a one or two sentence quote from a real client, with their permission.",
    name: "TODO: client name or description",
    role: "TODO: role, company",
    projectId: "multi-tenant-erp",
  },
  {
    todo: true,
    quote: "TODO: a second quote, or paste a LinkedIn recommendation (with permission).",
    name: "TODO: client name or description",
    role: "TODO: role, company",
    linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/",
  },
];

/** Optional "Worked with" logos. Put files in /public/logos and list them here. Empty = row hidden. */
export type ClientLogo = { name: string; src: string; url?: string };
export const clientLogos: ClientLogo[] = [];

/* ───────────── Case-study results ───────────── */

export type Metric = { value: string; label: string };

/**
 * Measured results per case study (key = project id in lib/data.ts). Shown as a strip on cards and pages.
 * Aim for 2 or 3 numbers, each with a unit and a timeframe in the label. Only add numbers you can defend.
 * Example: "multi-tenant-erp": [{ value: "3 h → 0", label: "daily manual scheduling, 2 sites, since launch" }]
 */
export const projectMetrics: Record<string, Metric[]> = {};

/* ───────────── Project media ───────────── */

export type ProjectMedia = {
  /** Files in /public, e.g. { src: "/work/bookdrive-1.webp", alt: "Instructor calendar view" } */
  screenshots?: { src: string; alt: string }[];
  /** Embed URL from YouTube (youtube-nocookie.com/embed/...), Loom (loom.com/embed/...) or Vimeo (player.vimeo.com/video/...). */
  video?: { url: string; title: string };
};
export const projectMedia: Record<string, ProjectMedia> = {};
