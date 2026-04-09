"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Reveal from "@/components/Reveal";

const ParticleCanvas = dynamic(() => import("@/components/ParticleCanvas"), { ssr: false });

const LINE1 = "Full-Stack";
const LINE2 = "Systems Engineer";
const FULL  = LINE1 + " " + LINE2;

export default function Hero() {
  const [count, setCount]   = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  // Small delay so hydration settles before starting — fixes mobile stutter
  useEffect(() => {
    const delay = setTimeout(() => {
      setStarted(true);
      ref.current = setInterval(() => {
        setCount((c) => {
          if (c >= FULL.length) {
            clearInterval(ref.current!);
            return c;
          }
          return c + 1;
        });
      }, 60);
    }, 200);
    return () => {
      clearTimeout(delay);
      if (ref.current) clearInterval(ref.current);
    };
  }, []);

  const text    = started ? FULL.slice(0, count) : "";
  const line1   = text.slice(0, LINE1.length);
  const line2   = text.length > LINE1.length ? text.slice(LINE1.length + 1) : "";
  const isDone  = count >= FULL.length;

  return (
    <section className="hero-section" style={{ position: "relative" }}>
      <div className="hero-gradient-overlay" aria-hidden="true" />
      <ParticleCanvas />
      <div style={{ position: "relative", zIndex: 1 }}>
      {/* Terminal prompt */}
      <div className="fade-in" style={{ marginBottom: 20 }}>
        <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--green)" }}>
          ~/jaspreetsingh
        </span>
        <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--muted)" }}>
          {" $ whoami"}
        </span>
      </div>

      {/* Two-line heading */}
      <h1 className="fade-in-1" style={{ marginBottom: 20, lineHeight: 1.1 }}>
        <span style={{
          display: "block",
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: 700,
          color: "var(--fg)",
          letterSpacing: "-0.03em",
          minHeight: "1.1em",
        }}>
          {line1 || (started ? "" : LINE1)}
          {/* cursor on line 1 while still typing line 1 */}
          {!isDone && text.length <= LINE1.length && (
            <span className="cursor" aria-hidden="true" />
          )}
        </span>
        <span style={{
          display: "block",
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: 700,
          color: "var(--green)",
          letterSpacing: "-0.03em",
          minHeight: "1.1em",
        }}>
          {line2}
          {/* cursor on line 2 once we've started it */}
          {!isDone && text.length > LINE1.length && (
            <span className="cursor" aria-hidden="true" />
          )}
          {/* keep cursor blinking after done */}
          {isDone && <span className="cursor" aria-hidden="true" />}
        </span>
      </h1>

      {/* Subtext */}
 <p
  className="fade-in-2"
  style={{
    fontSize: "0.95rem",
    color: "var(--fg-dim)",
    maxWidth: 520,
    lineHeight: 1.75,
    marginBottom: 28,
  }}
>
  I&apos;m{" "}
  <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
    Jaspreet Singh
  </strong>
  . I build{" "}
  <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
    multi-tenant SaaS platforms
  </strong>
  , ERP systems, and{" "}
  <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
    cross-platform Flutter apps
  </strong>{" "}
  — 12+ shipped to production across iOS, Android, and web.
</p>

      {/* Tags */}
      <div className="fade-in-3" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
        {["React / Next.js", "TypeScript", "PostgreSQL", "DevOps", "AI Integration"].map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      {/* CTAs */}
      <div className="fade-in-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a href="/projects" className="btn-primary">View Projects ↓</a>
        <a href="/stack" className="btn-secondary">Infrastructure</a>
        <a
          href="/Jaspreet Resume.pdf"
          download
          className="btn-secondary"
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
        >
          ↓ Resume
        </a>
      </div>

      {/* Status chips */}
      <div style={{
        marginTop: 48,
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        alignItems: "center",
      }}>
        <Reveal delay={0}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            color: "var(--fg)",
            background: "rgba(0,255,136,0.07)",
            border: "1px solid rgba(0,255,136,0.25)",
            padding: "5px 12px",
            borderRadius: 20,
            letterSpacing: "0.02em",
          }}>
            <span className="pulse-dot" aria-hidden="true" />
            available for high impact projects
          </span>
        </Reveal>

        <Reveal delay={80}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            color: "var(--fg-dim)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border-bright)",
            padding: "5px 12px",
            borderRadius: 20,
          }}>
            📍 India
          </span>
        </Reveal>

        <Reveal delay={160}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            color: "var(--fg-dim)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border-bright)",
            padding: "5px 12px",
            borderRadius: 20,
          }}>
            ⚡ 6+ yrs
          </span>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
