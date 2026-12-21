"use client";
import { useEffect, useRef, useState } from "react";
import Turnstile, { type TurnstileHandle } from "@/components/Turnstile";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { SOCIAL_LINKS } from "@/lib/data";
import Reveal from "@/components/Reveal";
import { BRIEF_EVENT, BRIEF_HANDOFF_KEY } from "@/lib/assistant/shared";
import { trackLead } from "@/lib/analytics";
import { ENQUIRY_TYPES, BUDGETS, TIMELINES } from "@/lib/contactFields";

/* ── Aurora beam ── */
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
    <div aria-hidden="true" style={{ position: "relative", height: 2, overflow: "visible" }}>
      <div style={{
        position: "absolute", top: 0, left: 0, height: 1,
        width: `${progress * 100}%`,
        background: "linear-gradient(90deg, var(--accent), var(--signal))",
        transition: "width 0.05s linear", borderRadius: 1,
      }} />
      <div style={{
        position: "absolute", top: -3, left: 0, height: 7,
        width: `${progress * 100}%`,
        background: "linear-gradient(90deg, rgb(var(--accent-rgb) / 0.18), rgb(var(--accent-2-rgb) / 0.14))",
        filter: "blur(4px)", transition: "width 0.05s linear", borderRadius: 4,
      }} />
      {progress > 0.01 && progress < 0.99 && (
        <div style={{
          position: "absolute", top: -3,
          left: `calc(${progress * 100}% - 4px)`,
          width: 8, height: 8, borderRadius: "50%", background: "#fff",
          boxShadow: "0 0 8px var(--signal), 0 0 16px rgb(var(--accent-2-rgb) / 0.5)",
          transition: "left 0.05s linear",
        }} />
      )}
    </div>
  );
}

/* ── Contact form — protected by Cloudflare Turnstile ── */
type FormStatus = "idle" | "sending" | "success" | "error";

