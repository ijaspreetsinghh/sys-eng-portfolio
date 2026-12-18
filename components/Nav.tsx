"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SOCIAL_LINKS } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { href: "/", label: "home" },
  { href: "/work", label: "work" },
  { href: "/services", label: "services" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

const externalLinks = [
  { href: SOCIAL_LINKS.github, label: "github" },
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
    <header
      className={scrolled ? "nav-scrolled" : ""}
      style={{
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgb(var(--bg-rgb) / 0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
    >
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
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}>
          <span style={{ color: "var(--green)" }}>JS</span>
          <span style={{ color: "var(--border-bright)", margin: "0 2px" }}>·</span>
          <span style={{ color: "var(--fg-dim)", fontSize: "0.78rem" }}>jaspreetsingh.dev</span>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" style={{ gap: 24, alignItems: "center" }} aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
          {externalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle />
          <a
            href="/contact"
            className="btn-primary"
            style={{ fontSize: "0.76rem", padding: "7px 16px", minHeight: 36 }}
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="nav-hamburger" style={{ alignItems: "center", gap: 8 }}>
        <ThemeToggle />
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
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
            borderColor: open ? "rgb(var(--accent-rgb) / 0.3)" : undefined,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        aria-hidden={!open}
        style={{
          maxHeight: open ? "480px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.25s ease",
          background: "rgb(var(--bg-rgb) / 0.98)",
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
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.88rem",
                color: "var(--fg-dim)",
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
            </Link>
          ))}
          {externalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.88rem",
                color: "var(--fg-dim)",
                textDecoration: "none",
                padding: "13px 0",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                letterSpacing: "0.04em",
              }}
            >
              {l.label} ↗
              <span style={{ color: "var(--muted)", fontSize: "0.7rem" }}>→</span>
            </a>
          ))}
          <a
            href="/contact"
            className="btn-primary"
            style={{ marginTop: 16, textAlign: "center", justifyContent: "center" }}
            onClick={() => setOpen(false)}
          >
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
}
