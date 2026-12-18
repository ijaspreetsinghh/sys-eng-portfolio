import Reveal from "@/components/Reveal";

const aiGroups = [
  {
    icon: "⬡",
    title: "AI Integration",
    items: [
      "OpenAI GPT-4 API — content generation, analysis, and embeddings",
      "Google Gemini API — multimodal processing and reasoning",
      "Prompt engineering with versioned prompt templates",
      "Cost optimization through smart caching and model selection",
    ],
  },
  {
    icon: "</>",
    title: "AI Development Workflow",
    items: [
      "Cursor IDE — AI-assisted coding and refactoring",
      "GitHub Copilot — accelerated development",
      "ChatGPT — architecture planning, debugging, and documentation",
      "AI-powered code review and optimization",
    ],
  },
  {
    icon: "◈",
    title: "Real-World AI Applications",
    items: [
      "Automated content generation pipelines",
      "AI-assisted data analysis and reporting",
      "Intelligent form validation and user input processing",
      "Natural language to SQL query generation",
    ],
  },
];

export default function AI() {
  return (
    <section id="ai" className="page-wrap">
      <Reveal direction="up">
      <div style={{ marginBottom: 32 }}>
        <p className="section-label" style={{ marginBottom: 8 }}>AI Engineering</p>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em", marginBottom: 6 }}>
          AI Engineering &amp; Workflow
        </h2>
        <p style={{ fontSize: "0.85rem", color: "var(--fg-dim)", maxWidth: 480, lineHeight: 1.6 }}>
          AI is a tool, not a product. I integrate AI APIs into production systems and use AI-assisted
          development to ship faster without sacrificing quality.
        </p>
      </div>
      </Reveal>

      <div className="grid-auto-260">
        {aiGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <div className="card" style={{ padding: "20px 22px" }}>
            {/* Card header */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.75rem",
                color: "var(--green)",
                background: "rgb(var(--accent-rgb) / 0.08)",
                border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                width: 26,
                height: 26,
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                {group.icon}
              </span>
              <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg)" }}>
                {group.title}
              </p>
            </div>

            {/* Bullet list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {group.items.map((item) => (
                <p key={item} className="list-item">{item}</p>
              ))}
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
