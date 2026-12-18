import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section id="cta" className="page-wrap">
      <Reveal direction="up">
        {/* No extra padding — page-wrap already provides vertical spacing */}
        <div style={{
          textAlign: "center",
          maxWidth: 580,
          margin: "0 auto",
        }}>
          <p className="section-label" style={{ marginBottom: 12, justifyContent: "center" }}>
            Let&apos;s work together
          </p>
          <h2 style={{
            fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            marginBottom: 12,
          }}>
            Have a software idea or a problem worth solving?
          </h2>
          <p style={{
            fontSize: "0.92rem",
            color: "var(--fg-dim)",
            lineHeight: 1.7,
            marginBottom: 28,
          }}>
            Let&apos;s talk about what you&apos;re trying to build.
          </p>
          <div style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap",
          }}>
            <Link href="/contact" className="btn-primary">
              Start a Conversation
            </Link>
            <Link href="/work" className="btn-secondary">
              View My Work
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
