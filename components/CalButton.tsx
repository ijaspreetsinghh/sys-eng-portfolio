"use client";
import { useRef } from "react";
import { getEffectiveTheme } from "@/lib/theme";
import { trackLead } from "@/lib/analytics";

/**
 * Opens the Cal.com booking modal. The button is plain server-rendered HTML, so it paints immediately
 * and is never swapped out. The Cal embed code (a separate bundle plus Cal's own script) is only
 * fetched when someone hovers, focuses, touches or clicks the button, so it costs nothing at page load.
 */
export default function CalButton({
  className = "btn-secondary",
  label = "Book a free discovery call →",
  style = { marginBottom: 16 },
}: {
  className?: string;
  label?: string;
  style?: React.CSSProperties;
}) {
  const loading = useRef<Promise<void> | null>(null);
  const ready = useRef(false);
  const replaying = useRef(false);

  function initCal(): Promise<void> {
    if (!loading.current) {
      loading.current = import("@calcom/embed-react")
        .then(async ({ getCalApi }) => {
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
          ready.current = true;
        })
        .catch(() => {
          loading.current = null; // allow a retry on the next interaction
        });
    }
    return loading.current;
  }

  function onClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (replaying.current) return; // the re-dispatched click: Cal's own handler takes it from here
    trackLead("call_booking_click", { page: window.location.pathname });
    if (ready.current) return; // embed already loaded: its handler opens the modal
    // Embed not loaded yet (fast click): load it, then replay the click so the modal opens.
    const el = e.currentTarget;
    initCal().then(() => {
      if (!ready.current) {
        window.open("https://cal.com/jsx8ra1/discovery", "_blank", "noopener,noreferrer"); // embed failed to load
        return;
      }
      replaying.current = true;
      el.click();
      replaying.current = false;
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
      onTouchStart={initCal}
      onClick={onClick}
      className={className}
      style={style}
    >
      {label}
    </button>
  );
}
