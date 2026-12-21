// Client-safe starter messages for the WhatsApp and email dialogs. No contact details live here.
// Each one targets a service, so the first message already tells Jaspreet what the lead needs.

export type Template = {
  id: string;
  label: string;
  hint: string;
  /** Email subject. */
  subject: string;
  /** Email body (longer, with prompts the sender fills in). */
  email: string;
  /** WhatsApp message (short, ready to send). */
  whatsapp: string;
};

export const TEMPLATES: readonly Template[] = [
  {
    id: "build",
    label: "Build a product",
    hint: "Web app, mobile app or SaaS",
    subject: "New project: web / mobile / SaaS build",
    email:
      "Hi Jaspreet,\n\nI came across your portfolio and I'd like to build a web, mobile or SaaS product for my business.\n\n" +
      "What it should do: \nWho will use it: \nRough timeline: \n\n" +
      "Could we talk about scope, timeline and budget?\n\nThanks,",
    whatsapp:
      "Hi Jaspreet, I came across your portfolio. I'd like to build a web, mobile or SaaS product for my business. Could we talk about scope, timeline and budget?",
  },
  {
    id: "automate",
    label: "Automate / add AI",
    hint: "Replace manual work, AI features",
    subject: "Automation / AI for my business",
    email:
      "Hi Jaspreet,\n\nI want to automate a manual process in my business (spreadsheets, approvals, reporting) and add AI where it helps.\n\n" +
      "The process today: \nWhat I'd like to improve: \n\n" +
      "Can you advise on where to start?\n\nThanks,",
    whatsapp:
      "Hi Jaspreet, I want to automate a manual process in my business (spreadsheets, approvals, reporting) and add AI where it helps. Can you advise on where to start?",
  },
  {
    id: "rescue",
    label: "Fix or finish my app",
    hint: "Half-built product or AI prototype",
    subject: "Help finishing an existing app",
    email:
      "Hi Jaspreet,\n\nI have a half-built app or AI prototype that needs to be stabilised and finished for real users.\n\n" +
      "What exists today: \nWhat's going wrong: \n\n" +
      "Could you take a look and tell me what it would take?\n\nThanks,",
    whatsapp:
      "Hi Jaspreet, I have a half-built app or AI prototype that needs to be stabilised and finished for real users. Could you take a look and tell me what it would take?",
  },
];
