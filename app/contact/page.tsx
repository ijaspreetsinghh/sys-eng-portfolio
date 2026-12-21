import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import ContactOptions from "@/components/contact/ContactOptions";
import Reveal from "@/components/Reveal";
import RecommendCard from "@/components/RecommendCard";
import { safeJsonLd, breadcrumbSchema } from "@/lib/jsonld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  title: "Contact — Work With Jaspreet Singh",
  description:
    "Get in touch with Jaspreet Singh — AI Engineer and full-stack developer. Available for freelance AI and software projects, technology partnerships, and long-term client work.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    images: ["/opengraph-image"],
    type: "website",
    title: "Contact — Jaspreet Singh",
    description: "Get in touch — freelance AI projects, technology partnerships and custom software.",
    url: "/contact",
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
                Hiring an AI Engineer, or need AI built into your product? Book a call, message me on WhatsApp,
                or send the form below. I usually reply within 24 hours.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Every way to get in touch */}
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "40px var(--px) 0" }}>
        <ContactOptions />
      </div>

      {/* Contact form */}
      <ContactSection />
      <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 var(--px) 48px" }}>
        <RecommendCard />
      </div>

      <hr className="term" />
      <Footer />
    </main>
  );
}
