// SEO extras per article (key = slug): key takeaways (snippet-friendly), FAQs (FAQPage schema),
// and related internal links (topic clusters between Insights, services and case studies).
import type { Faq } from "@/lib/serviceExtras";

export type ArticleExtras = {
  takeaways: string[];
  faqs: Faq[];
  related: { href: string; label: string }[];
};

export const articleExtras: Record<string, ArticleExtras> = {
  "why-your-ai-bill-spikes": {
    takeaways: [
      "AI bills usually spike because nothing limits the work each request can do, not because the model is expensive.",
      "The common causes are unbounded context, retry loops, one large model for every step, no caching, and no per-user limits.",
      "Measure tokens per feature and per user first, then cap context, output, rate and daily budget.",
    ],
    faqs: [
      { q: "What is the fastest way to reduce an OpenAI or Gemini bill?", a: "Log token usage per feature, then fix the biggest driver. Most often that means trimming conversation history and documents sent with each request, and capping output length." },
      { q: "Should I switch to a cheaper model?", a: "For simple steps such as classification or routing, yes. Keep the larger model for steps that need it, and compare quality on real requests before switching." },
      { q: "How do I stop one user from running up costs?", a: "Add per-user and per-IP rate limits, a maximum message and output length, and a hard daily budget with alerts on the server." },
    ],
    related: [
      { href: "/services/ai-product-stabilization", label: "AI Product Stabilisation service" },
      { href: "/insights/ai-mvp-to-production-checklist", label: "AI MVP to production checklist" },
      { href: "/insights/how-this-websites-ai-assistant-works", label: "A cost-capped assistant, explained" },
    ],
  },
  "ai-mvp-to-production-checklist": {
    takeaways: [
      "A demo has to work once; a product has to work for every user, every day, at a sensible cost.",
      "Production readiness covers four areas: reliability, cost, safety and data, and user experience.",
      "Start with visibility (cost and failure logging), then caps and timeouts, then grounding and structured output.",
    ],
    faqs: [
      { q: "When is an AI MVP ready for production?", a: "When responses are validated, every model call has a timeout and fallback, costs are logged and capped, keys are server-side, and users get clear loading and error states." },
      { q: "Do I need to rebuild my AI prototype?", a: "Usually not. Most prototypes can be hardened in place by adding validation, limits, logging and better error handling around the existing model calls." },
    ],
    related: [
      { href: "/services/ai-product-stabilization", label: "AI Product Health Check" },
      { href: "/insights/why-your-ai-bill-spikes", label: "Why AI bills spike" },
      { href: "/work/bookdrive", label: "BookDrive case study (AI validation layers)" },
    ],
  },
  "rag-vs-fine-tuning-business-assistant": {
    takeaways: [
      "For assistants that answer from company knowledge, start with retrieval (RAG), not fine-tuning.",
      "Retrieval keeps answers current, can cite sources, and lets you control what the assistant may use.",
      "Fine-tuning helps for strict formats or narrow high-volume tasks, and only after measuring a real gap.",
    ],
    faqs: [
      { q: "What is RAG in simple terms?", a: "Retrieval-augmented generation looks up the relevant parts of your content when a question is asked and gives them to the model alongside the question." },
      { q: "Is fine-tuning more accurate than RAG?", a: "Not for factual company knowledge. Fine-tuning changes behaviour and style; it doesn't reliably teach facts that change, and it can't cite sources." },
      { q: "Do small websites need RAG?", a: "Often not. If the relevant content fits in the model's context, sending it directly is simpler and cheaper." },
    ],
    related: [
      { href: "/services/ai-development", label: "AI & ML Integration service" },
      { href: "/insights/how-this-websites-ai-assistant-works", label: "How this site's assistant works" },
    ],
  },
  "how-this-websites-ai-assistant-works": {
    takeaways: [
      "The assistant answers only from this website's content and says when it doesn't know.",
      "It returns structured JSON, and every suggested link is checked against real pages on the server.",
      "Rate limits, length caps and timeouts keep running costs predictable.",
    ],
    faqs: [
      { q: "Which model powers the assistant?", a: "Google Gemini, called from a server route so the API key never reaches the browser." },
      { q: "Can this be built for my business?", a: "Yes. The same pattern works for customer support, internal knowledge, sales qualification and onboarding, grounded in your own content." },
    ],
    related: [
      { href: "/services/ai-development", label: "AI & ML Integration service" },
      { href: "/insights/rag-vs-fine-tuning-business-assistant", label: "RAG vs fine-tuning" },
      { href: "/contact", label: "Discuss an assistant for your product" },
    ],
  },
  "how-to-hire-an-ai-engineer": {
    takeaways: [
      "Hire for production experience, not demos: ask what happened after launch.",
      "A good AI Engineer talks about cost, failure handling and evaluation as much as about models.",
      "Full-stack skills matter: most AI work is the system around the model.",
    ],
    faqs: [
      { q: "What is the difference between an AI Engineer and an ML Engineer?", a: "An ML Engineer typically trains and deploys models. An AI Engineer typically builds products on top of existing models: integration, retrieval, evaluation, cost control and the application around them." },
      { q: "What should an AI Engineer portfolio show?", a: "Live AI features with real users, the guardrails behind them, how costs and failures were handled, and measured results where possible." },
    ],
    related: [
      { href: "/hire", label: "Recruiter summary for Jaspreet Singh" },
      { href: "/services/ai-development", label: "AI & ML Integration service" },
    ],
  },
};
