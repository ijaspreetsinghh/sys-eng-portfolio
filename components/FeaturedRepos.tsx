import Reveal from "@/components/Reveal";
import { getFeaturedRepos } from "@/lib/github";
import { SOCIAL_LINKS } from "@/lib/data";

/** Featured GitHub repositories (ISR, hourly). Renders nothing if GitHub returns nothing. */
export default async function FeaturedRepos() {
  const repos = await getFeaturedRepos();
  if (!repos.length) return null;
  return (
    <section className="page-wrap" aria-labelledby="repos-heading">
      <Reveal direction="up">
        <div style={{ marginBottom: 24 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>Open source</p>
          <h2 id="repos-heading" className="section-title">Featured repositories</h2>
        </div>
      </Reveal>
      <div className="grid-auto-280">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={i * 50}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="service-card">
              <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--fg)", marginBottom: 8 }}>{r.name}</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--fg-dim)", lineHeight: 1.65, marginBottom: 14 }}>{r.description}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {r.language && <span className="tag">{r.language}</span>}
                {r.stars > 0 && <span className="tag">★ {r.stars}</span>}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <p style={{ marginTop: 20, fontSize: "0.82rem" }}>
        <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-link">All repositories on GitHub →</a>
      </p>
    </section>
  );
}
