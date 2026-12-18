"use client";
import { track as vercelTrack } from "@vercel/analytics";

/** Conversion events. Keep names stable: they become the event names in the analytics dashboard. */
export type LeadEvent =
  | "contact_panel_open"
  | "whatsapp_reveal"
  | "whatsapp_open"
  | "email_click"
  | "email_copy"
  | "call_booking_click"
  | "contact_form_sent"
  | "cv_download"
  | "assistant_open"
  | "assistant_brief_sent"
  | "linkedin_click";

/**
 * Records a conversion event. Safe to call anywhere on the client: it never throws,
 * and it is a no-op when analytics is unavailable (local dev, ad blockers, Hobby plan without custom events).
 */
export function trackLead(event: LeadEvent, props?: Record<string, string>) {
  try {
    vercelTrack(event, props);
  } catch {
    /* analytics must never break the UI */
  }
}
