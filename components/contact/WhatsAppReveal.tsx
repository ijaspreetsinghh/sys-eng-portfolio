"use client";
import ContactTrigger from "@/components/contact/ContactTrigger";

// The number is never in the page or the JavaScript bundle. It is fetched from /api/reveal
// only after the visitor passes a Turnstile check inside the dialog.

type Variant = "card" | "inline";

export default function WhatsAppReveal({ variant = "card" }: { variant?: Variant }) {
  if (variant === "inline") {
    return (
      <ContactTrigger
        channel="whatsapp"
        className="nav-link"
        style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6, background: "none", border: 0, cursor: "pointer", padding: "4px 0", textAlign: "left" }}
      >
        <span className="contact-mini-icon" aria-hidden="true">wa</span>
        WhatsApp
      </ContactTrigger>
    );
  }

  return (
    <div className="contact-option">
      <span className="contact-icon is-wa" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
      </span>
      <div className="contact-option-body">
        <p className="contact-option-title">WhatsApp</p>
        <p className="contact-option-desc">Quick questions and project chats. Choose a starting message and send.</p>
        <div className="contact-option-actions">
          <ContactTrigger channel="whatsapp" className="btn-secondary btn-sm">Message on WhatsApp</ContactTrigger>
        </div>
      </div>
    </div>
  );
}
