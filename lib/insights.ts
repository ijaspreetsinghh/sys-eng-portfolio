// Insights articles. Plain data so pages, sitemap, schema and OG images stay in sync.
// Block types: "p" paragraph, "h2" heading, "ul" bullet list. **bold** is supported inside text.

export type Block = { type: "p" | "h2"; text: string } | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string;
  readMins: number;
  tags: string[];
  /** Service the article leads to (href in lib/data.ts services). */
  service: { href: string; label: string };
  lead: string;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "why-your-ai-bill-spikes",
    title: "Why your AI app's bill spikes (and how to cap it)",
    description:
      "The usual causes of runaway LLM costs in production AI apps, and the engineering controls that keep model spend predictable.",
    date: "2026-12-18",
    readMins: 5,
    tags: ["LLM cost", "AI in production", "Gemini", "OpenAI"],
    service: { href: "/services/ai-product-stabilization", label: "AI Product Stabilisation" },
    lead:
      "Most AI products don't get expensive because the model is expensive. They get expensive because nothing in the system limits how much work each request is allowed to do. The fixes are engineering, not negotiation with your provider.",
    body: [
      { type: "h2", text: "Where the money usually goes" },
      {
        type: "ul",
        items: [
          "**Unbounded context.** Every message re-sends the whole chat history, long documents or a bloated system prompt. Cost grows with every turn.",
          "**Retry loops.** A timeout or malformed response triggers an automatic retry, sometimes several, and each one is billed.",
          "**One big model for everything.** Classification, routing and short replies run on the same large model as complex reasoning.",
          "**No caching.** The same questions and the same document chunks are processed again and again.",
          "**No per-user limits.** One heavy user, a bot, or a bug in a client app can generate thousands of calls.",
          "**Uncapped output.** Responses with no maximum length, or reasoning settings left higher than the task needs.",
        ],
      },
      { type: "h2", text: "Controls that keep spend predictable" },
      {
        type: "ul",
        items: [
          "**Measure per feature.** Log tokens in and out per request, tagged by feature and user, before changing anything. You can't cap what you can't see.",
          "**Budget the context.** Trim history to the last few turns, summarise older ones, and send only the document chunks the question needs.",
          "**Right-size models.** Route simple steps to a small, fast model and keep the large model for the steps that need it.",
          "**Cache deliberately.** Cache stable answers and embeddings, and use your provider's prompt caching for long fixed prefixes.",
          "**Cap everything.** Set maximum output tokens, rate limits per user and IP, request timeouts, and a hard daily budget with alerts.",
          "**Fail cheaply.** Retry once with backoff at most, then return a clear fallback instead of looping.",
        ],
      },
      { type: "h2", text: "A quick self-check" },
      {
        type: "p",
        text: "If you can't answer \"what did each feature cost yesterday, and who used it most?\" within a minute, start there. Once spend is visible, the biggest one or two drivers are usually obvious and fixable in days, not months. If you want a second pair of eyes, the [AI Product Health Check](/services/ai-product-stabilization) covers exactly this.",
      },
    ],
  },
  {
    slug: "ai-mvp-to-production-checklist",
    title: "Taking an AI MVP to production: a practical checklist",
    description:
      "What changes when an AI prototype meets real users: reliability, cost, safety and UX checks to run before you scale.",
    date: "2026-12-18",
    readMins: 6,
    tags: ["AI MVP", "Production readiness", "LLM apps"],
    service: { href: "/services/ai-product-stabilization", label: "AI Product Stabilisation" },
    lead:
      "A demo only has to work once. A product has to work for every user, every day, at a cost that makes sense. This checklist covers what usually breaks in between.",
    body: [
      { type: "h2", text: "Reliability" },
      {
        type: "ul",
        items: [
          "Responses are **structured** (for example JSON with a schema) and validated on the server before they reach the UI.",
          "Every model call has a **timeout**, a single bounded retry, and a fallback message.",
          "Answers are **grounded** in your own data where accuracy matters, and the assistant can say \"I don't know\".",
          "You keep a small set of **test prompts** with expected behaviour, and run them before each release.",
        ],
      },
      { type: "h2", text: "Cost" },
      {
        type: "ul",
        items: [
          "Token usage is **logged per feature and per user**.",
          "Output length, context size, rate limits and a **daily budget** are capped.",
          "Simple steps use **smaller models**; repeated work is cached.",
        ],
      },
      { type: "h2", text: "Safety and data" },
      {
        type: "ul",
        items: [
          "API keys live **only on the server**, never in the browser or mobile app.",
          "Only the data a request needs is sent to the model; sensitive fields are removed first.",
          "User input is treated as untrusted: instructions inside it can't change the system's rules or trigger actions on their own.",
          "Any action the AI can take (sending email, editing records) is **checked and limited** server-side.",
        ],
      },
      { type: "h2", text: "User experience" },
      {
        type: "ul",
        items: [
          "Clear loading states, so a slow answer doesn't look like a broken app.",
          "Honest labels: users know they are talking to AI and what it can and can't do.",
          "An easy way to reach a person when the AI can't help.",
          "Errors explain what happened and what to do next.",
        ],
      },
      { type: "h2", text: "Where to start" },
      {
        type: "p",
        text: "If several of these are missing, don't fix them all at once. Start with visibility (logging cost and failures), then caps and timeouts, then grounding and structured output. Those three steps remove most production surprises. For the cost side in detail, see [why AI bills spike and how to cap them](/insights/why-your-ai-bill-spikes).",
      },
    ],
  },
  {
    slug: "rag-vs-fine-tuning-business-assistant",
    title: "RAG or fine-tuning for a business AI assistant?",
    description:
      "A plain-language comparison of retrieval-augmented generation and fine-tuning for assistants that answer from company knowledge.",
    date: "2026-12-18",
    readMins: 5,
    tags: ["RAG", "Fine-tuning", "AI assistants"],
    service: { href: "/services/ai-development", label: "AI & ML Integration" },
    lead:
      "If you want an assistant that answers questions about your products, policies or documents, the first decision is how it gets that knowledge. For most businesses the answer is retrieval first, and fine-tuning rarely or never.",
    body: [
      { type: "h2", text: "What each one does" },
      {
        type: "p",
        text: "**Retrieval-augmented generation (RAG)** looks up the relevant parts of your content at question time and gives them to the model with the question. **Fine-tuning** trains a model further on examples so its default behaviour changes.",
      },
      { type: "h2", text: "When retrieval is the better choice" },
      {
        type: "ul",
        items: [
          "Your information **changes**: prices, stock, policies, documentation. Update the content and the answers change immediately.",
          "You need **sources**. Retrieval can show which document an answer came from.",
          "You need **control**. You can restrict what the assistant may answer from, per user or per team.",
          "You want to **start quickly** without collecting training data.",
        ],
      },
      { type: "h2", text: "When fine-tuning can help" },
      {
        type: "ul",
        items: [
          "You need a very consistent **format or tone** that prompting can't achieve reliably.",
          "A narrow, repetitive task (for example classifying tickets) where a smaller tuned model is cheaper at high volume.",
          "You already have a large set of good input/output examples.",
        ],
      },
      { type: "h2", text: "A sensible order" },
      {
        type: "p",
        text: "Start with good prompts and retrieval over clean content. Measure answer quality on real questions. Only consider fine-tuning if a specific, measured gap remains. Many assistants never need it, and skipping it keeps the system cheaper and easier to update.",
      },
      {
        type: "p",
        text: "For small knowledge bases, even retrieval can be overkill: if all the relevant content fits comfortably in the model's context, sending it directly is simpler. [The assistant on this website](/insights/how-this-websites-ai-assistant-works) works that way.",
      },
    ],
  },
  {
    slug: "how-this-websites-ai-assistant-works",
    title: "How this website's AI assistant works",
    description:
      "A behind-the-scenes look at a grounded, cost-capped AI assistant: knowledge from site data, structured output, link validation and rate limits.",
    date: "2026-12-18",
    readMins: 4,
    tags: ["Case study", "Gemini", "AI assistants"],
    service: { href: "/services/ai-development", label: "AI & ML Integration" },
    lead:
      "The assistant in the corner of this site is a small production AI feature, built the same way I build them for clients. Here is what it does and the guardrails behind it.",
    body: [
      { type: "h2", text: "What it does" },
      {
        type: "ul",
        items: [
          "Answers questions about my experience, projects and services.",
          "Matches a visitor's problem to relevant services and case studies, with links.",
          "Drafts a short project brief the visitor can send through the contact form or bring to a call.",
        ],
      },
      { type: "h2", text: "Grounded in site content only" },
      {
        type: "p",
        text: "Its knowledge is generated from the same data that renders this website, so it can't drift from what the pages say. The instructions tell it to answer only from that knowledge, to say when it doesn't know, and never to invent clients, numbers or prices.",
      },
      { type: "h2", text: "Structured, validated output" },
      {
        type: "p",
        text: "The model (Google Gemini) returns JSON with a fixed schema: a reply, suggested links, an optional brief and follow-up questions. The server checks every suggested link against the list of real pages and drops anything else, so the assistant can't send visitors to made-up URLs.",
      },
      { type: "h2", text: "Cost and abuse controls" },
      {
        type: "ul",
        items: [
          "The API key stays on the server.",
          "Message length, conversation length and output length are capped.",
          "Each visitor is rate-limited, and requests time out instead of hanging.",
          "The assistant's code only loads when someone opens it, so it doesn't slow the site down for everyone else.",
        ],
      },
      { type: "h2", text: "Why this matters for your product" },
      {
        type: "p",
        text: "The same pattern works for customer support, internal knowledge, sales qualification or onboarding: ground the model in your data, constrain its output, validate it on the server, and cap usage. That's what turns a chatbot demo into a feature you can leave running. It's the core of my [AI & ML Integration](/services/ai-development) work.",
      },
    ],
  },
  {
    slug: "how-to-hire-an-ai-engineer",
    title: "How to hire an AI Engineer: 8 questions that reveal real experience",
    description:
      "What to ask when hiring an AI Engineer or AI consultant, and the answers that separate production experience from demo experience.",
    date: "2026-12-19",
    readMins: 5,
    tags: ["Hiring", "AI Engineer", "AI consultant"],
    service: { href: "/hire", label: "Recruiter summary" },
    lead:
      "Almost anyone can build an impressive AI demo in an afternoon. The hard part, and the part you are paying for, is everything after the demo. These questions help you tell the difference in an interview or a sales call.",
    body: [
      { type: "h2", text: "The questions" },
      {
        type: "ul",
        items: [
          "**\"Tell me about an AI feature you shipped that real users depend on. What broke after launch?\"** Production experience comes with stories about failures and fixes.",
          "**\"How did you control model costs?\"** Listen for token logging, caps, caching and model routing, not \"we used a cheaper model\".",
          "**\"How do you know the answers are good?\"** Look for test sets, evaluation on real questions, and monitoring, not \"it looked right\".",
          "**\"What happens when the model is slow or returns garbage?\"** Expect timeouts, validation, fallbacks and clear error messages.",
          "**\"How do you stop the AI from making things up?\"** Grounding in source data, structured output and permission to say \"I don't know\".",
          "**\"Where does the API key live, and what data do you send to the model?\"** The key belongs on the server; only necessary data should leave it.",
          "**\"When would you not use AI for this?\"** Good engineers suggest simpler solutions when they're better.",
          "**\"Can you build the rest of the product too?\"** Most AI work is the application around the model: APIs, data, UI and deployment.",
        ],
      },
      { type: "h2", text: "Red flags" },
      {
        type: "ul",
        items: [
          "Only demos and notebooks, no live product with users.",
          "No answer about costs, or \"the client handles that\".",
          "Promising accuracy without describing how it's measured.",
        ],
      },
      { type: "h2", text: "Green flags" },
      {
        type: "p",
        text: "Specific numbers from past work, a clear explanation of trade-offs, and honest limits. The best answers sound less like magic and more like engineering.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
