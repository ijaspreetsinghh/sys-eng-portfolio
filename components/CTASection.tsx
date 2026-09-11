import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section id="cta" className="page-wrap">
      <Reveal direction="up">
        <div style={{
          textAlign: "center",
          padding: "56px var(--px)",
          maxWidth: 640,
          margin: "0 auto",
        }}>
          <p className="section-label" style={{ marginBottom: 16, justifyContent: "center" }}>
            Let&apos;s work together
          </p>
          <h2 style={{
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            marginBottom: 16,
          }}>
            Have a software idea or a problem worth solving?
          </h2>
          <p style={{
            fontSize: "0.95rem",
            color: "var(--fg-dim)",
            lineHeight: 1.75,
            marginBottom: 36,
          }}>
            Let&apos;s talk about what you&apos;re trying to build.
          </p>
          <div style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}>
            <a href="/contact" className="btn-primary">
              Start a Conversation
            </a>
            <a href="/work" className="btn-secondary">
              View My Work
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
