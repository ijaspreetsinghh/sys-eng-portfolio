import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { projects } from "@/lib/data";

export const alt = "Case study by Jaspreet Singh";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.id === slug);
  return renderOg({
    eyebrow: `Case study · ${p?.type ?? "Work"}`,
    title: p?.name ?? "Case study",
    subtitle: p?.businessValue ?? p?.desc,
  });
}
