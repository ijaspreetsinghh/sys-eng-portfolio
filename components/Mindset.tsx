import Image from "next/image";
import Link from "next/link";
import { about } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Mindset() {
  const { mindset } = about;
  // Split heading so the accent word can be highlighted
  const [lead] = mindset.heading.split(mindset.accent);

  return (
    <section className="page-wrap" aria-labelledby="philosophy-heading">
      <div className="mindset-card">
        {/* Image panel */}
        <Reveal direction="left">
          <div className="mindset-image-wrap">
            <Image
              src="/potential.jpg"
              alt="Waves breaking over a pool edge at night — calm structure holding against force"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div className="mindset-badge">
              <span className="mindset-badge-value">27+</span>
              <span className="mindset-badge-label">projects shipped</span>
            </div>
          </div>
        </Reveal>

        {/* Content panel */}
        <Reveal direction="right" delay={100}>
          <div className="mindset-content">
            <p className="section-label" style={{ marginBottom: 12 }}>Philosophy</p>
            <h2 id="philosophy-heading" className="section-title" style={{ marginBottom: 12 }}>
              {lead}<span className="text-gradient">{mindset.accent}</span>
            </h2>
            {mindset.paragraphs.map((p) => (
              <p key={p} className="section-lead" style={{ marginBottom: 18 }}>{p}</p>
            ))}

            <ol className="principles">
              {mindset.principles.map((pr, i) => (
                <li key={pr.title}>
                  <span className="principle-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="principle-title">{pr.title}</p>
                    <p className="principle-desc">{pr.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href="/about" className="btn-secondary" style={{ marginTop: 22, alignSelf: "flex-start" }}>
              More about me →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
