const navLinks = [
  { label: "Home",           href: "/" },
  { label: "Projects",       href: "/projects" },
  { label: "Infrastructure", href: "/stack" },
  { label: "Skills",         href: "/stack#skills" },
];

const connectLinks = [
  { label: "GitHub",   href: "https://github.com",   icon: "⌥" },
  { label: "LinkedIn", href: "https://linkedin.com",  icon: "in" },
  { label: "Email",    href: "mailto:hello@example.com", icon: "@" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)" }}>
      <div className="footer-grid" style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "48px var(--px) 32px",
      }}>
        {/* Brand */}
        <div className="footer-brand">
          <p style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.85rem",
            color: "var(--fg)",
            marginBottom: 8,
          }}>
            <span style={{ color: "var(--green)" }}>~/</span>dev.jaspreetsingh
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--fg-dim)", maxWidth: 240, lineHeight: 1.6 }}>
            Building production-grade systems with a focus on reliability, performance, and clean architecture.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.65rem",
            letterSpacing: "0.12em",
            color: "var(--muted)",
            textTransform: "uppercase",
            marginBottom: 12,
          }}>
            Navigation
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="nav-link" style={{ fontSize: "0.82rem" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Connect */}
        <div>
          <p style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.65rem",
            letterSpacing: "0.12em",
            color: "var(--muted)",
            textTransform: "uppercase",
            marginBottom: 12,
          }}>
            Connect
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {connectLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="nav-link"
                style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
              >
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.6rem",
                  color: "var(--green)",
                  background: "rgba(0,255,136,0.08)",
                  border: "1px solid rgba(0,255,136,0.15)",
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  {l.icon}
                </span>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "16px var(--px)",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
      }}>
        <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
          © {new Date().getFullYear()} · Built with Next.js
        </span>
        <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
          <span style={{ color: "var(--green)" }}>●</span> available for work
        </span>
      </div>
    </footer>
  );
}
