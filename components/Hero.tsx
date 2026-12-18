"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Reveal from "@/components/Reveal";
import { studio } from "@/lib/data";

const ParticleCanvas = dynamic(() => import("@/components/ParticleCanvas"), { ssr: false });

const HEADLINE = "I build software that solves real business problems.";

export default function Hero() {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const delay = setTimeout(() => {
      setStarted(true);
      ref.current = setInterval(() => {
        setCount((c) => {
          if (c >= HEADLINE.length) {
            clearInterval(ref.current!);
            return c;
          }
          return c + 1;
        });
      }, 28);
    }, 200);
    return () => {
      clearTimeout(delay);
      if (ref.current) clearInterval(ref.current);
    };
  }, []);

  const displayText = started ? HEADLINE.slice(0, count) : "";
  const isDone = count >= HEADLINE.length;

  return (
    <section className="hero-section" style={{ position: "relative" }} aria-label="Introduction">
      <div className="hero-gradient-overlay" aria-hidden="true" />
      <ParticleCanvas />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Terminal prompt */}
        <div className="fade-in" style={{ marginBottom: 20 }}>
          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--green)" }}>
            ~/dev.jaspreetsingh
          </span>
          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--muted)" }}>
            {" $ whoami"}
          </span>
        </div>

        {/* Name + title */}
        <div className="fade-in-1" style={{ marginBottom: 12 }}>
          <h1 style={{
            fontSize: "clamp(2rem, 5.5vw, 3.6rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            marginBottom: 8,
          }}>
            Jaspreet Singh
          </h1>
          <p style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "clamp(0.72rem, 1.5vw, 0.88rem)",
            color: "var(--green)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>
            Full-Stack Developer · Founder
          </p>
        </div>

        {/* Animated headline */}
        <div className="fade-in-2" style={{ marginBottom: 16, minHeight: "2.8em" }}>
          <p style={{
            fontSize: "clamp(1.05rem, 2.8vw, 1.55rem)",
            fontWeight: 600,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            lineHeight: 1.35,
            maxWidth: 560,
          }}>
            {displayText}
            {!isDone && <span className="cursor" aria-hidden="true" />}
            {isDone && <span className="cursor" aria-hidden="true" />}
          </p>
        </div>

        {/* Supporting copy */}
        <p className="fade-in-3" style={{
          fontSize: "0.9rem",
          color: "var(--fg-dim)",
          maxWidth: 500,
          lineHeight: 1.75,
          marginBottom: 24,
        }}>
          Full-stack developer and founder building production-grade web, mobile, SaaS, and business
          systems for companies in India and worldwide.
        </p>

        {/* CTAs */}
        <div className="fade-in-4" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
          <a href="/work" className="btn-primary">View My Work →</a>
          <a href="/contact" className="btn-secondary">Work With Me</a>
          <a
            href="/jaspreetcv.pdf"
            download
            className="btn-secondary"
            aria-label="Download resume PDF"
          >
            ↓ Resume
          </a>
        </div>

        {/* Status + studio row */}
        <div style={{
          display: "flex",
          gap: 8,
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
              background: "rgb(var(--accent-rgb) / 0.07)",
              border: "1px solid rgb(var(--accent-rgb) / 0.25)",
              padding: "5px 12px",
              borderRadius: 20,
              letterSpacing: "0.02em",
            }}>
              <span className="pulse-dot" aria-hidden="true" />
              available for projects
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
              background: "rgb(var(--tint-rgb) / 0.04)",
              border: "1px solid var(--border-bright)",
              padding: "5px 12px",
              borderRadius: 20,
            }}>
              📍 Hoshiarpur, India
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
              background: "rgb(var(--tint-rgb) / 0.04)",
              border: "1px solid var(--border-bright)",
              padding: "5px 12px",
              borderRadius: 20,
            }}>
              ⚡ 7+ yrs
            </span>
          </Reveal>
        </div>

        {/* Studio reference */}
        <Reveal delay={240}>
          <div style={{ marginTop: 20 }}>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.72rem",
              color: "var(--muted)",
              letterSpacing: "0.02em",
            }}>
              Founder of{" "}
              <a
                href={studio.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--fg-dim)",
                  textDecoration: "none",
                  borderBottom: "1px solid var(--border-bright)",
                  paddingBottom: 1,
                  transition: "color 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--green)";
                  e.currentTarget.style.borderColor = "rgb(var(--accent-rgb) / 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--fg-dim)";
                  e.currentTarget.style.borderColor = "var(--border-bright)";
                }}
              >
                {studio.name} ↗
              </a>
              {" "}— technology studio
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
