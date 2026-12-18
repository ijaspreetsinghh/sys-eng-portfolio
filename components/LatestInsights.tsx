import Link from "next/link";
import Reveal from "@/components/Reveal";
import { articles } from "@/lib/insights";

/** Homepage teaser: newest three articles (internal links help them get crawled and ranked). */
export default function LatestInsights() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="page-wrap" aria-labelledby="insights-heading">
      <Reveal direction="up">
        <div className="section-head">
          <div style={{ maxWidth: 620 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Insights</p>
            <h2 id="insights-heading" className="section-title">Practical notes on production AI</h2>
            <p className="section-lead">Short guides on cost, reliability and AI assistants people can trust.</p>
          </div>
          <Link href="/insights" className="btn-secondary">All insights →</Link>
        </div>
      </Reveal>
      <div className="grid-auto-280">
        {latest.map((a, i) => (
          <Reveal key={a.slug} delay={i * 60}>
            <Link href={`/insights/${a.slug}`} className="project-card work-card">
              <div className="work-badges"><span className="work-badge is-ai">{a.tags[0]}</span></div>
              <h3 className="work-title">{a.title}</h3>
              <p className="work-desc">{a.description}</p>
              <span className="work-cta" style={{ marginTop: "auto" }}>{a.readMins} min read →</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
