import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

interface Crumb { label: string; href: string }

interface PageShellProps {
  crumbs: Crumb[];
  badge?: string;
  heading: string;
  subheading?: string;
  children: React.ReactNode;
  jsonLdSlots?: React.ReactNode;
  /** hide the default end-of-page CTA */
  noCta?: boolean;
}

export default function PageShell({
  crumbs,
  badge,
  heading,
  subheading,
  children,
  jsonLdSlots,
  noCta,
}: PageShellProps) {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {jsonLdSlots}
      <Nav />

      {/* Page header */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "40px var(--px) 32px",
        }} className="page-shell-header">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <ol style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.72rem",
              flexWrap: "wrap",
            }}>
              <li>
                <Link href="/" className="crumb-home">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "var(--muted)" }}>/</span>
                  {i === crumbs.length - 1 ? (
                    <span style={{ color: "var(--fg-dim)" }}>{c.label}</span>
                  ) : (
                    <a href={c.href} style={{ color: "var(--fg-dim)", textDecoration: "none" }}>
                      {c.label}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <Reveal direction="up">
            <div>
              {badge && (
                <span style={{
                  display: "inline-block",
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.65rem",
                  color: "var(--green)",
                  background: "rgb(var(--accent-rgb) / 0.08)",
                  border: "1px solid rgb(var(--accent-rgb) / 0.2)",
                  padding: "3px 10px",
                  borderRadius: 4,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}>
                  {badge}
                </span>
              )}
              <h1 style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                marginBottom: subheading ? 14 : 0,
              }}>
                {heading}
              </h1>
              {subheading && (
                <p style={{
                  fontSize: "0.95rem",
                  color: "var(--fg-dim)",
                  lineHeight: 1.75,
                  maxWidth: 580,
                }}>
                  {subheading}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Page body */}
      {children}

      {/* End CTA */}
      {!noCta && (
        <>
          <hr className="term" />
          <CTASection />
        </>
      )}

      <hr className="term" />
      <Footer />
    </main>
  );
}
