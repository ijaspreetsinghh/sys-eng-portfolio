"use client";
import { OPEN_ASSISTANT_EVENT } from "@/lib/assistant/shared";

/** Button that opens the site assistant from anywhere on the page. */
export default function AskAssistantButton({
  children = "✦ Try the AI assistant",
  className = "btn-primary",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}>
      {children}
    </button>
  );
}
