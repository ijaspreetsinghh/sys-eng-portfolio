"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#@$%&";

function useGlitch(text: string, active: boolean) {
  const [output, setOutput] = useState(text);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const total = 18;
    const id = setInterval(() => {
      setOutput(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (frame / total > i / text.length) return ch;
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          })
          .join("")
      );
      if (++frame > total) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [active, text]);
  // When not glitching, show the plain text directly instead of syncing it into state.
  return active ? output : text;
}

/* ── Binary rain canvas ── */
function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const FONT_SIZE = 13;
    const CHARS = "01";

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    let cols = Math.floor(W / FONT_SIZE);
    let drops: number[] = Array.from({ length: cols }, () => Math.random() * -50);

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
      cols = Math.floor(W / FONT_SIZE);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };
    window.addEventListener("resize", onResize);

    let raf: number;
    const root = document.documentElement;
    const draw = () => {
      // Canvas cannot resolve CSS variables, so read the active theme colours here.
      const styles = getComputedStyle(root);
      const accent = styles.getPropertyValue("--accent-rgb").trim() || "0 255 136";
      const bg = styles.getPropertyValue("--bg-rgb").trim() || "10 10 10";

      // Fade trail — slower fade = longer trails
      ctx.fillStyle = `rgb(${bg} / 0.03)`;
      ctx.fillRect(0, 0, W, H);

      ctx.font = `${FONT_SIZE}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * FONT_SIZE;
        const y = drops[i] * FONT_SIZE;

        // Head char — bright
        ctx.fillStyle = `rgb(${accent} / 0.9)`;
        ctx.fillText(ch, x, y);

        // Trail chars — dim (drawn by fade)
        ctx.fillStyle = `rgb(${accent} / 0.35)`;
        ctx.fillText(ch, x, y - FONT_SIZE);

        // Reset column randomly
        if (y > H && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.18;
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 0.11 ,
        zIndex: 0,
      }}
    />
  );
}

const SUGGESTIONS = [
  { label: "~/projects", href: "/projects", desc: "See what I've shipped" },
  { label: "~/stack",    href: "/stack",    desc: "Tools I work with" },
  { label: "~/about",   href: "/about",    desc: "Who's behind the keyboard" },
  { label: "~/home",    href: "/",         desc: "Back to base" },
];

export default function NotFound() {
  const [glitchActive, setGlitchActive] = useState(false);
  const [typed, setTyped] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const pathname = usePathname();
  const headline = useGlitch("404", glitchActive);

  const fullText = "page not found";

  // typewriter for subtitle
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setTyped(fullText.slice(0, ++i));
      if (i >= fullText.length) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, []);

  // cursor blink
  useEffect(() => {
    const id = setInterval(() => setShowCursor(p => !p), 530);
    return () => clearInterval(id);
  }, []);

  // periodic glitch
  useEffect(() => {
    const trigger = () => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 800);
    };
    trigger();
    const id = setInterval(trigger, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      background: "var(--bg)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "32px var(--px)",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        .nf-inner { max-width: 860px; width: 100%; }
        .nf-terminal { padding: 20px 24px; font-size: 0.78rem; }
        .nf-terminal-path { word-break: break-all; }
        @media (max-width: 600px) {
          .nf-inner { max-width: 100%; }
          .nf-terminal { padding: 14px 16px; font-size: 0.72rem; }
          .nf-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
      {/* Binary rain background */}
      <BinaryRain />

      {/* ambient glow */}
      <div aria-hidden style={{
        position: "absolute", top: "20%", left: "50%",
        transform: "translateX(-50%)",
        width: 480, height: 480,
        background: "radial-gradient(circle, rgb(var(--accent-rgb) / 0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      <div className="nf-inner" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>

        {/* site name */}
        <Link href="/" style={{
          display: "inline-block",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.8rem",
          color: "var(--fg-dim)",
          textDecoration: "none",
          letterSpacing: "0.08em",
          marginBottom: 24,
        }}>
          <span style={{ color: "var(--green)" }}>~/</span>dev.jaspreetsingh
        </Link>

        {/* big 404 */}
        <div style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "clamp(6rem, 20vw, 11rem)",
          fontWeight: 700,
          lineHeight: 1,
          color: "var(--green)",
          letterSpacing: "-0.04em",
          textShadow: glitchActive
            ? "3px 0 #ff0055, -3px 0 #00eeff"
            : "0 0 40px rgb(var(--accent-rgb) / 0.25)",
          transition: "text-shadow 0.1s",
          userSelect: "none",
        }}>
          {headline}
        </div>

        {/* typewriter subtitle */}
        <p style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "1rem",
          color: "var(--fg-dim)",
          marginTop: 8,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}>
          {typed}
          <span style={{ opacity: showCursor ? 1 : 0, color: "var(--green)" }}>_</span>
        </p>

        {/* terminal block */}
        <div className="nf-terminal" style={{
          marginTop: 40,
          background: "var(--card)",
          border: "1px solid var(--border-bright)",
          borderRadius: "var(--radius)",
          textAlign: "left",
          fontFamily: "var(--font-geist-mono)",
        }}>
          <div style={{ color: "var(--muted)", marginBottom: 12 }}>
            <span style={{ color: "var(--green)" }}>$</span>{" "}
            <span className="nf-terminal-path">resolve --path &quot;{pathname}&quot;</span>
          </div>
          <div style={{ color: "#ff6b6b", marginBottom: 4 }}>✗ Error: route not registered</div>
          <div style={{ color: "var(--fg-dim)" }}>→ Did you mean one of these?</div>
        </div>

        {/* suggestion links */}
        <div className="nf-grid" style={{
          marginTop: 24,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
        }}>
          {SUGGESTIONS.map((s) => (
            <Link key={s.href} href={s.href} style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "14px 16px",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              textDecoration: "none",
              transition: "border-color 0.2s, background 0.2s",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgb(var(--accent-rgb) / 0.4)";
                (e.currentTarget as HTMLElement).style.background = "var(--card-hover)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.background = "var(--card)";
              }}
            >
              <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.78rem", color: "var(--green)" }}>
                {s.label}
              </span>
              <span style={{ fontSize: "0.72rem", color: "var(--fg-dim)" }}>{s.desc}</span>
            </Link>
          ))}
        </div>

        {/* bottom hint */}
        <p style={{ marginTop: 32, fontSize: "0.72rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}>
          press <kbd style={{
            background: "var(--card)", border: "1px solid var(--border-bright)",
            borderRadius: 4, padding: "1px 6px", color: "var(--fg-dim)",
          }}>Alt + ←</kbd> to go back
        </p>
      </div>
    </main>
  );
}
