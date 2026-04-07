"use client";
import { useEffect, useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { SOCIAL_LINKS } from "@/lib/data";

/* ── Aurora beam — fills as you scroll toward bottom of page ── */
function AuroraBeam() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) { setProgress(1); return; }
      setProgress(Math.min(scrollTop / docHeight, 1));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        height: 2,
        overflow: "visible",
        margin: "0 0 0 0",
      }}
    >
      {/* Main beam */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 1,
        width: `${progress * 100}%`,
        background: "linear-gradient(90deg, #00ff88, #00cfff, #a855f7, #ff6b6b)",
        transition: "width 0.05s linear",
        borderRadius: 1,
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute",
        top: -3,
        left: 0,
        height: 7,
        width: `${progress * 100}%`,
        background: "linear-gradient(90deg, rgba(0,255,136,0.15), rgba(0,207,255,0.15), rgba(168,85,247,0.15), rgba(255,107,107,0.1))",
        filter: "blur(4px)",
        transition: "width 0.05s linear",
        borderRadius: 4,
      }} />
      {/* Tip dot */}
      {progress > 0.01 && progress < 0.99 && (
        <div style={{
          position: "absolute",
          top: -3,
          left: `calc(${progress * 100}% - 4px)`,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 0 8px #a855f7, 0 0 16px rgba(168,85,247,0.5)",
          transition: "left 0.05s linear",
        }} />
      )}
    </div>
  );
}

/* ── Contact form ── */
type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!captchaToken) {
      setStatus("error");
      setStatusMsg("Please complete the captcha.");
      return;
    }
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          captchaToken,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unknown error");
      setStatus("success");
      setStatusMsg("Message sent! I'll get back to you within 24 hours.");
      formRef.current?.reset();
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    } catch (err: unknown) {
      setStatus("error");
      setStatusMsg(err instanceof Error ? err.message : "Failed to send. Please email me directly.");
      captchaRef.current?.resetCaptcha();
      setCaptchaToken(null);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--border-bright)",
    borderRadius: 6,
    padding: "10px 12px",
    fontSize: "0.82rem",
    color: "var(--fg)",
    fontFamily: "var(--font-geist-mono), monospace",
    outline: "none",
    letterSpacing: "0.01em",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-geist-mono)",
    fontSize: "0.62rem",
    color: "var(--muted)",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    display: "block",
    marginBottom: 6,
  };

  return (
    <section id="contact" style={{ background: "var(--bg)" }}>
      {/* Aurora scroll beam */}
      <AuroraBeam />

      {/* Form area */}
      <div style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "56px var(--px) 72px",
        alignItems: "start",
      }}
        className="contact-grid"
      >
        {/* Left — copy */}
        <div>
          <p className="section-label" style={{ marginBottom: 16 }}>Get in touch</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.02em",
            lineHeight: 1.25,
            marginBottom: 14,
          }}>
            Have a project in mind?{" "}
            <span style={{ color: "var(--green)" }}>Let&apos;s talk.</span>
          </h2>
          <p style={{
            fontSize: "0.84rem",
            color: "var(--fg-dim)",
            lineHeight: 1.75,
            marginBottom: 32,
            maxWidth: 360,
          }}>
            Open to full-time remote roles, freelance projects, and interesting
            collaborations. I&apos;ll get back within 24 hours.
          </p>

          {/* Quick links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "email",    href: `mailto:${SOCIAL_LINKS.email}`,  value: SOCIAL_LINKS.email },
              { label: "linkedin", href: SOCIAL_LINKS.linkedin,            value: "linkedin.com/in/ijaspreetsinghh" },
              { label: "github",   href: SOCIAL_LINKS.github,              value: "github.com/ijaspreetsinghh" },
            ].map((l) => (
              <div key={l.label} style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.75rem",
                display: "flex",
                gap: 14,
              }}>
                <span style={{ color: "var(--muted)", minWidth: 60 }}>{l.label}</span>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="nav-link"
                >
                  {l.value}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Terminal header bar */}
          <div style={{
            background: "#0d0d0d",
            border: "1px solid var(--border)",
            borderRadius: "8px 8px 0 0",
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
            gap: 6,
            borderBottom: "none",
          }}>
            {["#ff5f57","#febc2e","#28c840"].map((c) => (
              <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, flexShrink: 0 }} />
            ))}
            <span style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              color: "var(--muted)",
              marginLeft: 8,
              letterSpacing: "0.04em",
            }}>
              new-message.md
            </span>
          </div>

          {/* Form body */}
          <div style={{
            background: "#0d0d0d",
            border: "1px solid var(--border)",
            borderRadius: "0 0 8px 8px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            overflow: "hidden",
          }}
            className="form-body"
          >
            <div className="grid-2">
              <div>
                <label style={labelStyle}>Name</label>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="your name"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,136,0.35)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,136,0.35)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="tell me about your project..."
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.65 }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,136,0.35)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")}
              />
            </div>

            {/* hCaptcha widget — scale down on narrow screens */}
            <div className="captcha-wrap">
              <HCaptcha
                ref={captchaRef}
                sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY!}
                theme="dark"
                onVerify={(token) => setCaptchaToken(token)}
                onExpire={() => setCaptchaToken(null)}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="btn-primary"
                style={{ opacity: status === "success" ? 0.7 : 1 }}
              >
                {status === "sending" ? "sending…" : status === "success" ? "✓ sent" : "send message →"}
              </button>
              {statusMsg && (
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.7rem",
                  color: status === "success" ? "var(--green)" : "#ff6b6b",
                }}>
                  {statusMsg}
                </span>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
