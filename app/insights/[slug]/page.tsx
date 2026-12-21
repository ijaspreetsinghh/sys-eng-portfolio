import { YEARS_AND_PROJECTS } from "@/lib/site-stats";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RichText from "@/components/RichText";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";
import Image from "next/image";
import { articles, getArticle } from "@/lib/insights";
import { articleExtras } from "@/lib/insightsExtras";
import { safeJsonLd, breadcrumbSchema, articleSchema, faqSchema } from "@/lib/jsonld";

export const dynamic = "force-static";
export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  return {
    title: a.title,
    description: a.description,
    keywords: [...a.tags, "AI Engineer", "Jaspreet Singh"],
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      url: `/insights/${a.slug}`,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      authors: ["Jaspreet Singh"],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description },
    authors: [{ name: "Jaspreet Singh", url: `${SITE_URL}/about` }],
    alternates: {
      canonical: `${SITE_URL}/insights/${a.slug}`,
      types: { "application/rss+xml": `${SITE_URL}/insights/feed.xml` },
    },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const extras = articleExtras[a.slug];
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema(SITE_URL, a)) }} />
      {extras?.faqs.length ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema(extras.faqs)) }} />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(breadcrumbSchema(SITE_URL, [
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: a.title, path: `/insights/${a.slug}` },
          ])),
        }}
      />
      <Nav />

      <article className="article">
        <nav aria-label="Breadcrumb" style={{ marginBottom: 24, fontSize: "0.8rem" }}>
          <Link href="/" className="crumb-home">Home</Link>
          <span style={{ color: "var(--muted)", margin: "0 6px" }}>/</span>
          <Link href="/insights" className="crumb-home">Insights</Link>
        </nav>

        <h1>{a.title}</h1>
        <p className="article-meta">
          By <Link href="/about" className="inline-link">Jaspreet Singh</Link>, AI Engineer ·{" "}
          <time dateTime={a.date}>{fmt(a.date)}</time> · {a.readMins} min read
        </p>
        <p className="article-lead">{a.lead}</p>

        {extras?.takeaways.length ? (
          <aside className="takeaways" aria-label="Key takeaways">
            <p className="takeaways-label">Key takeaways</p>
            <ul>{extras.takeaways.map((t) => <li key={t}><span>{t}</span></li>)}</ul>
          </aside>
        ) : null}

        {a.body.map((b, i) =>
          b.type === "ul" ? <ul key={i}>{b.items.map((it) => <li key={it}><span><RichText text={it} /></span></li>)}</ul>
          : b.type === "h2" ? <h2 key={i}>{b.text}</h2>
          : <p key={i}><RichText text={b.text} /></p>
        )}

        {extras?.faqs.length ? (
          <section aria-labelledby="article-faq">
            <h2 id="article-faq">Frequently asked questions</h2>
            <div className="faq-list">
              {extras.faqs.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {extras?.related.length ? (
          <nav aria-label="Related" style={{ marginTop: 28 }}>
            <p className="takeaways-label">Related</p>
            <ul>{extras.related.map((r) => <li key={r.href}><Link href={r.href} className="inline-link">{r.label}</Link></li>)}</ul>
          </nav>
        ) : null}

        <div className="author-box">
          <Image src="/jaspreetsingh.webp" alt="Jaspreet Singh" width={56} height={56} className="hero-avatar" style={{ width: 56, height: 56 }} />
          <div>
            <p style={{ fontWeight: 600, color: "var(--fg)", marginBottom: 2 }}>Jaspreet Singh</p>
            <p style={{ fontSize: "0.86rem", color: "var(--fg-dim)", lineHeight: 1.6, marginBottom: 0 }}>
              AI Engineer with a full-stack background. {YEARS_AND_PROJECTS} for clients in the UK, USA, India and Canada.{" "}
              <Link href="/about" className="inline-link">More about me</Link>
            </p>
          </div>
        </div>

        <div className="article-cta">
          <p><strong>Want this done for your product?</strong> I help teams add AI that holds up in production, and stabilise AI products that are costing too much or breaking.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href={a.service.href} className="btn-primary">{a.service.label} →</Link>
            <AskAssistantButton className="btn-secondary">Ask my AI assistant</AskAssistantButton>
          </div>
        </div>

        {others.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Keep reading</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {others.map((o) => (
                <Link key={o.slug} href={`/insights/${o.slug}`} className="project-card">
                  <p className="work-title" style={{ marginBottom: 4 }}>{o.title}</p>
                  <p className="work-desc" style={{ marginBottom: 0 }}>{o.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <hr className="term" />
      <Footer />
    </main>
  );
}
