// Proof and trust content: testimonials, logos, case-study results and project media.
// Sections that read from this file render only when data exists.

/** Dev-only TODO boxes for missing proof data. Turned off: empty slots render nothing in dev and production. */
export const SHOW_TODOS = false;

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

export const testimonials: Testimonial[] = [
  {
    quote:
      "Jaspreet builds systems, not just features. He takes fragmented, manual processes and turns them into structured, scalable and reliable solutions, and he thinks beyond development to maintainability, automation and long-term reliability. He communicates clearly, takes ownership of his work, and understands both the technical requirements and the bigger business picture.",
    name: "Rohini Sharma",
    role: "QA Manager, Six Sigma & ISO 9001 consultant",
    linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/details/recommendations/",
    projectId: "rohini-sharma-consulting",
  },
  {
    quote:
      "A highly skilled, dependable and professional colleague. His technical knowledge in software engineering, automation and scalable systems is impressive. He is a problem-solver with a practical mindset, communicates clearly, and understands complex requirements and works them into effective solutions.",
    name: "Sudhir Prajapati",
    role: "Plant Head, Flexographic & Security Label Printing",
    linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/details/recommendations/",
  },
  {
    quote:
      "He consistently delivered outstanding results, quickly mastering new technologies and contributing valuable ideas. His problem-solving skills, dedication and eagerness to learn were key assets to our projects. I highly recommend Jaspreet.",
    name: "Rakesh Kajla",
    role: "CEO & UI/UX Designer, Codrity Technologies",
    linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/details/recommendations/",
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
export const projectMetrics: Record<string, Metric[]> = {
  looppack: [
    { value: "3", label: "parties on one platform: customers, manufacturers, auditors" },
    { value: "Pilot", label: "vendor and customer onboarding under way" },
  ],
  proofcheck: [
    { value: "4", label: "checks per artwork: text, colour, barcode, regulatory copy" },
    { value: "Pre-plate", label: "errors caught before plates are made" },
  ],
  gateflow: [
    { value: "~70%", label: "faster visitor check-in than the paper register" },
    { value: "1 console", label: "people, vehicles, material and evacuation muster" },
  ],
  bookdrive: [
    { value: "+35%", label: "weekly practice sessions, first 3 months after launch" },
    { value: "+18%", label: "mock theory-test pass rate" },
    { value: "~5 h/wk", label: "instructor admin saved by automated reminders" },
  ],
  "site-assistant": [
    { value: "20 / 10 min", label: "requests allowed per IP" },
    { value: "1,024", label: "max output tokens per answer" },
    { value: "0", label: "unchecked links shown to visitors" },
  ],
  "multi-tenant-erp": [
    { value: "3 h → 0", label: "daily manual scheduling, across all sites" },
    { value: "100%", label: "orders tracked live from intake to dispatch" },
    { value: "~30%", label: "fewer production delays, first 6 months" },
  ],
  traineasy: [
    { value: "+25%", label: "member retention after 6 months" },
    { value: "40%+", label: "of active members installed the PWA" },
  ],
  "urban-route-nemt": [
    { value: "100%", label: "of dispatch moved off the phone" },
    { value: "~60%", label: "fewer missed pickups" },
    { value: "3 apps", label: "admin, driver and passenger in real-time sync" },
  ],
  "traineasy-mobile": [
    { value: "Live", label: "on the Google Play Store" },
    { value: "~40%", label: "less coach admin time on memberships and plans" },
  ],
  petspos: [
    { value: "~30%", label: "fewer stockouts in pilot stores" },
    { value: "0", label: "sales lost during connectivity drops (offline-first)" },
    { value: "3", label: "platforms: desktop, web and mobile" },
  ],
  voicify: [
    { value: "0 bytes", label: "of audio sent to a server" },
    { value: "100%", label: "on-device transcription" },
  ],
  "sanandin-infotech": [
    { value: "95+", label: "Lighthouse performance, accessibility and SEO" },
    { value: "< 4 wks", label: "from launch to first inbound enquiry" },
  ],
  "vision-immigration": [
    { value: "2×", label: "inbound enquiries compared with the previous site" },
    { value: "0", label: "developer hours needed to publish content" },
  ],
  "rohini-sharma-consulting": [
    { value: "11", label: "downloadable PDF and Excel templates" },
    { value: "1", label: "interactive audit-readiness calculator" },
  ],
  "marks-group-label-manufacturer": [
    { value: "13", label: "stage process walkthrough for buyers" },
    { value: "5", label: "sectors: pharma, beverage, wines & spirits, cosmetics, FMCG" },
  ],
};

/* ───────────── Project media ───────────── */

export type ProjectMedia = {
  /** Files in /public, e.g. { src: "/work/bookdrive-1.webp", alt: "Instructor calendar view" } */
  screenshots?: { src: string; alt: string }[];
  /** Embed URL from YouTube (youtube-nocookie.com/embed/...), Loom (loom.com/embed/...) or Vimeo (player.vimeo.com/video/...). */
  video?: { url: string; title: string };
};
export const projectMedia: Record<string, ProjectMedia> = {};
