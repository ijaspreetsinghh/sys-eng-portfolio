import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RichText from "@/components/RichText";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";
import { articles, getArticle } from "@/lib/insights";
import { safeJsonLd, breadcrumbSchema, articleSchema } from "@/lib/jsonld";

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
    alternates: { canonical: `${SITE_URL}/insights/${a.slug}` },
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
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema(SITE_URL, a)) }} />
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
          By Jaspreet Singh, AI Engineer · {fmt(a.date)} · {a.readMins} min read
        </p>
        <p className="article-lead">{a.lead}</p>

        {a.body.map((b, i) =>
          b.type === "ul" ? <ul key={i}>{b.items.map((it) => <li key={it}><span><RichText text={it} /></span></li>)}</ul>
          : b.type === "h2" ? <h2 key={i}>{b.text}</h2>
          : <p key={i}><RichText text={b.text} /></p>
        )}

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
