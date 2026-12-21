/**
 * Headline claims. Edit them HERE and every page, metadata block, JSON-LD and llms.txt updates.
 *
 * IMPORTANT: these values must match your LinkedIn profile and CV exactly. Recruiters and clients compare them.
 * - yearsExperience: years of professional work. Your timeline in lib/data.ts (about.experience) shows freelance work
 *   from May 2021, which is why this says 5. If you count the 2017-18 internship or other work, change the number
 *   and make sure LinkedIn shows the same dates.
 * - projectsDelivered: lib/data.ts lists fewer case studies than this. Keep the number only if you can list them on request.
 * - Countries are in lib/data.ts (COUNTRIES_SERVED).
 */
export const SITE_STATS = {
  yearsExperience: 5,
  projectsDelivered: 27,
} as const;

/** "5+" */
export const YEARS = `${SITE_STATS.yearsExperience}+`;
/** "27+" */
export const PROJECTS = `${SITE_STATS.projectsDelivered}+`;
/** "5+ years and 27+ projects", for descriptions and metadata. */
export const YEARS_AND_PROJECTS = `${YEARS} years and ${PROJECTS} projects`;
