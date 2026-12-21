// Server-only: private contact details. Imported only by /api/reveal, so they are never in the client bundle.
// Override on Vercel with WHATSAPP_NUMBER / CONTACT_EMAIL if you ever change them.
import { SOCIAL_LINKS } from "@/lib/data";

/** WhatsApp number in international format, digits only (no "+"). */
export const WHATSAPP_NUMBER = (process.env.WHATSAPP_NUMBER ?? "919876888062").replace(/\D/g, "");
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? SOCIAL_LINKS.email;
