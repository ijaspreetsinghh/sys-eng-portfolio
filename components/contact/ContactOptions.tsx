"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/data";
import { OPEN_ASSISTANT_EVENT } from "@/lib/assistant/shared";
import WhatsAppReveal from "@/components/contact/WhatsAppReveal";
import ContactTrigger from "@/components/contact/ContactTrigger";

const CalButton = dynamic(() => import("@/components/CalButton"), { ssr: false });

/** Every way to reach Jaspreet, in one grid. Used on /contact and in the "Let's talk" panel. */
export default function ContactOptions({ onNavigate, compact = false }: { onNavigate?: () => void; compact?: boolean }) {
  return (
    <div className={`contact-options${compact ? " is-compact" : ""}`}>
      {/* Book a call */}
      <div className="contact-option is-featured">
        <span className="contact-icon" aria-hidden="true">◷</span>
        <div className="contact-option-body">
          <p className="contact-option-title">Book a free 30-min call</p>
          <p className="contact-option-desc">Pick a time that suits you. Best for new projects and roles.</p>
          <div className="contact-option-actions">
            <CalButton className="btn-primary btn-sm" label="Pick a time →" style={{}} />
          </div>
        </div>
      </div>

      <WhatsAppReveal />

      {/* Email */}
      <div className="contact-option">
        <span className="contact-icon" aria-hidden="true">@</span>
        <div className="contact-option-body">
          <p className="contact-option-title">Email</p>
          <p className="contact-option-desc">Choose a starting message and send. I reply within 24 hours.</p>
          <div className="contact-option-actions">
            <ContactTrigger channel="email" className="btn-secondary btn-sm">Write an email</ContactTrigger>
          </div>
        </div>
      </div>

      {/* Contact form */}
      <div className="contact-option">
        <span className="contact-icon" aria-hidden="true">✎</span>
        <div className="contact-option-body">
          <p className="contact-option-title">Send a message</p>
          <p className="contact-option-desc">Tell me about your project. I reply within 24 hours.</p>
          <div className="contact-option-actions">
            <Link href="/contact#contact" className="btn-secondary btn-sm" onClick={onNavigate}>Open form</Link>
          </div>
        </div>
      </div>

      {/* AI assistant */}
      <div className="contact-option">
        <span className="contact-icon" aria-hidden="true">✦</span>
        <div className="contact-option-body">
          <p className="contact-option-title">Not sure what you need?</p>
          <p className="contact-option-desc">Describe your problem to my AI assistant. It drafts a brief you can send me.</p>
          <div className="contact-option-actions">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => { onNavigate?.(); window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT)); }}
            >
              Ask the assistant
            </button>
          </div>
        </div>
      </div>

      {/* LinkedIn + CV */}
      <div className="contact-option">
        <span className="contact-icon" aria-hidden="true">in</span>
        <div className="contact-option-body">
          <p className="contact-option-title">Recruiters &amp; teams</p>
          <p className="contact-option-desc">Also open to the right remote AI Engineer role.</p>
          <div className="contact-option-actions">
            <a href="/jaspreetcv.pdf" download className="btn-primary btn-sm">↓ Download CV</a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">LinkedIn ↗</a>
            <Link href="/hire" className="btn-ghost btn-sm" onClick={onNavigate}>Recruiter page →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
