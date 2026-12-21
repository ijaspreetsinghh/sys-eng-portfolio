"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { trackLead } from "@/lib/analytics";
import type { Channel } from "@/components/contact/ContactDialog";

// The dialog (and the Turnstile script) only load once someone clicks.
const ContactDialog = dynamic(() => import("@/components/contact/ContactDialog"), { ssr: false });

/** A button that opens the WhatsApp or email dialog. Style it with className/style like a link or a button. */
export default function ContactTrigger({
  channel,
  className,
  style,
  children,
  onOpen,
}: {
  channel: Channel;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={className}
        style={style}
        onClick={() => {
          // Final clicks on wa.me / mailto: links are counted by LeadTracker; here we only count the dialog opening.
          trackLead(channel === "whatsapp" ? "whatsapp_reveal" : "contact_panel_open", { where: "dialog" });
          onOpen?.();
          setOpen(true);
        }}
      >
        {children}
      </button>
      {open && <ContactDialog channel={channel} onClose={() => setOpen(false)} />}
    </>
  );
}
