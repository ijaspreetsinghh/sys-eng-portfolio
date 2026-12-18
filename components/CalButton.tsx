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
          "cal-brand": "#4f46e5",
          "cal-brand-text": "#ffffff",
          "cal-brand-emphasis": "#4338ca",
        },
        dark: {
          "cal-brand": "#6366f1",
          "cal-brand-text": "#ffffff",
          "cal-brand-emphasis": "#8b5cf6",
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
      className="btn-secondary"
      style={{ marginBottom: 16 }}
    >
      Book a free discovery call →
    </button>
  );
}
