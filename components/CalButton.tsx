"use client";
import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalButton() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "discovery" });
      cal("ui", {
        cssVarsPerTheme: {
          light: { "cal-brand": "#fefeff" },
          dark:  {
            "cal-brand": "#00ff88",
            "cal-brand-text": "#000000",
            "cal-brand-emphasis": "#00cc6a",
          },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <button
      data-cal-namespace="discovery"
      data-cal-link="jsx8ra1/discovery"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.7rem",
        color: "var(--green)",
        background: "rgba(0,255,136,0.07)",
        border: "1px solid rgba(0,255,136,0.25)",
        padding: "6px 12px",
        borderRadius: 6,
        cursor: "pointer",
        letterSpacing: "0.02em",
        marginBottom: 16,
        transition: "background 0.15s",
      }}
    >
      <span>📅</span> schedule a call →
    </button>
  );
}
