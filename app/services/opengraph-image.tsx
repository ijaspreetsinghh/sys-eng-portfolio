import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Services by Jaspreet Singh — AI & ML integration and AI product stabilisation";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Services",
    title: "AI & ML integration, and half-built AI products taken to production.",
    subtitle: "Plus SaaS, ERP, web and mobile engineering — end to end.",
  });
}
