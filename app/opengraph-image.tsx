import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Jaspreet Singh — AI Engineer & Full-Stack Developer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "AI Engineer · Production AI",
    title: "AI engineered for production, not just the demo.",
    subtitle: "LLM assistants, AI workflows and AI product stabilisation for web, mobile and SaaS.",
  });
}
