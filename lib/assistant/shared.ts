// Shared between the assistant panel, the contact form and other client components (client-safe, no secrets).

/** sessionStorage key used to hand a drafted project brief to the contact form. */
export const BRIEF_HANDOFF_KEY = "assistant-brief";
/** Event fired when a brief is handed off while already on the contact page. */
export const BRIEF_EVENT = "assistant-brief";
/** Event any component can dispatch on window to open the site assistant. */
export const OPEN_ASSISTANT_EVENT = "open-assistant";
/** Event any component can dispatch on window to open the "Let's talk" contact panel. */
export const OPEN_CONTACT_EVENT = "open-contact";
