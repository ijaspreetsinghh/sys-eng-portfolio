"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackLead } from "@/lib/analytics";

/**
 * One delegated click listener for link-based conversions, so individual links
 * (CV downloads, mailto, LinkedIn) don't each need tracking code.
 */
export default function LeadTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = { page: pathname };
      if (href.endsWith(".pdf")) trackLead("cv_download", where);
      else if (href.startsWith("mailto:")) trackLead("email_click", where);
      else if (href.includes("linkedin.com")) trackLead("linkedin_click", where);
      else if (href.startsWith("https://wa.me/")) trackLead("whatsapp_open", where);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);

  return null;
}