function ContactForm({ captcha }: { captcha: boolean }) {
  const [token, setToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Pre-fill the message with a project brief drafted by the site assistant, if one was handed off.
  // The brief is kept until the message is sent, so it survives navigation and remounts.
  useEffect(() => {
    const applyBrief = () => {
      try {
        const brief = sessionStorage.getItem(BRIEF_HANDOFF_KEY);
        if (brief && messageRef.current && !messageRef.current.value) {
          messageRef.current.value = brief;
        }
      } catch { /* storage unavailable */ }
    };
    applyBrief();
    window.addEventListener(BRIEF_EVENT, applyBrief);
    return () => window.removeEventListener(BRIEF_EVENT, applyBrief);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) {
      setStatus("error");
      setStatusMsg("Please wait for the security check to finish, then send again.");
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
          company: data.get("company"),
          building: data.get("building"),
          type: data.get("type"),
          budget: data.get("budget"),
          timeline: data.get("timeline"),
          message: data.get("message"),
          captchaToken: token,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unknown error");
      trackLead("contact_form_sent", { type: String(data.get("type") || "project") });
      setStatus("success");
      setStatusMsg("Message sent! Check your inbox for a confirmation. I'll reply within 24 hours.");
      formRef.current?.reset();
      try { sessionStorage.removeItem(BRIEF_HANDOFF_KEY); } catch { /* ignore */ }
    } catch (err: unknown) {
      setStatus("error");
      setStatusMsg(err instanceof Error ? err.message : "Failed to send. Please email me directly.");
      // Tokens are single-use, so a failed attempt needs a fresh check.
      turnstileRef.current?.reset();
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgb(var(--tint-rgb) / 0.03)",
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
    <form ref={formRef} onSubmit={handleSubmit} suppressHydrationWarning style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        {/* Terminal header */}
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "8px 8px 0 0",
          padding: "8px 14px",
          display: "flex", alignItems: "center", gap: 6,
          borderBottom: "none",
        }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, flexShrink: 0 }} />
          ))}
          <span style={{
            fontFamily: "var(--font-geist-mono)", fontSize: "0.65rem",
            color: "var(--muted)", marginLeft: 8, letterSpacing: "0.04em",
          }}>
            new-message.md
          </span>
        </div>

        {/* Form body */}
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "0 0 8px 8px",
          padding: "20px",
          display: "flex", flexDirection: "column", gap: 14,
          overflow: "hidden",
        }} className="form-body">
          <div className="grid-2">
            <div>
              <label style={labelStyle}>Name</label>
              <input required name="name" type="text" placeholder="your name" style={inputStyle} suppressHydrationWarning
                onFocus={(e) => (e.target.style.borderColor = "rgb(var(--accent-rgb) / 0.35)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")} />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input required name="email" type="email" placeholder="you@company.com" style={inputStyle} suppressHydrationWarning
                onFocus={(e) => (e.target.style.borderColor = "rgb(var(--accent-rgb) / 0.35)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")} />
            </div>
          </div>

          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={labelStyle}>I&apos;m getting in touch about</legend>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {ENQUIRY_TYPES.map((t, i) => (
                <label key={t.value} className="choice-pill">
                  <input type="radio" name="type" value={t.value} defaultChecked={i === 0} />
                  <span>{t.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid-3">
            <div>
              <label htmlFor="cf-company" style={labelStyle}>Company <span style={{ textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
              <input id="cf-company" name="company" type="text" maxLength={120} autoComplete="organization" placeholder="Company or team" style={inputStyle} suppressHydrationWarning />
            </div>
            <div>
              <label htmlFor="cf-budget" style={labelStyle}>Budget <span style={{ textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
              <select id="cf-budget" name="budget" style={inputStyle} defaultValue="">
                {BUDGETS.map((b) => <option key={b} value={b}>{b || "Select…"}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="cf-timeline" style={labelStyle}>Timeline <span style={{ textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
              <select id="cf-timeline" name="timeline" style={inputStyle} defaultValue="">
                {TIMELINES.map((t) => <option key={t} value={t}>{t || "Select…"}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cf-building" style={labelStyle}>What are you building? <span style={{ textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
            <input id="cf-building" name="building" type="text" maxLength={160} placeholder="e.g. a booking app for my clinic, an AI assistant for support" style={inputStyle} suppressHydrationWarning />
          </div>

          <div>
            <label style={labelStyle}>Message</label>
            <textarea ref={messageRef} required name="message" rows={5} placeholder="tell me about your project..." suppressHydrationWarning
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.65 }}
              onFocus={(e) => (e.target.style.borderColor = "rgb(var(--accent-rgb) / 0.35)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-bright)")} />
          </div>

          {captcha && <Turnstile ref={turnstileRef} action="contact_form" onToken={setToken} />}

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <button type="submit"
              disabled={status === "sending" || status === "success" || !token}
              className="btn-primary"
              style={{ opacity: status === "success" ? 0.7 : 1 }}>
              {status === "sending" ? "sending…" : status === "success" ? "✓ sent" : "send message →"}
            </button>
            {statusMsg && (
              <span style={{
                fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem",
                color: status === "success" ? "var(--green)" : "var(--danger)",
              }}>
                {statusMsg}
              </span>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

/* ── Inner grid — left copy + right form ── */
function ContactInner({ captcha }: { captcha: boolean }) {
  return (
    <div style={{
      maxWidth: "var(--max-w)",
      margin: "0 auto",
      padding: "var(--py-section) var(--px)",
      alignItems: "start",
    }} className="contact-grid">

      {/* Left — copy */}
      <Reveal direction="left">
        <div>
          <p className="section-label" style={{ marginBottom: 16 }}>Get in touch</p>
          <h2 style={{
            fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontWeight: 700,
            color: "var(--fg)", letterSpacing: "-0.02em",
            lineHeight: 1.25, marginBottom: 14,
          }}>
            Have a project in mind?{" "}
            <span style={{ color: "var(--green)" }}>Let&apos;s talk.</span>
          </h2>
          <p style={{
            fontSize: "0.84rem", color: "var(--fg-dim)",
            lineHeight: 1.75, marginBottom: 32, maxWidth: 360,
          }}>
            Available for freelance projects and long-term client work worldwide. I&apos;ll respond within 24 hours.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ color: "var(--muted)", minWidth: 60, flexShrink: 0 }}>email</span>
              <ContactTrigger channel="email" className="link-btn" style={{ color: "var(--green)", fontFamily: "var(--font-geist-mono)", fontSize: "0.75rem" }}>
                write an email
              </ContactTrigger>
            </div>
            {[
              { label: "linkedin", href: SOCIAL_LINKS.linkedin,            value: "jaspreetsinghdev" },
              { label: "github",   href: SOCIAL_LINKS.github,              value: "ijaspreetsinghh" },
            ].map((l) => (
              <div key={l.label} style={{
                fontFamily: "var(--font-geist-mono)", fontSize: "0.75rem",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <span style={{ color: "var(--muted)", minWidth: 60, flexShrink: 0 }}>{l.label}</span>
                <a href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    color: "var(--green)",
                    textDecoration: "none",
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.75rem",
                    transition: "opacity 0.15s",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {l.value}
                </a>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Right — form */}
      <Reveal direction="right" delay={100}>
        <ContactForm captcha={captcha} />
      </Reveal>
    </div>
  );
}

/* ── Section wrapper — the captcha loads lazily when the section nears the viewport ── */
export default function ContactSection() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) { setMounted(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setMounted(true); observer.disconnect(); } },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contact" style={{ background: "var(--bg)" }}>
      <AuroraBeam />
      <ContactInner captcha={mounted} />
    </section>
  );
}
