"use client";
import { useEffect, useRef, useState } from "react";
import { observeElement } from "@/lib/observer";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale" | "fade";
  className?: string;
}

export default function Reveal({ children, delay = 0, direction = "up", className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Default to visible — prevents black flash on back-navigation / SSR hydration
  const [state, setState] = useState<"visible" | "hidden" | "animating">("visible");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (alreadyVisible) {
      // Already in view — keep visible, no animation
      setState("visible");
      return;
    }

    // Below the fold — hide it and wait for scroll
    setState("hidden");

    return observeElement(el, (entry) => {
      if (entry.isIntersecting) setState("animating");
    });
  }, []);

  const cls = [
    state === "hidden" ? `reveal-hidden reveal-${direction}` : "",
    state === "animating" ? `reveal-visible reveal-${direction}` : "",
    state === "visible" ? "" : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={cls || undefined}
      style={state === "animating" ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
