"use client";
import { useState } from "react";
import { projects } from "@/lib/data";
import Reveal from "@/components/Reveal";
import { IN_DEVELOPMENT } from "@/lib/projectStatus";

const FILTERS = ["All", "ERP / SaaS", "AI / SaaS", "SaaS", "Mobile", "Web", "Full-Stack"];

interface Props {
  /** e.g. "/work" or "/projects" — defaults to "/work" */
  basePath?: string;
}

export default function ProjectList({ basePath = "/work" }: Props) {
  const [active, setActive] = useState("All");

  // Normalise filter: "All" shows everything; otherwise match type exactly
  const filtered = active === "All"
    ? projects
    : projects.filter((p) => p.type === active);

  // Only show filter pills that actually have results
  const activeFilters = FILTERS.filter(
    (f) => f === "All" || projects.some((p) => p.type === f)
  );

  return (
    <>
      {/* Filter pills */}
      <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
        {activeFilters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.04em",
              padding: "5px 14px",
              borderRadius: 20,
              border: active === f
                ? "1px solid var(--green)"
                : "1px solid var(--border-bright)",
              background: active === f
                ? "rgb(var(--accent-rgb) / 0.08)"
                : "transparent",
              color: active === f ? "var(--green)" : "var(--fg-dim)",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.length === 0 && (
          <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--muted)" }}>
            No projects found.
          </p>
        )}
        {filtered.map((p, i) => (
          <Reveal key={`${active}-${p.id}`} delay={i * 60}>
            <a href={`${basePath}/${p.id}`} className="project-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  {/* Type + flagship badges */}
                  <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.65rem",
                      color: "var(--green)",
                      background: "rgb(var(--accent-rgb) / 0.08)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.2)",
                      padding: "2px 8px",
                      borderRadius: 4,
                      letterSpacing: "0.04em",
                    }}>
                      {p.type}
                    </span>
                    {IN_DEVELOPMENT.has(p.id) && <span className="work-badge is-dev">In development</span>}
                    {(p.index === "01" || p.index === "02" || p.index === "03") && (
                      <span style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.65rem",
                        color: "var(--warn)",
                        background: "color-mix(in srgb, var(--warn) 8%, transparent)",
                        border: "1px solid color-mix(in srgb, var(--warn) 20%, transparent)",
                        padding: "2px 8px",
                        borderRadius: 4,
                      }}>
                        ★ Flagship
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: "0.83rem", color: "var(--fg-dim)", lineHeight: 1.6, marginBottom: 12 }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>

                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.9rem",
                  color: "var(--muted)",
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  ↗
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </>
  );
}
