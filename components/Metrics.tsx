import { projectMetrics } from "@/lib/proof";

/** Measured results for a project. Renders nothing until entries are added in lib/proof.ts. */
export default function Metrics({ projectId }: { projectId: string }) {
  const metrics = projectMetrics[projectId];
  if (!metrics?.length) return null;
  return (
    <div className="metric-row">
      {metrics.map((m) => (
        <div key={m.label} className="metric">
          <p className="metric-value">{m.value}</p>
          <p className="metric-label">{m.label}</p>
        </div>
      ))}
    </div>
  );
}
