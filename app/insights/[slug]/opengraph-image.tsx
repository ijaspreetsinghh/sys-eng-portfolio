import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { articles, getArticle } from "@/lib/insights";

export const alt = "Article by Jaspreet Singh, AI Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return renderOg({
    eyebrow: `Insights · ${a?.readMins ?? 5} min read`,
    title: a?.title ?? "Insights",
    subtitle: a?.description,
  });
}
