import { SOCIAL_LINKS } from "@/lib/data";

/** Invites past clients to leave a LinkedIn recommendation. Reuses existing card and button styles. */
export default function RecommendCard() {
  return (
    <div style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 8,
      padding: "24px",
    }}>
      <p className="section-label" style={{ marginBottom: 10 }}>Worked with me?</p>
      <p style={{ fontSize: "0.87rem", color: "var(--fg-dim)", lineHeight: 1.7, marginBottom: 16, maxWidth: 480 }}>
        I work directly with clients, so a short recommendation on LinkedIn helps the next client decide.
        It takes two minutes and I read every one.
      </p>
      <a
        href={SOCIAL_LINKS.linkedinRecommend}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
        style={{ fontSize: "0.78rem" }}
      >
        Recommend me on LinkedIn ↗
      </a>
    </div>
  );
}
