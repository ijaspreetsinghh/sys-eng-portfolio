"use client";
import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { OPEN_ASSISTANT_EVENT } from "@/lib/assistant/shared";
import { trackLead } from "@/lib/analytics";

// The panel (and its logic) is only downloaded when a visitor opens the assistant.
const AssistantPanel = dynamic(() => import("@/components/assistant/AssistantPanel"), { ssr: false });

export default function SiteAssistant() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Let other parts of the page (e.g. the hero button) open the assistant.
  const openAssistant = useCallback(() => {
    setOpen(true);
    trackLead("assistant_open", { page: window.location.pathname });
  }, []);

  useEffect(() => {
    const onOpen = () => openAssistant();
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, [openAssistant]);

  return (
    <>
      {open && <AssistantPanel onClose={close} />}
      {!open && (
        <button
          type="button"
          className="assistant-launcher"
          onClick={openAssistant}
          aria-label="Open AI assistant: ask about Jaspreet's work and services"
        >
          <span className="assistant-badge" aria-hidden="true">AI</span>
          <span className="assistant-launcher-text">Ask about my work</span>
        </button>
      )}
    </>
  );
}
