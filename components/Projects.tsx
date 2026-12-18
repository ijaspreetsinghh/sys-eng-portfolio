import Link from "next/link";
import { projects } from "@/lib/data";
import Reveal from "@/components/Reveal";
import Metrics from "@/components/Metrics";

// AI work first, then the strongest production systems. Six keeps the 2-column grid balanced.
const FEATURED_IDS = ["bookdrive",  "proofcheck", "multi-tenant-erp", "looppack", "urban-route-nemt","petspos",];
const FEATURED = FEATURED_IDS
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

// Founder products under Qooper Labs
const FOUNDER_PRODUCTS = new Set(["looppack", "proofcheck"]);

const firstSentence = (s: string = "") => {
  const i = s.indexOf(". ");
  return i > 0 ? s.slice(0, i + 1) : s;
};

export default function Projects() {
  return (
    <section id="work" className="page-wrap" aria-labelledby="work-heading">
      <Reveal direction="up">
        <div className="section-head">
          <div style={{ maxWidth: 620 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Selected work</p>
            <h2 id="work-heading" className="section-title">Shipped to production, used by real people</h2>
            <p className="section-lead">
              AI products, SaaS platforms and business systems, each with the problem it solved and the result it delivered.
            </p>
          </div>
          <Link href="/work" className="btn-secondary">View all work →</Link>
        </div>
      </Reveal>

      <div className="work-grid">
        {FEATURED.map((p, i) => {
          const isAI = p.type.includes("AI");
          return (
            <Reveal key={p.id} delay={i * 60}>
              <a href={`/work/${p.id}`} className="project-card work-card">
                <div className="work-badges">
                  <span className={`work-badge${isAI ? " is-ai" : ""}`}>{isAI ? "✦ " : ""}{p.type}</span>
                  {FOUNDER_PRODUCTS.has(p.id) && <span className="work-badge is-founder">Founder product</span>}
                </div>

                <h3 className="work-title">{p.name}</h3>
                <p className="work-desc">{p.desc}</p>
                <Metrics projectId={p.id} />

                <div className="work-meta">
                  <div>
                    <p className="work-meta-label">Challenge</p>
                    <p className="work-meta-text">{firstSentence(p.problem)}</p>
                  </div>
                  <div className="is-result">
                    <p className="work-meta-label">Result</p>
                    <p className="work-meta-text">{firstSentence(p.outcome)}</p>
                  </div>
                </div>

                <div className="work-foot">
                  <div className="work-tags">
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <span className="work-cta">Case study →</span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
