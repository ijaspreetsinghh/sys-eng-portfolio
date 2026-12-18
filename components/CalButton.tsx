"use client";
import { getCalApi } from "@calcom/embed-react";
import { useRef } from "react";
import { getEffectiveTheme } from "@/lib/theme";

export default function CalButton() {
  const initialized = useRef(false);

  async function initCal() {
    if (initialized.current) return;
    initialized.current = true;
    const cal = await getCalApi({ namespace: "discovery" });
    const isDark = getEffectiveTheme() === "dark";
    cal("ui", {
      theme: isDark ? "dark" : "light",
      cssVarsPerTheme: {
        light: {
          "cal-brand": "#1d4ed8",
          "cal-brand-text": "#ffffff",
          "cal-brand-emphasis": "#1e40af",
        },
        dark: {
          "cal-brand": "#00ff88",
          "cal-brand-text": "#000000",
          "cal-brand-emphasis": "#00cc6a",
        },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }

  return (
    <button
      data-cal-namespace="discovery"
      data-cal-link="jsx8ra1/discovery"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      onMouseEnter={initCal}
      onFocus={initCal}
      onClick={initCal}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.7rem",
        color: "var(--green)",
        background: "rgb(var(--accent-rgb) / 0.07)",
        border: "1px solid rgb(var(--accent-rgb) / 0.25)",
        padding: "10px 16px",
        minHeight: 44,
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
