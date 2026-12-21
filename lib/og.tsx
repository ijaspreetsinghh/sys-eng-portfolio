import { PROJECTS } from "@/lib/site-stats";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Same artwork as components/Logo.tsx (satori renders SVG reliably via a data-URI <img>).
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#14b8a6"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#0c1714"/><path d="M22 18 H38 V37 a10.5 10.5 0 0 1 -21 0" fill="none" stroke="url(#t)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="47.5" cy="18" r="5" fill="#fbbf24"/></svg>`;
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString("base64")}`;

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** Branded 1200x630 share image used across the site. */
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0a0f0e",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(45,212,191,0.28), transparent 45%), radial-gradient(circle at 100% 100%, rgba(251,191,36,0.16), transparent 40%)",
          color: "#e7eeeb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} width={64} height={64} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>Jaspreet Singh</span>
            <span style={{ fontSize: 22, color: "#2dd4bf" }}>AI Engineer · Full-Stack Developer</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 24, color: "#fbbf24", letterSpacing: 2, textTransform: "uppercase" }}>{clip(eyebrow, 60)}</span>
          <span style={{ fontSize: title.length > 60 ? 54 : 66, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
            {clip(title, 110)}
          </span>
          {subtitle && <span style={{ fontSize: 28, color: "#a3b1ac", lineHeight: 1.35 }}>{clip(subtitle, 150)}</span>}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#71807a" }}>
          <span>jaspreetsingh.dev</span>
          <span>{PROJECTS} projects · UK · USA · India · Canada</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
