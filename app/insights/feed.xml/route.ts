import { articles } from "@/lib/insights";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

const xml = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!));

export function GET() {
  const items = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => `    <item>
      <title>${xml(a.title)}</title>
      <link>${SITE_URL}/insights/${a.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/insights/${a.slug}</guid>
      <description>${xml(a.description)}</description>
      <pubDate>${new Date(a.date).toUTCString()}</pubDate>
${a.tags.map((t) => `      <category>${xml(t)}</category>`).join("\n")}
    </item>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Insights — Jaspreet Singh, AI Engineer</title>
    <link>${SITE_URL}/insights</link>
    <description>Practical AI engineering: taking AI from demo to production.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/insights/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
