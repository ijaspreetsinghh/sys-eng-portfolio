"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { studio } from "@/lib/data";
import { OPEN_ASSISTANT_EVENT } from "@/lib/assistant/shared";

const ParticleCanvas = dynamic(() => import("@/components/ParticleCanvas"), { ssr: false });

const chipStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  fontSize: "0.76rem",
  color: "var(--fg-dim)",
  background: "rgb(var(--tint-rgb) / 0.04)",
  border: "1px solid var(--border-bright)",
  padding: "5px 12px",
  borderRadius: 20,
};

export default function Hero() {
  return (
    <section className="hero-section" style={{ position: "relative" }} aria-label="Introduction">
      <div className="hero-gradient-overlay" aria-hidden="true" />
      <ParticleCanvas />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <p className="fade-in hero-eyebrow">
          <span className="assistant-badge" aria-hidden="true">AI</span>
          AI Engineer · Full-Stack Developer
        </p>

        {/* Headline — static text so it is in the server-rendered HTML */}
        <h1 className="fade-in-1 hero-title">
          I build AI that works in production.
        </h1>

        <p className="fade-in-2 hero-lead">
          I&apos;m <strong>Jaspreet Singh</strong>, an AI Engineer with a full-stack background. I add LLM-powered
          assistants and AI workflows to web, mobile and SaaS products, and I take over half-built AI products
          and make them stable, affordable to run, and easy to use.
        </p>

        {/* CTAs */}
        <div className="fade-in-3 hero-ctas">
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}
          >
            ✦ Ask my AI assistant
          </button>
          <Link href="/services/ai-development" className="btn-secondary">AI services →</Link>
          <Link href="/work" className="btn-secondary">View work</Link>
          <a href="/jaspreetcv.pdf" download className="btn-secondary" aria-label="Download resume PDF">
            ↓ Resume
          </a>
        </div>

        {/* Status chips */}
        <div className="hero-chips">
          <Reveal delay={0}>
            <span style={{ ...chipStyle, color: "var(--fg)", background: "rgb(var(--accent-rgb) / 0.07)", borderColor: "rgb(var(--accent-rgb) / 0.25)" }}>
              <span className="pulse-dot" aria-hidden="true" />
              Open to AI Engineer roles &amp; projects
            </span>
          </Reveal>
          <Reveal delay={80}>
            <span style={chipStyle}>27+ projects delivered</span>
          </Reveal>
          <Reveal delay={160}>
            <span style={chipStyle}>Indian &amp; international clients</span>
          </Reveal>
        </div>

        {/* Studio reference */}
        <Reveal delay={240}>
          <p className="hero-studio">
            Founder of{" "}
            <a href={studio.url} target="_blank" rel="noopener noreferrer" className="hero-studio-link">
              {studio.name} ↗
            </a>
            {" "}— packaging technology studio
          </p>
        </Reveal>
      </div>
    </section>
  );
}
