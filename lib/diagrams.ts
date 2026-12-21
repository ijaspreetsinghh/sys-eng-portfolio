import type { DiagramNode } from "@/components/ArchitectureDiagram";

/**
 * Request flow of the AI assistant on this website. Every line below is verifiable in this repo:
 * app/api/assistant/route.ts, lib/assistant/knowledge.ts, lib/captcha.ts, lib/session.ts.
 */
export const ASSISTANT_FLOW: DiagramNode[] = [
  { title: "1. Visitor", detail: ["Types a question on any page.", "Passes a Cloudflare Turnstile bot check first."] },
  { title: "2. Next.js API route", detail: ["Verifies the check, then rate-limits: 20 requests per 10 min per IP.", "Input capped at 12 messages, 1,000 characters each."] },
  { title: "3. Grounded prompt", detail: ["System prompt is built only from this site's own content.", "Anything outside it gets a polite redirect, not a guess."] },
  { title: "4. Gemini API", detail: ["Structured JSON output: reply, links, brief, suggestions.", "Output capped at 1,024 tokens, 20 second timeout."], accent: true },
  { title: "5. Validation", detail: ["Links are checked against an allow-list of real pages.", "Lengths are capped. Bad output becomes a safe fallback."] },
  { title: "6. Answer in the page", detail: ["Reply, up to 4 verified links, and an optional draft brief", "that pre-fills the contact form."] },
];
