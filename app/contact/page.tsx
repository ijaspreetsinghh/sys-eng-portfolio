import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { SOCIAL_LINKS, studio } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Contact — Work With Jaspreet Singh",
  description:
    "Get in touch with Jaspreet Singh — AI Engineer and full-stack developer. Available for remote AI Engineer roles, technology partnerships, and custom software projects.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: "website",
    title: "Contact — Jaspreet Singh",
    description: "Get in touch — AI Engineer roles, AI projects, technology partnerships and custom software.",
    url: "/contact",
    images: [{ url: `${SITE_URL}/jaspreetsingh.png`, width: 800, height: 800, alt: "Contact Jaspreet Singh" }],
  },
};

export default function ContactPage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbSchema(SITE_URL, [
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ])
          ),
        }}
      />
      <Nav />

      {/* Page header */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "48px var(--px) 40px",
        }}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <ol style={{
              display: "flex", alignItems: "center", gap: 6,
              listStyle: "none", padding: 0, margin: 0,
              fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem",
            }}>
              <li><Link href="/" className="crumb-home">Home</Link></li>
              <li style={{ color: "var(--muted)" }}>/</li>
              <li><span style={{ color: "var(--fg-dim)" }}>contact</span></li>
            </ol>
          </nav>
          <Reveal>
            <div>
              <h1 style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.03em",
                marginBottom: 12,
              }}>
                Let&apos;s talk
              </h1>
              <p style={{ fontSize: "0.92rem", color: "var(--fg-dim)", maxWidth: 520, lineHeight: 1.75 }}>
                Whether you&apos;re looking for a senior developer to join your team, or a technology partner
                to build your software — I&apos;d like to hear from you.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Quick links above form */}
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "40px var(--px) 0" }}>
        <Reveal direction="up">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 12,
            marginBottom: 0,
          }}>
            {[
              {
                icon: "📧",
                label: "Email",
                value: SOCIAL_LINKS.email,
                href: `mailto:${SOCIAL_LINKS.email}`,
                desc: "Direct email — I respond within 24 hours",
              },
              {
                icon: "in",
                label: "LinkedIn",
                value: "linkedin.com/in/jaspreetsinghdev",
                href: SOCIAL_LINKS.linkedin,
                desc: "Connect professionally",
              },
              {
                icon: "gh",
                label: "GitHub",
                value: "github.com/ijaspreetsinghh",
                href: SOCIAL_LINKS.github,
                desc: "See my code and open source work",
              },
              {
                icon: "🏢",
                label: studio.name,
                value: "qooperlabs.com",
                href: studio.url,
                desc: "For studio / company enquiries",
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card"
                style={{
                  display: "block",
                  padding: "20px",
                  textDecoration: "none",
                }}
              >
                <span style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.7rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.15)",
                  width: 28, height: 28, borderRadius: 6,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 12,
                }}>
                  {c.icon}
                </span>
                <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{c.label}</p>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--green)", marginBottom: 6 }}>{c.value}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--fg-dim)", lineHeight: 1.5 }}>{c.desc}</p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Contact form */}
      <ContactSection />

      <hr className="term" />
      <Footer />
    </main>
  );
}
