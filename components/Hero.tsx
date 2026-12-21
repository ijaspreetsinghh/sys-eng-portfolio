import Image from "next/image";
import Link from "next/link";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";
import CalButtonLazy from "@/components/CalButtonLazy";
import { studio } from "@/lib/data";

const guardrails = ["Grounded answers", "Cost-capped", "Validated links"];

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="aurora aurora-hero" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-inner">
        {/* ── Copy ── */}
        <div className="hero-copy">
          <p className="fade-in eyebrow-pill">
            <span className="eyebrow-dot" aria-hidden="true" />
            AI Engineer · Full-Stack Developer
          </p>

          <h1 className="fade-in-1 hero-title">
            AI engineered for production, <span className="text-gradient">not just the demo.</span>
          </h1>

          <p className="fade-in-2 hero-lead">
            I&apos;m <strong>Jaspreet Singh</strong>. I design LLM-powered assistants and AI workflows for web,
            mobile and SaaS products, and I take half-built AI products to production:{" "}
            <strong>reliable, cost-optimised and effortless to use.</strong>
          </p>

          <div className="fade-in-3 hero-ctas">
            <CalButtonLazy className="btn-primary btn-lg" label="Book a free 30-min call" style={{}} />
            <Link href="/contact" className="btn-secondary btn-lg">Start a conversation</Link>
          </div>

          <p className="fade-in-3 hero-secondary-links">
            <AskAssistantButton className="hero-studio-link">✦ Ask the AI assistant</AskAssistantButton>
            <span aria-hidden="true">·</span>
            <Link href="/hire" className="hero-studio-link">Looking to hire me for a role? →</Link>
          </p>

          <div className="fade-in-4 hero-proof">
            <Image
              src="/jaspreetsingh.webp"
              alt="Jaspreet Singh"
              width={44}
              height={44}
              className="hero-avatar"
              priority
            />
            <p className="hero-proof-text">
              <strong>Jaspreet Singh</strong>
              <span>AI Engineer · Punjab, India · working with clients worldwide</span>
            </p>
          </div>

          <p className="fade-in-5 hero-meta">
            <span className="status-pill">
              <span className="pulse-dot" aria-hidden="true" />
              Taking on new client projects
            </span>
            <span className="hero-meta-sep" aria-hidden="true">·</span>
            <span>
              Founder of{" "}
              <Link href="/studio" className="hero-studio-link">{studio.name}</Link>
              {" · "}currently building{" "}
              <Link href="/work/proofcheck" className="hero-studio-link">ProofCheck</Link>
            </span>
          </p>
        </div>

        {/* ── Live assistant preview ── */}
        <aside className="fade-in-3 hero-visual" aria-label="Preview of the AI assistant on this website">
          <div className="hv-card">
            <div className="hv-head">
              <span className="assistant-badge" aria-hidden="true">AI</span>
              <div>
                <p className="hv-title">Site assistant</p>
                <p className="hv-sub"><span className="hv-live" aria-hidden="true" /> Live on this website</p>
              </div>
            </div>

            <div className="hv-body">
              <p className="hv-msg hv-user">We run a label plant on spreadsheets. Can Jaspreet help?</p>
              <div className="hv-msg hv-bot">
                <p>
                  Yes. He built a multi-tenant ERP for a label manufacturer that replaced spreadsheet scheduling
                  with automated, real-time production planning.
                </p>
                <span className="hv-link">Label Manufacturing ERP →</span>
              </div>
              <div className="hv-brief">
                <p className="hv-brief-label">Draft brief ready</p>
                <p className="hv-brief-text">“We need to replace spreadsheet-based scheduling across two sites…”</p>
              </div>
            </div>

            <div className="hv-foot">
              {guardrails.map((g) => (
                <span key={g} className="hv-chip">✓ {g}</span>
              ))}
            </div>
          </div>
          <div className="hv-glow" aria-hidden="true" />
        </aside>
      </div>
    </section>
  );
}
