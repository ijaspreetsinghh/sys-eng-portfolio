"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { SOCIAL_LINKS, studio } from "@/lib/data";
import Reveal from "@/components/Reveal";
import Logo from "@/components/Logo";
import WhatsAppReveal from "@/components/contact/WhatsAppReveal";
import ContactTrigger from "@/components/contact/ContactTrigger";

const CalButton = dynamic(() => import("@/components/CalButton"), { ssr: false });

const YEAR = new Date().getFullYear();

const navLinks = [
  { label: "Home",      href: "/" },
  { label: "Work",      href: "/work" },
  { label: "Services",  href: "/services" },
  { label: "Stack",     href: "/stack" },
  { label: "Insights",  href: "/insights" },
  { label: "About",     href: "/about" },
  { label: "Hire me",   href: "/hire" },
  { label: "Studio",    href: "/studio" },
  { label: "Contact",   href: "/contact" },
];

const connectLinks: { label: string; href?: string; icon: string; channel?: "email" }[] = [
  { label: "GitHub",    href: SOCIAL_LINKS.github,   icon: "gh" },
  { label: "LinkedIn",  href: SOCIAL_LINKS.linkedin, icon: "in" },
  { label: "Recommend me", href: SOCIAL_LINKS.linkedinRecommend, icon: "★" },
  { label: "Email",     icon: "@", channel: "email" }, // opens the email dialog (Turnstile-protected)
  { label: "Instagram", href: SOCIAL_LINKS.instagram, icon: "ig" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", paddingBottom: "32px", position: "relative", overflow: "hidden" }}>

      <div className="aurora aurora-footer" aria-hidden="true" />

      {/* Main grid */}
      <div className="footer-grid" style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "40px var(--px) 24px",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Brand */}
        <Reveal direction="up">
          <div className="footer-brand">
            <Link href="/" className="brand" style={{ marginBottom: 14 }}>
              <Logo />
            </Link>
            <p style={{ fontSize: "0.86rem", color: "var(--fg-dim)", maxWidth: 280, lineHeight: 1.7, marginBottom: 16 }}>
              AI Engineer building reliable, cost-optimised AI products and the full-stack systems around them.
            </p>
            <p className="status-pill" style={{ marginBottom: 20 }}>
              <span className="pulse-dot" aria-hidden="true" />
              Open to AI Engineer roles &amp; projects
            </p>
            {/* Schedule CTA */}
            <CalButton />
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
                <Link key={l.label} href={l.href} className="nav-link" style={{ fontSize: "0.82rem" }}>
                  {l.label}
                </Link>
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
              {connectLinks.map((l) => {
                const badge = (
                  <>
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.6rem",
                      color: "var(--green)",
                      background: "rgb(var(--accent-rgb) / 0.08)",
                      border: "1px solid rgb(var(--accent-rgb) / 0.15)",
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
                  </>
                );
                return l.channel ? (
                  <ContactTrigger
                    key={l.label}
                    channel={l.channel}
                    className="nav-link link-btn"
                    style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
                  >
                    {badge}
                  </ContactTrigger>
                ) : (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href!.startsWith("http") ? "_blank" : undefined}
                  rel={l.href!.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="nav-link"
                  style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
                >
                  {badge}
                </a>
                );
              })}
              <WhatsAppReveal variant="inline" />
              <a
                href="/jaspreetcv.pdf"
                download
                className="nav-link"
                style={{ fontSize: "0.82rem", display: "flex", alignItems: "center", gap: 6 }}
              >
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.6rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  ↓
                </span>
                Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom bar — full width border, content constrained */}
      <div style={{
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "12px var(--px)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}>
          <span style={{ fontSize: "0.74rem", color: "var(--muted)" }}>
            © {YEAR} Jaspreet Singh ·{" "}
            <a href={studio.url} target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--muted)", textDecoration: "none" }}>
              {studio.name}
            </a>
          </span>
          <span style={{ fontSize: "0.74rem", color: "var(--muted)" }}>
            AI Engineer · clients in the UK, USA, India &amp; Canada
          </span>
        </div>
      </div>

    </footer>
  );
}
