"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Cal.com's embed is loaded only in the browser, once it is idle, so it never blocks first paint or hurts LCP.
// Until then (and for crawlers or visitors without JS) the same button is a plain link to the booking page.
const BOOKING_URL = "https://cal.com/jsx8ra1/discovery";

type Props = { className?: string; label?: string; style?: React.CSSProperties };

const CalButton = dynamic<Props>(() => import("@/components/CalButton"), { ssr: false });

export default function CalButtonLazy({ className = "btn-secondary", label = "Book a free 30-min call", style = {} }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setReady(true));
    else setTimeout(() => setReady(true), 1200);
  }, []);

  if (!ready) {
    return (
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {label}
      </a>
    );
  }
  return <CalButton className={className} label={label} style={style} />;
}
