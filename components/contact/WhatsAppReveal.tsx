"use client";
import { useState } from "react";
import { trackLead } from "@/lib/analytics";

// Spam protection: the handle is never in the server-rendered HTML. It is assembled in the
// browser only after a visitor clicks, so HTML scrapers and most harvesting bots never see it.
const PARTS = ["jas", "saj", "jadd"];
const handle = () => PARTS.join("");

type Variant = "card" | "inline";

export default function WhatsAppReveal({ variant = "card" }: { variant?: Variant }) {
  const [shown, setShownState] = useState(false);
  const setShown = (v: boolean) => {
    setShownState(v);
    if (v) trackLead("whatsapp_reveal", { where: variant });
  };
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`@${handle()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard unavailable */ }
  }

  if (variant === "inline") {
    return shown ? (
      <a
        href={`https://wa.me/${handle()}`}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="nav-link"
        style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
      >
        <span className="contact-mini-icon" aria-hidden="true">wa</span>
        @{handle()} ↗
      </a>
    ) : (
      <button
        type="button"
        onClick={() => setShown(true)}
        className="nav-link"
        style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6, background: "none", border: 0, cursor: "pointer", padding: "4px 0" }}
      >
        <span className="contact-mini-icon" aria-hidden="true">wa</span>
        WhatsApp
      </button>
    );
  }

  return (
    <div className="contact-option">
      <span className="contact-icon is-wa" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
      </span>
      <div className="contact-option-body">
        <p className="contact-option-title">WhatsApp</p>
        {shown ? (
          <>
            <p className="contact-option-value">@{handle()}</p>
            <div className="contact-option-actions">
              <a href={`https://wa.me/${handle()}`} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary btn-sm">
                Open chat ↗
              </a>
              <button type="button" onClick={copy} className="btn-secondary btn-sm">{copied ? "Copied" : "Copy username"}</button>
            </div>
            <p className="contact-option-hint">If the link doesn&apos;t open a chat, search @{handle()} in WhatsApp.</p>
          </>
        ) : (
          <>
            <p className="contact-option-desc">Quick questions and project chats. Hidden from bots until you ask.</p>
            <div className="contact-option-actions">
              <button type="button" onClick={() => setShown(true)} className="btn-secondary btn-sm">Show WhatsApp</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
