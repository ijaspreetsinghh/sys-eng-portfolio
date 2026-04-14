"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SOCIAL_LINKS } from "@/lib/data";

const navLinks = [
  { href: "/", label: "~/" },
  { href: "/projects", label: "projects" },
  { href: "/stack", label: "stack" },
  { href: "/about", label: "about" },
  { href: SOCIAL_LINKS.github, label: "github", external: true },
  { href: SOCIAL_LINKS.linkedin, label: "linkedin", external: true },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "nav-scrolled" : ""} style={{
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "rgba(10,10,10,0.92)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      transition: "border-color 0.3s, box-shadow 0.3s",
    }}>
      {/* Top bar */}
      <div style={{
        maxWidth: "var(--max-w)",
        margin: "0 auto",
        padding: "0 var(--px)",
        height: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.85rem",
          color: "var(--fg)",
          textDecoration: "none",
          letterSpacing: "0.02em",
          flexShrink: 0,
        }}>
          <span style={{ color: "var(--green)" }}>~/</span>dev.jaspreetsingh
        </Link>

        {/* Desktop nav — hidden on mobile via CSS */}
        <nav className="nav-desktop" style={{ gap: 28, alignItems: "center" }} aria-label="Main navigation">
          {navLinks.map((l) =>
            l.external ? (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                {l.label}
              </a>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="nav-link"
                style={l.label === "~/" ? {
                  color: "var(--green)",
                  paddingRight: 16,
                  borderRight: "1px solid var(--border-bright)",
                  marginRight: -4,
                } : {}}
              >
                {l.label}
              </a>
            )
          )}
        </nav>

        {/* Hamburger — visible on mobile via CSS */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="nav-hamburger"
          style={{
            background: "none",
            border: "1px solid var(--border-bright)",
            color: open ? "var(--green)" : "var(--fg-dim)",
            cursor: "pointer",
            fontSize: "0.78rem",
            fontFamily: "var(--font-geist-mono), monospace",
            padding: "7px 12px",
            borderRadius: 4,
            letterSpacing: "0.04em",
            lineHeight: 1,
            transition: "color 0.15s, border-color 0.15s",
            borderColor: open ? "rgba(0,255,136,0.3)" : undefined,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown — rendered in DOM, height animated via max-height */}
      <div
        aria-hidden={!open}
        style={{
          maxHeight: open ? "400px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.25s ease",
          background: "rgba(10,10,10,0.98)",
        }}
      >
        <nav
          aria-label="Mobile navigation"
          style={{
            borderTop: "1px solid var(--border)",
            padding: "8px var(--px) 16px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.88rem",
                color: l.label === "~/" ? "var(--green)" : "var(--fg-dim)",
                textDecoration: "none",
                padding: "13px 0",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                letterSpacing: "0.04em",
              }}
            >
              {l.label}
              <span style={{ color: "var(--muted)", fontSize: "0.7rem" }}>→</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
