"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BRIEF_EVENT, BRIEF_HANDOFF_KEY } from "@/lib/assistant/shared";
import { trackLead } from "@/lib/analytics";
import CalButton from "@/components/CalButton";
import ContactTrigger from "@/components/contact/ContactTrigger";
import Turnstile, { type TurnstileHandle } from "@/components/Turnstile";

type Link = { href: string; label: string };
type Message = {
  role: "user" | "assistant";
  content: string;
  links?: Link[];
  brief?: string;
  bookCall?: boolean;
  suggestions?: string[];
  error?: boolean;
};

const STORAGE_KEY = "assistant-conversation";

const STARTERS = [
  "What does Jaspreet do?",
  "What has he built for manufacturers?",
  "I want to automate a manual process",
  "How can I get in touch?",
];

export default function AssistantPanel({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  // Turnstile check: shown until the server accepts it (it then sets a 30-minute cookie), and again if it asks for another.
  const [needCaptcha, setNeedCaptcha] = useState(true);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Restore the conversation for this browser tab.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch { /* ignore */ }
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20))); } catch { /* ignore */ }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    if (needCaptcha && !captchaToken) {
      setMessages((m) => [...m, { role: "assistant", content: "Please wait for the security check below to finish, then send again.", error: true }]);
      return;
    }
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    // Booking intent is handled locally: instant, and needs no model call or captcha.
    if (/\b(book|schedule|arrange|set up)\b[^.?!]{0,30}\b(call|meeting|chat|slot|demo)\b/i.test(content)) {
      setMessages((m) => [...m, {
        role: "assistant",
        content: "Sure. Pick a time that suits you and Jaspreet will meet you for a free 30-minute call.",
        bookCall: true,
      }]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: pathname,
          captchaToken: needCaptcha ? captchaToken : undefined,
          messages: next.filter((m) => !m.error).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.code === "captcha") { setNeedCaptcha(true); turnstileRef.current?.reset(); }
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      setNeedCaptcha(false);
      setCaptchaToken(null);
      setMessages((m) => [...m, {
        role: "assistant",
        content: json.reply,
        links: json.links,
        brief: json.brief || undefined,
        bookCall: json.bookCall === true,
        suggestions: json.suggestions,
      }]);
    } catch (err) {
      setMessages((m) => [...m, {
        role: "assistant",
        content: err instanceof Error ? err.message : "Something went wrong. Please try again.",
        error: true,
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function sendBrief(brief: string) {
    trackLead("assistant_brief_sent");
    try { sessionStorage.setItem(BRIEF_HANDOFF_KEY, brief); } catch { /* ignore */ }
    onClose();
    if (pathname === "/contact") {
      window.dispatchEvent(new Event(BRIEF_EVENT));
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/contact#contact");
    }
  }

  async function copyBrief(brief: string, i: number) {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(i);
      setTimeout(() => setCopied(null), 1500);
    } catch { /* ignore */ }
  }

  function reset() {
    setMessages([]);
    try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    inputRef.current?.focus();
  }

  const last = messages[messages.length - 1];
  const followUps = !loading && last?.role === "assistant" && !last.error ? last.suggestions ?? [] : [];

  return (
    <div className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
      {/* Header */}
      <div className="assistant-header">
        <div>
          <p id="assistant-title" className="assistant-title">
            <span className="assistant-badge" aria-hidden="true">AI</span> Ask about Jaspreet
          </p>
          <p className="assistant-subtitle">Work, services, and how to get in touch</p>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {messages.length > 0 && (
            <button type="button" className="assistant-icon-btn" onClick={reset} aria-label="Start a new conversation" title="New conversation">↺</button>
          )}
          <button type="button" className="assistant-icon-btn" onClick={onClose} aria-label="Close assistant" title="Close">✕</button>
        </div>
      </div>

      {/* Conversation */}
      <div ref={listRef} className="assistant-body" aria-live="polite">
        {messages.length === 0 && (
          <div className="assistant-intro">
            <p>
              Hi! I can tell you about Jaspreet&apos;s experience and projects, suggest which of his services fit
              your business problem, and help you write a short brief to send him.
            </p>
            <div className="assistant-chips">
              {STARTERS.map((s) => (
                <button key={s} type="button" className="assistant-chip" onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`assistant-msg ${m.role === "user" ? "is-user" : "is-bot"}${m.error ? " is-error" : ""}`}>
            <p className="assistant-text">{m.content}</p>

            {m.links && m.links.length > 0 && (
              <div className="assistant-links">
                {m.links.map((l) => (
                  <a key={l.href} href={l.href} className="assistant-link" onClick={() => !l.href.endsWith(".pdf") && onClose()}
                    {...(l.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l.label} →
                  </a>
                ))}
              </div>
            )}

            {m.bookCall && !m.brief && (
              <div style={{ marginTop: 10 }}>
                <CalButton className="btn-primary assistant-sm-btn" label="Book a free 30-minute call →" style={{}} />
              </div>
            )}

            {m.brief && (
              <div className="assistant-brief">
                <p className="assistant-brief-label">Draft project brief</p>
                <p className="assistant-text">{m.brief}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                  <button type="button" className="btn-primary assistant-sm-btn" onClick={() => sendBrief(m.brief!)}>
                    Send to Jaspreet →
                  </button>
                  <CalButton className="btn-secondary assistant-sm-btn" label="Book a call" style={{}} />
                  <button type="button" className="btn-ghost assistant-sm-btn" onClick={() => copyBrief(m.brief!, i)}>
                    {copied === i ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="assistant-msg is-bot" aria-label="Assistant is typing">
            <span className="assistant-typing"><span /><span /><span /></span>
          </div>
        )}

        {followUps.length > 0 && (
          <div className="assistant-chips" style={{ marginTop: 4 }}>
            {followUps.map((s) => (
              <button key={s} type="button" className="assistant-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      {needCaptcha && (
        <div style={{ padding: "0 14px 8px" }}>
          <Turnstile ref={turnstileRef} action="assistant" onToken={setCaptchaToken} />
        </div>
      )}

      {/* Input */}
      <form className="assistant-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <label htmlFor="assistant-input" className="sr-only">Your question</label>
        <textarea
          id="assistant-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, 1000))}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          rows={1}
          placeholder="Ask a question or describe your project…"
          className="assistant-input"
          disabled={loading}
        />
        <button type="submit" className="btn-primary assistant-send" disabled={loading || !input.trim()} aria-label="Send">
          ↑
        </button>
      </form>

      <div className="assistant-footer">
        <span>AI answers are based on this website and may be imperfect.</span>
        <span>
          <a href="/contact" onClick={onClose}>Contact</a> · <ContactTrigger channel="email" className="link-btn" style={{ textDecoration: "underline" }}>Email</ContactTrigger>
        </span>
      </div>
    </div>
  );
}
