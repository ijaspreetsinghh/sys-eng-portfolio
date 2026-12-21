import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { testimonials, clientLogos, SHOW_TODOS } from "@/lib/proof";

/**
 * Client quotes and an optional "Worked with" logo row.
 * Renders nothing until real entries exist. Entries flagged `todo` show only in `npm run dev`.
 */
export default function Testimonials() {
  const quotes = testimonials.filter((t) => SHOW_TODOS || !t.todo);
  if (!quotes.length && !clientLogos.length) return null;

  return (
    <>
      <section className="page-wrap" aria-labelledby="quotes-heading">
        {quotes.length > 0 && (
          <>
            <Reveal direction="up">
              <div style={{ marginBottom: 28 }}>
                <p className="section-label" style={{ marginBottom: 12 }}>What clients say</p>
                <h2 id="quotes-heading" className="section-title">In their words</h2>
              </div>
            </Reveal>
            <div className="quote-grid">
              {quotes.map((t, i) => (
                <Reveal key={t.quote} delay={i * 60}>
                  <figure className={`quote-card${t.todo ? " is-todo" : ""}`} style={{ margin: 0 }}>
                    <blockquote>{t.quote}</blockquote>
                    <figcaption className="quote-who">
                      <strong>{t.name}</strong> · {t.role}
                      {t.projectId && (
                        <> · <Link href={`/work/${t.projectId}`} style={{ color: "var(--accent)" }}>Case study</Link></>
                      )}
                      {t.linkedin && (
                        <> · <a href={t.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>LinkedIn</a></>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {clientLogos.length > 0 && (
          <Reveal direction="up">
            <div className="logo-row-wrap">
              <p className="section-label" style={{ marginBottom: 16 }}>Worked with</p>
              <ul className="logo-row">
                {clientLogos.map((l) => (
                  <li key={l.name}>
                    {l.url ? (
                      <a href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.name}>
                        <Image src={l.src} alt={l.name} width={120} height={40} />
                      </a>
                    ) : (
                      <Image src={l.src} alt={l.name} width={120} height={40} />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </section>
      <hr className="term" />
    </>
  );
}
