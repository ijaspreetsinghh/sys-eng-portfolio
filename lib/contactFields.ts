// Shared by the contact form (client) and /api/contact (server) so options always match validation.

export const ENQUIRY_TYPES = [
  { value: "project", label: "A project" },
  { value: "role", label: "A job / role" },
  { value: "other", label: "Something else" },
] as const;

export const BUDGETS = ["", "Under $2k", "$2k–$10k", "$10k–$30k", "$30k+", "Not sure yet"] as const;
export const TIMELINES = ["", "ASAP", "Within a month", "1–3 months", "Just exploring"] as const;
