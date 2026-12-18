import Reveal from "@/components/Reveal";
import { serviceFaqs, serviceOffers } from "@/lib/serviceExtras";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";

/** Entry offer card for a service, if one is defined. */
export function ServiceOffer({ serviceId }: { serviceId: string }) {
  const offer = serviceOffers[serviceId];
  if (!offer) return null;
  return (
    <Reveal direction="up">
      <div className="offer-card section-gap" style={{ marginBottom: 36 }}>
        <p className="section-label" style={{ marginBottom: 12 }}>Start here</p>
        <h2 className="offer-title">{offer.name}</h2>
        <p className="offer-duration">{offer.duration}</p>
        <p className="offer-summary">{offer.summary}</p>
        <ul className="offer-list">
          {offer.includes.map((i) => <li key={i} className="list-item">{i}</li>)}
        </ul>
        <p className="offer-after">{offer.after}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
          <a href="/contact" className="btn-primary">Request a health check</a>
          <AskAssistantButton className="btn-secondary">Ask the AI assistant</AskAssistantButton>
        </div>
      </div>
    </Reveal>
  );
}

/** Accessible FAQ list (native <details>), if FAQs are defined. Pair with faqSchema() on the page. */
export function ServiceFaqs({ serviceId }: { serviceId: string }) {
  const faqs = serviceFaqs[serviceId];
  if (!faqs?.length) return null;
  return (
    <Reveal direction="up">
      <section className="section-gap" style={{ marginBottom: 36 }} aria-labelledby={`faq-${serviceId}`}>
        <p className="section-label" style={{ marginBottom: 14 }}>FAQ</p>
        <h2 id={`faq-${serviceId}`} className="faq-heading">Questions people ask</h2>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
