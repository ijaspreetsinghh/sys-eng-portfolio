import { projectMetrics } from "@/lib/proof";
import DevTodo from "@/components/DevTodo";

/** Results strip (2 or 3 numbers) for a project. Real data only; in dev, a TODO box shows when empty. */
export default function Metrics({ projectId }: { projectId: string }) {
  const metrics = projectMetrics[projectId];
  if (!metrics?.length) {
    return <DevTodo>Add 2 or 3 measured results for “{projectId}” in lib/proof.ts → projectMetrics (value, unit, timeframe, sample size).</DevTodo>;
  }
  return (
    <div className="metric-row" role="list" aria-label="Results">
      {metrics.map((m) => (
        <div key={m.label} className="metric" role="listitem">
          <p className="metric-value">{m.value}</p>
          <p className="metric-label">{m.label}</p>
        </div>
      ))}
    </div>
  );
}
