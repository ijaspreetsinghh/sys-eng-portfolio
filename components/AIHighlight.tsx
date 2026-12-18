import Link from "next/link";
import Reveal from "@/components/Reveal";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";

const pillars = [
  {
    icon: "✦",
    title: "AI assistants on your own data",
    desc: "Customer- or staff-facing assistants that answer only from your content, link to the right page or document, and hand the conversation to a person when needed.",
    href: "/services/ai-development",
  },
  {
    icon: "⬡",
    title: "AI workflows & automation",
    desc: "LLM steps inside real business processes: reading documents, extracting data, classifying requests, drafting replies and reports, with checks before anything goes out.",
    href: "/services/ai-development",
  },
  {
    icon: "◎",
    title: "AI product stabilisation",
    desc: "Half-built AI app or prototype? I make it production-ready: cost controls that stop billing spikes, reliable structured answers, graceful failures, and a UX that feels finished.",
    href: "/services/ai-product-stabilization",
  },
  {
    icon: "◇",
    title: "ML & on-device AI",
    desc: "Predictive analytics such as stock and reorder predictions, and on-device speech recognition for privacy-sensitive apps where data must stay on the phone.",
    href: "/work/petspos",
  },
];

const demoPoints = [
  "Answers only from this website's content, and says so when it doesn't know",
  "Structured responses, with every suggested link checked against real pages",
  "Per-visitor rate limits and timeouts, so running costs stay predictable",
  "Loads only when opened, so pages stay fast for everyone else",
];

export default function AIHighlight() {
  return (
    <section id="ai" className="page-wrap" aria-labelledby="ai-heading">
      <Reveal direction="up">
        <div style={{ marginBottom: 32, maxWidth: 620 }}>
          <p className="section-label" style={{ marginBottom: 10 }}>AI Engineering</p>
          <h2 id="ai-heading" className="section-title">
            AI that earns its place in your product
          </h2>
          <p className="section-lead">
            Most AI features fail on engineering, not on the model: unclear data, unpredictable costs, and answers
            people can&apos;t trust. I build the full stack around the model so AI is reliable, cost-optimised and
            simple to use.
          </p>
        </div>
      </Reveal>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <Link href={p.href} className="tech-partner-card" style={{ height: "100%" }}>
              <span className="icon-badge" aria-hidden="true">{p.icon}</span>
              <h3 style={{ fontSize: "0.97rem", fontWeight: 600, color: "var(--fg)", marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--fg-dim)", lineHeight: 1.65 }}>{p.desc}</p>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal direction="up" delay={80}>
        <div className="ai-demo-card">
          <div>
            <p className="ai-demo-label">Live example</p>
            <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--fg)", marginBottom: 10 }}>
              The assistant on this site is built the way I build for clients
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
              {demoPoints.map((d) => (
                <li key={d} className="list-item" style={{ fontSize: "0.84rem" }}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="ai-demo-actions">
            <AskAssistantButton />
            <a href="/services/ai-development" className="btn-secondary">AI &amp; ML services →</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
