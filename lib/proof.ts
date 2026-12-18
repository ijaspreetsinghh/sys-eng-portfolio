// Proof and trust content. Sections that read from here render ONLY when an entry exists,
// so nothing placeholder-like ever appears on the live site. Add real data only.

export type Testimonial = {
  quote: string;
  /** Person's name, or a description if confidential, e.g. "Operations Head". */
  name: string;
  /** Role / company description, e.g. "Label manufacturer, Baddi". */
  role: string;
  /** Optional case study id from lib/data.ts projects, to link the quote to the work. */
  projectId?: string;
};

/**
 * Client quotes (anonymised is fine). Example shape:
 * { quote: "…", name: "Operations Head", role: "Label manufacturer, Baddi", projectId: "multi-tenant-erp" }
 */
export const testimonials: Testimonial[] = [];

export type Metric = { value: string; label: string };

/**
 * Measured results per case study (key = project id in lib/data.ts). Shown on cards and case studies.
 * Example: "multi-tenant-erp": [{ value: "3h → 0", label: "daily manual scheduling" }]
 */
export const projectMetrics: Record<string, Metric[]> = {};
