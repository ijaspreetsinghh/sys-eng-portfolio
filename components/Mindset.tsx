import Image from "next/image";
import { about } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Mindset() {
  const { mindset } = about;

  // Split heading so we can accent the last word
  const headingParts = mindset.heading.replace(mindset.accent, "|||").split("|||");

  return (
    <section className="page-wrap">
      <div className="mindset-card">
        {/* Image panel */}
        <Reveal direction="left">
        <div className="mindset-image-wrap">
          <Image
            src="/potential.jpg"
            alt="Jaspreet Singh — potential"
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
            loading="eager"
          />
          {/* Overlay badge */}
          <div className="mindset-badge">
            <span style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "1.6rem",
              fontWeight: 700,
              color: "var(--fg)",
              lineHeight: 1,
            }}>6+</span>
            <span style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.6rem",
              color: "var(--fg-dim)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginTop: 2,
            }}>
              years experience
            </span>
          </div>
        </div>
        </Reveal>

        {/* Content panel */}
        <Reveal direction="right" delay={100}>
        <div className="mindset-content">
          <p className="section-label" style={{ marginBottom: 16 }}>Philosophy</p>

          <h2 style={{
            fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 24,
          }}>
            {headingParts[0]}
            <span style={{ color: "var(--green)" }}>{mindset.accent}</span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mindset.paragraphs.map((p, i) => (
              <p key={i} style={{
                fontSize: "0.88rem",
                color: "var(--fg-dim)",
                lineHeight: 1.75,
              }}>
                {p}
              </p>
            ))}
          </div>

          <a
            href="/about"
            className="btn-secondary"
            style={{ marginTop: 28, alignSelf: "flex-start" }}
          >
            More about me →
          </a>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
