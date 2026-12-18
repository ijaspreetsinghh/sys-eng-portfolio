"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { OPEN_CONTACT_EVENT } from "@/lib/assistant/shared";
import { trackLead } from "@/lib/analytics";

// Options (and the Cal.com embed inside them) only load when the panel is first opened.
const ContactOptions = dynamic(() => import("@/components/contact/ContactOptions"), { ssr: false });

/** "Let's talk" panel. Opened from anywhere by dispatching OPEN_CONTACT_EVENT on window. */
export default function ContactSheet() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus();
  }, []);

  useEffect(() => {
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      trackLead("contact_panel_open", { page: window.location.pathname });
    };
    window.addEventListener(OPEN_CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="sheet-backdrop" onClick={close}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-head">
          <div>
            <p id="sheet-title" className="sheet-title">Let&apos;s talk</p>
            <p className="sheet-sub">Choose whatever is easiest. I usually reply within 24 hours.</p>
          </div>
          <button ref={closeRef} type="button" className="assistant-icon-btn" onClick={close} aria-label="Close">✕</button>
        </div>
        <div className="sheet-body">
          <ContactOptions compact onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}
