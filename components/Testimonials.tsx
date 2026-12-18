import Link from "next/link";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/proof";

/** Client quotes. Renders nothing until real entries are added in lib/proof.ts. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <>
      <section className="page-wrap" aria-labelledby="quotes-heading">
        <Reveal direction="up">
          <div style={{ marginBottom: 28 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>What clients say</p>
            <h2 id="quotes-heading" className="section-title">Trusted by teams who ship</h2>
          </div>
        </Reveal>
        <div className="quote-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.quote} delay={i * 60}>
              <figure className="quote-card" style={{ margin: 0 }}>
                <blockquote>{t.quote}</blockquote>
                <figcaption className="quote-who">
                  <strong>{t.name}</strong> · {t.role}
                  {t.projectId && (
                    <> · <Link href={`/work/${t.projectId}`} style={{ color: "var(--accent)" }}>Case study</Link></>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <hr className="term" />
    </>
  );
}
