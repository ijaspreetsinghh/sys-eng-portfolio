"use client";
import { SOCIAL_LINKS } from "@/lib/data";
import Reveal from "@/components/Reveal";

const YEAR = new Date().getFullYear();

const navLinks = [
  { label: "Home",      href: "/" },
  { label: "Projects",  href: "/projects" },
  { label: "Stack",     href: "/stack" },
  { label: "About",     href: "/about" },
];

const connectLinks = [
  { label: "GitHub",    href: SOCIAL_LINKS.github,               icon: "gh" },
  { label: "LinkedIn",  href: SOCIAL_LINKS.linkedin,              icon: "in" },
  { label: "Email",     href: `mailto:${SOCIAL_LINKS.email}`,     icon: "@" },
  { label: "Instagram", href: SOCIAL_LINKS.instagram,             icon: "ig" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", paddingBottom: "32px" }}>
      <div className="footer-grid" style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "48px var(--px) 32px",
      }}>
        {/* Brand */}
        <Reveal direction="up">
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
        </Reveal>

        {/* Navigation */}
        <Reveal direction="up" delay={80}>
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
        </Reveal>

        {/* Connect */}
        <Reveal direction="up" delay={160}>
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
        </Reveal>
      </div>

      {/* Bottom bar */}
      <Reveal direction="up" delay={240}>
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
            © {YEAR} Jaspreet Singh · Built with Next.js &amp; <span className="heart" aria-label="love">♥</span>
          </span>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.72rem",
            color: "var(--fg)",
            background: "rgba(0,255,136,0.07)",
            border: "1px solid rgba(0,255,136,0.25)",
            padding: "5px 12px",
            borderRadius: 20,
            letterSpacing: "0.02em",
          }}>
            <span className="pulse-dot" aria-hidden="true" />
            available for high impact projects
          </span>
        </div>
      </Reveal>
    </footer>
  );
}
