// Client-safe options for the private writing assistant (no profile data here).
export const MODE_OPTIONS = [
  { id: "cover-letter", label: "Cover letter", jobLabel: "Job description", placeholder: "Paste the full job description here…" },
  { id: "recruiter-reply", label: "Recruiter reply", jobLabel: "Their message or the role", placeholder: "Paste the recruiter's message, or describe the role…" },
  { id: "proposal", label: "Client proposal", jobLabel: "Client brief", placeholder: "Paste the client's brief or describe their project…" },
  { id: "cv-summary", label: "CV summary", jobLabel: "Job description", placeholder: "Paste the job description to tailor your CV summary to…" },
] as const;

export const TONES = ["Professional", "Warm and personable", "Direct and concise", "Confident and ambitious"] as const;

export const LENGTHS = {
  short: "about 150 words",
  standard: "about 250 to 300 words",
  detailed: "about 400 words",
} as const;
export type LengthId = keyof typeof LENGTHS;
