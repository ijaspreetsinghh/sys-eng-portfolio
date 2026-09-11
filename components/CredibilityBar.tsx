import { credibilityStats } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function CredibilityBar() {
  return (
    <section
      aria-label="Experience highlights"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div
        style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 var(--px)" }}
        className="credibility-grid"
      >
        {credibilityStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 60}>
            <div className={`credibility-item credibility-item-${i}`}>
              <p className="credibility-value">
                {stat.value}
              </p>
              <p className="credibility-label">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
