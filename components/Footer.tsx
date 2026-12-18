"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { SOCIAL_LINKS, studio } from "@/lib/data";
import Reveal from "@/components/Reveal";

const CalButton = dynamic(() => import("@/components/CalButton"), { ssr: false });

const YEAR = new Date().getFullYear();

const navLinks = [
  { label: "Home",      href: "/" },
  { label: "Work",      href: "/work" },
  { label: "Services",  href: "/services" },
  { label: "Stack",     href: "/stack" },
  { label: "About",     href: "/about" },
  { label: "Studio",    href: "/studio" },
  { label: "Contact",   href: "/contact" },
];

const connectLinks = [
  { label: "GitHub",    href: SOCIAL_LINKS.github,               icon: "gh" },
  { label: "LinkedIn",  href: SOCIAL_LINKS.linkedin,              icon: "in" },
  { label: "Email",     href: `mailto:${SOCIAL_LINKS.email}`,     icon: "@" },
  { label: "Instagram", href: SOCIAL_LINKS.instagram,             icon: "ig" },
];

// Floating glyphs — tech symbols that drift around
const GLYPHS = [
  { char: "</>",  x: "8%",  y: "18%", size: "0.7rem",  delay: "0s",   dur: "9s"  },
  { char: "{ }",  x: "78%", y: "12%", size: "0.65rem", delay: "1.5s", dur: "11s" },
  { char: "=>",   x: "55%", y: "60%", size: "0.6rem",  delay: "0.8s", dur: "8s"  },
  { char: "git",  x: "88%", y: "45%", size: "0.6rem",  delay: "2s",   dur: "13s" },
  { char: "fn()", x: "22%", y: "72%", size: "0.65rem", delay: "0.3s", dur: "10s" },
  { char: "[]",   x: "65%", y: "80%", size: "0.7rem",  delay: "1.2s", dur: "7s"  },
  { char: "&&",   x: "40%", y: "25%", size: "0.6rem",  delay: "2.5s", dur: "12s" },
  { char: "npm",  x: "15%", y: "50%", size: "0.55rem", delay: "0.6s", dur: "9s"  },
  { char: "ssh",  x: "92%", y: "75%", size: "0.55rem", delay: "1.8s", dur: "14s" },
  { char: "~/",   x: "48%", y: "88%", size: "0.7rem",  delay: "0.4s", dur: "8s"  },
];

/* Canvas — draws a subtle animated grid of dots */
function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;
    // Dot colour comes from the active theme, read each frame so a theme switch applies immediately.
    const root = document.documentElement;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;

      ctx.clearRect(0, 0, W, H);
      const accent = getComputedStyle(root).getPropertyValue("--accent-rgb").trim() || "0 255 136";

      const spacing = 28;
      const cols = Math.ceil(W / spacing);
      const rows = Math.ceil(H / spacing);

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          // Wave pulse from center
          const dx = x - W / 2;
          const dy = y - H / 2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(dist / 40 - t) * 0.5 + 0.5;
          const alpha = wave * 0.18 + 0.04;
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgb(${accent} / ${alpha})`;
          ctx.fill();
        }
      }

      t += 0.025;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 0.6,
      }}
    />
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", paddingBottom: "32px", position: "relative", overflow: "hidden" }}>

      {/* Animated dot grid background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true">
        <DotGrid />
      </div>

      {/* Floating code glyphs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }} aria-hidden="true">
        {GLYPHS.map((g, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: g.x,
              top: g.y,
              fontFamily: "var(--font-geist-mono)",
              fontSize: g.size,
              color: "rgb(var(--accent-rgb) / 0.18)",
              animation: `glyph-float ${g.dur} ease-in-out ${g.delay} infinite`,
              userSelect: "none",
              letterSpacing: "0.05em",
            }}
          >
            {g.char}
          </span>
        ))}
      </div>

      {/* Main grid */}
      <div className="footer-grid" style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "40px var(--px) 24px",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Brand */}
        <Reveal direction="up">
          <div className="footer-brand">
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.85rem",
              color: "var(--fg)",
              marginBottom: 8,
            }}>
              <span style={{ color: "var(--green)" }}>JS</span>
              <span style={{ color: "var(--border-bright)", margin: "0 4px" }}>·</span>
              <span style={{ color: "var(--fg-dim)", fontSize: "0.78rem" }}>jaspreetsingh.dev</span>
            </p>
            <p style={{ fontSize: "0.8rem", color: "var(--fg-dim)", maxWidth: 240, lineHeight: 1.6, marginBottom: 16 }}>
              Building production-grade systems with a focus on reliability, performance, and clean architecture.
            </p>
            {/* Mini terminal — hidden on small screens */}
            <div className="footer-terminal" style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              color: "var(--fg-dim)",
              background: "rgb(var(--tint-rgb) / 0.04)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              padding: "10px 12px",
              lineHeight: 1.9,
              maxWidth: 220,
              marginBottom:20,
            }}> 
              <p><span style={{ color: "var(--green)" }}>$</span> whoami</p>
              <p style={{ color: "var(--accent-2)" }}>full_stack_developer_founder</p>
              <p><span style={{ color: "var(--green)" }}>$</span> status</p>
              <p style={{ color: "var(--accent-2)" }}>available_for_projects=true</p>
              <p>
                <span style={{ color: "var(--green)" }}>$</span>{" "}
                <span className="cursor" aria-hidden="true" />
              </p>
            </div>
            {/* Schedule CTA */}
            <CalButton />
          </div>
        </Reveal>

        {/* Navigation */}
        <Reveal direction="up" delay={80}>
          <div>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              color: "var(--muted)",
              textTransform: "uppercase",
              marginBottom: 12,
            }}>
              Navigation
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} className="nav-link" style={{ fontSize: "0.82rem" }}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Connect */}
        <Reveal direction="up" delay={160}>
          <div>
            <p style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              color: "var(--muted)",
              textTransform: "uppercase",
              marginBottom: 12,
            }}>
              Connect
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {connectLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="nav-link"
                  style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
                >
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.6rem",
                    color: "var(--green)",
                    background: "rgb(var(--accent-rgb) / 0.08)",
                    border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                    width: 18,
                    height: 18,
                    borderRadius: 3,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {l.icon}
                  </span>
                  {l.label}
                </a>
              ))}
              <a
                href="/jaspreetcv.pdf"
                download
                className="nav-link"
                style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
              >
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.6rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  ↓
                </span>
                resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom bar — full width border, content constrained */}
      <div style={{
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "12px var(--px)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}>
          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
            © {YEAR} Jaspreet Singh ·{" "}
            <a href={studio.url} target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--muted)", textDecoration: "none" }}>
              {studio.name}
            </a>
          </span>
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
            available for high impact projects
          </span>
        </div>
      </div>

      {/* heartbeat footer sign-off */}
      <div style={{
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        paddingBottom: 16,
        paddingTop: 4,
      }}>
        <span style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.7rem",
          color: "var(--muted)",
          letterSpacing: "0.1em",
        }}>
          made with <span className="heart" aria-label="love">♥</span>&nbsp;&amp; too much coffee
        </span>
      </div>
    </footer>
  );
}
