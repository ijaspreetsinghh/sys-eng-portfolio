// FAQs and entry offers for service pages (key = service id in lib/data.ts).
// FAQs are rendered on the page and emitted as FAQPage structured data.

export type Faq = { q: string; a: string };

export const serviceFaqs: Record<string, Faq[]> = {
  "ai-development": [
    {
      q: "How much does it cost to add AI to my product?",
      a: "It depends on scope. After a free 30-minute call I send a written plan and a quote before any work starts. Ongoing model (API) costs are estimated up front and capped in the design, so running costs stay predictable.",
    },
    {
      q: "Which AI models do you work with?",
      a: "Google Gemini and the OpenAI API in production, plus on-device speech recognition where data must stay on the phone. The model is chosen per task for quality, speed and cost, not by default.",
    },
    {
      q: "Will an AI assistant make things up?",
      a: "Grounding reduces this a lot. The assistant answers only from your content, returns structured responses that are validated on the server, and says when it doesn't know. The assistant on this website is built that way.",
    },
    {
      q: "Can you add AI to our existing product?",
      a: "Yes. Most AI work goes into products that already exist. I work in Next.js, React, Node.js, Python, Flutter and Supabase codebases and add AI features without a rewrite.",
    },
    {
      q: "How do you keep our data safe?",
      a: "API keys stay on the server, only the data a request needs is sent to the model, and public endpoints get rate limits and input checks. Data handling is agreed with you before anything is built.",
    },
  ],
  "ai-product-stabilization": [
    {
      q: "Our AI bill keeps spiking. Can you fix it?",
      a: "Usually, yes. Spikes tend to come from a few causes: unbounded prompts and context, retry loops, no caching, an oversized model for simple steps, and no per-user limits. I measure where the money goes first, then fix the biggest drivers.",
    },
    {
      q: "Do you need to rebuild our product?",
      a: "Rarely. I review what you have, keep what works, and fix the highest-impact problems in place. A rebuild is only suggested when it is clearly cheaper than repair.",
    },
    {
      q: "What do I get from the AI Product Health Check?",
      a: "A written report covering cost drivers and quick savings, reliability issues (wrong answers, timeouts, failures), UX problems, and a prioritised fix plan with effort estimates.",
    },
    {
      q: "How long does it take?",
      a: "The health check takes about a week. Fixes are scoped from the report, so you know the plan before committing to anything further.",
    },
    {
      q: "Which stacks can you take over?",
      a: "Next.js, React, Node.js, Python and Flutter apps, with Supabase or PostgreSQL, deployed on Vercel or a VPS, using the Gemini or OpenAI APIs.",
    },
  ],
};

export type Offer = {
  name: string;
  duration: string;
  summary: string;
  includes: string[];
  after: string;
};

export const serviceOffers: Record<string, Offer> = {
  "ai-product-stabilization": {
    name: "AI Product Health Check",
    duration: "About 1 week · fixed scope, price agreed before we start",
    summary: "A focused review of your AI product to find what is costing money, breaking, or confusing users.",
    includes: [
      "Cost breakdown: where tokens and money go, plus quick savings",
      "Reliability review: wrong answers, timeouts, failures and retries",
      "UX review: loading states, error messages, trust signals",
      "Prioritised fix plan with effort estimates",
    ],
    after: "Then you decide: I implement the fixes, your team does, or we stop there.",
  },
};
