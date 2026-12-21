import Link from "next/link";
import { projects } from "@/lib/data";
import { IN_DEVELOPMENT } from "@/lib/projectStatus";
import Reveal from "@/components/Reveal";
import Metrics from "@/components/Metrics";

type Project = (typeof projects)[number];

// Shipped work first (AI first), then early-stage products in their own group. Even counts keep the 2-column grid balanced.
const SHIPPED_IDS = ["bookdrive", "site-assistant", "multi-tenant-erp", "urban-route-nemt", "petspos", "gateflow"];
const BUILDING_IDS = ["looppack", "proofcheck"];

const pick = (ids: string[]) =>
  ids.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p));

// Founder products under Qooper Labs
const FOUNDER_PRODUCTS = new Set(["looppack", "proofcheck"]);

const firstSentence = (s: string = "") => {
  const i = s.indexOf(". ");
  return i > 0 ? s.slice(0, i + 1) : s;
};

function Card({ p, i }: { p: Project; i: number }) {
  const isAI = p.type.includes("AI");
  const building = IN_DEVELOPMENT.has(p.id);
  return (
    <Reveal delay={i * 60}>
      <a href={`/work/${p.id}`} className="project-card work-card">
        <div className="work-badges">
          <span className={`work-badge${isAI ? " is-ai" : ""}`}>{isAI ? "✦ " : ""}{p.type}</span>
          {building && <span className="work-badge is-dev">In development</span>}
          {FOUNDER_PRODUCTS.has(p.id) && <span className="work-badge is-founder">Founder product</span>}
        </div>

        <h3 className="work-title">{p.name}</h3>
        <p className="work-desc">{p.desc}</p>

        {/* Results strip: real numbers only (lib/proof.ts). Early-stage products have none yet. */}
        {!building && <Metrics projectId={p.id} />}

        <div className="work-meta is-3">
          <div>
            <p className="work-meta-label">Problem</p>
            <p className="work-meta-text">{firstSentence(p.problem)}</p>
          </div>
          <div>
            <p className="work-meta-label">What I built</p>
            <p className="work-meta-text">{firstSentence(p.solution)}</p>
          </div>
          <div className="is-result">
            <p className="work-meta-label">{building ? "Status" : "Result"}</p>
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
}

export default function Projects() {
  const shipped = pick(SHIPPED_IDS);
  const building = pick(BUILDING_IDS);
  return (
    <section id="work" className="page-wrap" aria-labelledby="work-heading">
      <Reveal direction="up">
        <div className="section-head">
          <div style={{ maxWidth: 620 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Selected work</p>
            <h2 id="work-heading" className="section-title">Shipped to production, used by real people</h2>
            <p className="section-lead">
              Each project shows the problem, what I built, and the result.
            </p>
          </div>
          <Link href="/work" className="btn-secondary">View all work →</Link>
        </div>
      </Reveal>

      <div className="work-grid">
        {shipped.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>

      {building.length > 0 && (
        <>
          <p className="work-group-label">Currently building</p>
          <div className="work-grid">
            {building.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </div>
        </>
      )}
    </section>
  );
}
