import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import DevTodo from "@/components/DevTodo";
import Reveal from "@/components/Reveal";
import type { DeepDive as DeepDiveData } from "@/lib/deepdives";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.01em", marginBottom: 12 }}>
      {children}
    </h3>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((t) => (
        <li key={t} style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>{t}</li>
      ))}
    </ul>
  );
}

const fmt = (n: number) => n.toLocaleString("en-US");

/** Technical deep-dive sections for a case study. Unmeasured sections are hidden in production (TODO box in dev). */
export default function DeepDive({ projectId, data }: { projectId: string; data: DeepDiveData }) {
  const { evaluation, performance } = data;
  const perfStats = performance
    ? ([
        performance.latencyP50Ms != null && { value: `${fmt(performance.latencyP50Ms)} ms`, label: "latency, median" },
        performance.latencyP95Ms != null && { value: `${fmt(performance.latencyP95Ms)} ms`, label: "latency, 95th percentile" },
        performance.costPerQueryUsd != null && { value: `$${performance.costPerQueryUsd}`, label: "model cost per query" },
        performance.avgTokensPerQuery != null && { value: fmt(performance.avgTokensPerQuery), label: "average tokens per query" },
      ].filter(Boolean) as { value: string; label: string }[])
    : [];

  return (
    <section aria-labelledby="deep-dive-heading" style={{ marginBottom: 48 }}>
      <hr className="term" style={{ marginBottom: 40 }} />
      <Reveal direction="up">
        <p className="section-label" style={{ marginBottom: 12 }}>Technical deep dive</p>
        <h2 id="deep-dive-heading" className="section-title" style={{ marginBottom: 12 }}>How it works under the hood</h2>
        <p style={{ fontSize: "0.92rem", color: "var(--fg-dim)", lineHeight: 1.75, marginBottom: 32, maxWidth: 640 }}>{data.summary}</p>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Architecture</Heading>
          <ArchitectureDiagram {...data.architecture} />
        </div>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Data and retrieval approach</Heading>
          <Bullets items={data.retrieval} />
        </div>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Guardrails and answer validation</Heading>
          <Bullets items={data.guardrails} />
        </div>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Evaluation</Heading>
          {evaluation ? (
            <>
              <div className="metric-row">
                <div className="metric"><p className="metric-value">{fmt(evaluation.testSetSize)}</p><p className="metric-label">questions in the test set</p></div>
                <div className="metric"><p className="metric-value">{evaluation.accuracyPct}%</p><p className="metric-label">accuracy on that set</p></div>
              </div>
              <p style={{ fontSize: "0.88rem", color: "var(--fg-dim)", lineHeight: 1.7 }}>{evaluation.method}</p>
              {evaluation.notes && <p style={{ fontSize: "0.84rem", color: "var(--muted)", lineHeight: 1.7, marginTop: 8 }}>{evaluation.notes}</p>}
            </>
          ) : (
            <DevTodo>Run an evaluation for “{projectId}” and fill lib/deepdives.ts → evaluation (method, test-set size, accuracy %). Hidden in production until then.</DevTodo>
          )}
        </div>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Cost controls</Heading>
          <Bullets items={data.costControls} />
        </div>
      </Reveal>

      <Reveal direction="up">
        <div style={{ marginBottom: 40 }}>
          <Heading>Latency and cost per query</Heading>
          {perfStats.length > 0 ? (
            <div className="metric-row">
              {perfStats.map((s) => (
                <div key={s.label} className="metric"><p className="metric-value">{s.value}</p><p className="metric-label">{s.label}</p></div>
              ))}
            </div>
          ) : (
            <DevTodo>Measure latency (p50, p95), cost per query and tokens per query for “{projectId}” and fill lib/deepdives.ts → performance. Hidden in production until then.</DevTodo>
          )}
        </div>
      </Reveal>

      <Reveal direction="up">
        <div>
          <Heading>What I would do differently</Heading>
          <Bullets items={data.differently} />
        </div>
      </Reveal>
    </section>
  );
}
