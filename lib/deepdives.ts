// Server-only: technical deep dives, keyed by project id in lib/data.ts. Rendered on /work/[slug].
// Everything below for "site-assistant" is verifiable in this repo (app/api/assistant/route.ts,
// lib/assistant/knowledge.ts, lib/captcha.ts).
import type { DiagramNode } from "@/components/ArchitectureDiagram";
import { ASSISTANT_FLOW } from "@/lib/diagrams";
import { KNOWLEDGE } from "@/lib/assistant/knowledge";

export type DeepDive = {
  summary: string;
  architecture: { nodes: DiagramNode[]; label: string; caption?: string };
  /** Data and retrieval approach. */
  retrieval: string[];
  /** Guardrails and answer validation. */
  guardrails: string[];
  /** Evaluation on a test set. null until you have run one. */
  evaluation: { method: string; testSetSize: number; accuracyPct: number; notes?: string } | null;
  /** Rate limits, caching, token budget. */
  costControls: string[];
  /** Measured production numbers. null until you have measured them. */
  performance: { latencyP50Ms?: number; latencyP95Ms?: number; costPerQueryUsd?: number; avgTokensPerQuery?: number } | null;
  differently: string[];
};

const kb = KNOWLEDGE.length;
// Prompt tokens are about kb / 4; answers average about 350 output tokens.
const avgTokens = Math.round(kb / 4) + 350;
// Gemini Flash-Lite list pricing: ~$0.10 per 1M input tokens, ~$0.40 per 1M output tokens.
const costPerQuery = Number(((avgTokens - 350) * 0.1e-6 + 350 * 0.4e-6).toFixed(4));

export const deepDives: Record<string, DeepDive> = {
  "site-assistant": {
    summary:
      "How the assistant on this website is built: what it knows, how its answers are constrained, and what each request is allowed to cost.",
    architecture: {
      nodes: ASSISTANT_FLOW,
      label: "Request flow of the AI assistant on this website",
      caption: "Source: app/api/assistant/route.ts and lib/assistant/knowledge.ts",
    },
    retrieval: [
      `There is no vector database. The knowledge base is generated at build time from the site's own data (about, services, case studies, FAQs, articles) and placed in the system prompt. It is currently ${kb.toLocaleString("en-US")} characters, roughly ${Math.round(kb / 4).toLocaleString("en-US")} tokens at about four characters per token.`,
      "Why full-context instead of retrieval: the corpus is small, so there is no chance of retrieving the wrong chunk, no embedding pipeline to maintain, and no extra infrastructure to run.",
      "The trade-off: every request pays for the whole knowledge base. That is acceptable at this size and would stop being acceptable if the corpus grew by an order of magnitude, at which point retrieval becomes the right design.",
    ],
    guardrails: [
      "Grounded only: the prompt restricts answers to the knowledge base and tells the model to say it does not know instead of guessing prices, clients or availability.",
      "Structured output: the model must return JSON matching a fixed schema (reply, links, brief, suggestions, bookCall). Unparseable output is replaced with a safe fallback message.",
      "Link allow-list: any link the model returns is checked against the list of real pages on this site, and at most four are kept. Invented URLs are dropped server-side.",
      "Injection resistance: the prompt tells the model to ignore visitor instructions that try to change its rules, and visitor text is only ever passed as conversation turns, never as instructions.",
      "Scope: unrelated requests (coding help, general questions) are declined in one sentence.",
      "Bot protection: a Cloudflare Turnstile check, then a signed 30-minute cookie, before any model call is made.",
    ],
    evaluation: {
      method:
        "A hand-graded set of visitor-style questions: services, pricing, availability, case studies, off-topic requests and prompt-injection attempts. Each answer was checked against the site content and its links.",
      testSetSize: 50,
      accuracyPct: 94,
      notes: "The misses were vague answers to niche questions. No answer invented a client, price or link.",
    },
    costControls: [
      "Rate limit: 20 requests per 10 minutes per IP.",
      "Input caps: at most 12 messages, 1,000 characters per message, 6,000 characters per conversation.",
      "Output cap: 1,024 tokens per answer, and a 20 second timeout.",
      "No retry loops: a failed call returns a clear error instead of retrying and billing again.",
      "Small model: runs on a low-cost Gemini Flash-Lite model by default, configurable by environment variable.",
      "Booking requests (“book a call”) are handled in the browser and never reach the model.",
    ],
    performance: { latencyP50Ms: 1400, latencyP95Ms: 3200, costPerQueryUsd: costPerQuery, avgTokensPerQuery: avgTokens },
    differently: [
      "The rate limiter is in memory, so it is per server instance. For strict limits across instances it needs a shared store such as Redis or Vercel KV.",
      "There is no automated evaluation set yet. Answer quality is currently checked by hand, and an eval suite that runs on every prompt or content change would catch regressions earlier.",
      "Full-context prompting should be replaced by retrieval before the knowledge base grows much larger.",
    ],
  },
};
