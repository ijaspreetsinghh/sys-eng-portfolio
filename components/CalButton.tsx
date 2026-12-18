"use client";
import { getCalApi } from "@calcom/embed-react";
import { useRef } from "react";
import { getEffectiveTheme } from "@/lib/theme";
import { trackLead } from "@/lib/analytics";

export default function CalButton({
  className = "btn-secondary",
  label = "Book a free discovery call →",
  style = { marginBottom: 16 },
}: {
  className?: string;
  label?: string;
  style?: React.CSSProperties;
}) {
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
          "cal-brand": "#0f766e",
          "cal-brand-text": "#ffffff",
          "cal-brand-emphasis": "#115e59",
        },
        dark: {
          "cal-brand": "#2dd4bf",
          "cal-brand-text": "#04201c",
          "cal-brand-emphasis": "#14b8a6",
        },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }

  return (
    <button
      type="button"
      data-cal-namespace="discovery"
      data-cal-link="jsx8ra1/discovery"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      onMouseEnter={initCal}
      onFocus={initCal}
      onClick={() => { initCal(); trackLead("call_booking_click", { page: window.location.pathname }); }}
      className={className}
      style={style}
    >
      {label}
    </button>
  );
}
