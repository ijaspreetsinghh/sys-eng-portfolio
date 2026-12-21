"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Turnstile, { type TurnstileHandle } from "@/components/Turnstile";
import { TEMPLATES } from "@/lib/contact/templates";
import { trackLead } from "@/lib/analytics";

export type Channel = "whatsapp" | "email";

const COPY = {
  whatsapp: { title: "Message on WhatsApp", intro: "Pick a starting message. You can edit it before it opens in WhatsApp." },
  email: { title: "Send an email", intro: "Pick a starting message. You can edit it before it opens in your email app." },
} as const;

/** Modal dialog: choose a template, pass the Turnstile check, then open WhatsApp or the email app. */
export default function ContactDialog({ channel, onClose }: { channel: Channel; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const [message, setMessage] = useState(channel === "whatsapp" ? TEMPLATES[0].whatsapp : TEMPLATES[0].email);
  const [subject, setSubject] = useState(TEMPLATES[0].subject);
  const [value, setValue] = useState<string | null>(null); // revealed number or address
  const [needCheck, setNeedCheck] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const reveal = useCallback(async (captchaToken?: string) => {
    try {
      const res = await fetch("/api/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, captchaToken }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && typeof json.value === "string") {
        setValue(json.value);
        setNeedCheck(false);
        setError("");
        return;
      }
      if (res.status === 403) {
        // No valid pass yet: show the check (or, if a fresh token was rejected, ask for another).
        setNeedCheck(true);
        if (captchaToken) { setError(json.error || "Security check failed. Please try again."); turnstileRef.current?.reset(); }
        return;
      }
      setError(json.error || "Something went wrong. Please try again.");
    } catch {
      setError("Network error. Please try again.");
    }
  }, [channel]);

  // Open as a native modal (focus trap + Esc come free), and try a cookie-based pass first.
  useEffect(() => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
    // State is only set after the fetch resolves, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reveal();
  }, [reveal]);

  function pick(id: string) {
    const t = TEMPLATES.find((x) => x.id === id)!;
    setTemplateId(id);
    setSubject(t.subject);
    setMessage(channel === "whatsapp" ? t.whatsapp : t.email);
  }

  const href =
    value === null
      ? undefined
      : channel === "whatsapp"
        ? `https://wa.me/${value}?text=${encodeURIComponent(message)}`
        : `mailto:${value}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  async function copy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(channel === "whatsapp" ? `+${value}` : value);
      if (channel === "email") trackLead("email_copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard unavailable */ }
  }

  return (
    <dialog
      ref={dialogRef}
      className="cdlg"
      aria-labelledby="cdlg-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <div className="cdlg-inner">
        <div className="cdlg-head">
          <div>
            <h2 id="cdlg-title" className="cdlg-title">{COPY[channel].title}</h2>
            <p className="cdlg-intro">{COPY[channel].intro}</p>
          </div>
          <button type="button" className="assistant-icon-btn" onClick={() => dialogRef.current?.close()} aria-label="Close">✕</button>
        </div>

        <div className="cdlg-options" role="radiogroup" aria-label="Starting message">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={templateId === t.id}
              className={`cdlg-opt${templateId === t.id ? " is-on" : ""}`}
              onClick={() => pick(t.id)}
            >
              <span className="cdlg-opt-label">{t.label}</span>
              <span className="cdlg-opt-hint">{t.hint}</span>
            </button>
          ))}
        </div>

        {channel === "email" && (
          <div>
            <label htmlFor="cdlg-subject" className="cdlg-label">Subject</label>
            <input id="cdlg-subject" className="cdlg-field" value={subject} maxLength={150} onChange={(e) => setSubject(e.target.value)} />
          </div>
        )}
        <div>
          <label htmlFor="cdlg-message" className="cdlg-label">Message</label>
          <textarea
            id="cdlg-message"
            className="cdlg-field"
            rows={channel === "email" ? 9 : 5}
            value={message}
            maxLength={1500}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        {value === null && needCheck && (
          <div>
            <p className="cdlg-label">Quick security check</p>
            <Turnstile ref={turnstileRef} action={`reveal_${channel}`} onToken={(t) => { if (t) reveal(t); }} />
          </div>
        )}
        {value === null && !needCheck && !error && <p className="cdlg-note">Preparing…</p>}
        {error && <p role="alert" className="cdlg-error">{error}</p>}

        <div className="cdlg-actions">
          {href ? (
            <a
              href={href}
              {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
              className="btn-primary"
            >
              {channel === "whatsapp" ? "Open WhatsApp ↗" : "Open in email app ↗"}
            </a>
          ) : (
            <button type="button" className="btn-primary" disabled>
              {channel === "whatsapp" ? "Open WhatsApp ↗" : "Open in email app ↗"}
            </button>
          )}
          <button type="button" className="btn-secondary" onClick={copy} disabled={!value}>
            {copied ? "Copied" : channel === "whatsapp" ? "Copy number" : "Copy address"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
