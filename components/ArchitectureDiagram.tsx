export type DiagramNode = {
  title: string;
  /** One or two short lines (about 60 characters each). */
  detail: string[];
  /** Highlights the node (e.g. the model call). */
  accent?: boolean;
};

const W = 560;
const NODE_H = 72;
const GAP = 30;
const PAD = 8;

/**
 * Vertical architecture diagram in plain SVG (no library, no client JS, scales to any width).
 * Colours come from the site's CSS variables so it follows light/dark mode.
 */
export default function ArchitectureDiagram({
  nodes,
  label,
  caption,
}: {
  nodes: DiagramNode[];
  /** Accessible name, e.g. "Request flow of the site assistant". */
  label: string;
  caption?: string;
}) {
  const H = PAD * 2 + nodes.length * NODE_H + (nodes.length - 1) * GAP;
  return (
    <figure style={{ margin: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={label}
        style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto" }}
      >
        <title>{label}</title>
        <desc>{nodes.map((n, i) => `${i + 1}. ${n.title}: ${n.detail.join(" ")}`).join(" ")}</desc>
        {nodes.map((n, i) => {
          const y = PAD + i * (NODE_H + GAP);
          const stroke = n.accent ? "var(--accent)" : "var(--border-bright)";
          return (
            <g key={n.title}>
              <rect
                x={PAD}
                y={y}
                width={W - PAD * 2}
                height={NODE_H}
                rx={12}
                fill={n.accent ? "rgb(var(--accent-rgb) / 0.08)" : "var(--card)"}
                stroke={stroke}
                strokeWidth={n.accent ? 1.5 : 1}
              />
              <text x={PAD + 18} y={y + 28} fontSize={15} fontWeight={700} fill="var(--fg)">
                {n.title}
              </text>
              {n.detail.map((line, j) => (
                <text key={line} x={PAD + 18} y={y + 48 + j * 16} fontSize={12.5} fill="var(--fg-dim)">
                  {line}
                </text>
              ))}
              {i < nodes.length - 1 && (
                <g aria-hidden="true">
                  <line x1={W / 2} y1={y + NODE_H} x2={W / 2} y2={y + NODE_H + GAP - 7} stroke="var(--muted)" strokeWidth={1.5} />
                  <path
                    d={`M ${W / 2 - 5} ${y + NODE_H + GAP - 10} L ${W / 2} ${y + NODE_H + GAP - 2} L ${W / 2 + 5} ${y + NODE_H + GAP - 10}`}
                    fill="none"
                    stroke="var(--muted)"
                    strokeWidth={1.5}
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
      {caption && (
        <figcaption style={{ fontSize: "0.78rem", color: "var(--muted)", textAlign: "center", marginTop: 12, lineHeight: 1.6 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
