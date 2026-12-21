import type { ENQUIRY_TYPES } from "@/lib/contactFields";

/**
 * Email templates for the contact form.
 *  - ownerEmail():   notification sent to Jaspreet, tailored to the enquiry type.
 *  - visitorEmail(): auto-reply sent to the visitor. Fixed copy only; the sole visitor-supplied
 *                    value is their first name (escaped), so the form can't relay arbitrary content.
 * HTML is table-based with inline styles so it renders in Gmail, Outlook and Apple Mail.
 */

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];

const SITE = "https://jaspreetsingh.dev";
const LOGO = `${SITE}/brand/logo-1024.png`;
const CAL_URL = "https://cal.com/jsx8ra1/discovery";
const LINKEDIN = "https://www.linkedin.com/in/jaspreetsinghdev/";
const CV = `${SITE}/jaspreetcv.pdf`;

const C = {
  ink: "#0b1311",
  text: "#24312d",
  dim: "#5b6a64",
  line: "#e3e8e4",
  bg: "#f3f5f2",
  card: "#ffffff",
  teal: "#0f766e",
  tealSoft: "#e6f4f1",
  amber: "#b45309",
  amberSoft: "#fdf1dc",
  slate: "#475569",
  slateSoft: "#eceff3",
};
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const TYPE_META: Record<EnquiryType, { label: string; badge: string; fg: string; bg: string }> = {
  project: { label: "Project", badge: "New project enquiry", fg: C.teal, bg: C.tealSoft },
  role: { label: "Job / role", badge: "Role opportunity", fg: C.amber, bg: C.amberSoft },
  other: { label: "Other", badge: "New message", fg: C.slate, bg: C.slateSoft },
};

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function button(href: string, label: string, primary = true): string {
  const bg = primary ? C.teal : C.card;
  const fg = primary ? "#ffffff" : C.teal;
  const border = primary ? C.teal : "#b9d8d3";
  return (
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-block;margin:0 8px 8px 0"><tr>` +
    `<td bgcolor="${bg}" style="border-radius:8px;border:1px solid ${border}">` +
    `<a href="${esc(href)}" style="display:inline-block;padding:11px 20px;font:600 14px ${FONT};color:${fg};text-decoration:none">${esc(label)}</a>` +
    `</td></tr></table>`
  );
}

function shell(opts: { preheader: string; badge: string; badgeFg: string; badgeBg: string; title: string; body: string; footer: string }): string {
  return (
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
    `<meta name="color-scheme" content="light"><title>${esc(opts.title)}</title></head>` +
    `<body style="margin:0;padding:0;background:${C.bg}">` +
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(opts.preheader)}</div>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.bg}"><tr><td align="center" style="padding:28px 12px">` +
    `<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">` +
    // brand row
    `<tr><td style="padding:0 4px 16px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>` +
    `<td style="padding-right:10px"><img src="${LOGO}" width="36" height="36" alt="J" style="display:block;border:0;border-radius:9px"></td>` +
    `<td style="font:600 15px ${FONT};color:${C.ink};letter-spacing:-0.01em">Jaspreet Singh<br><span style="font:400 12px ${FONT};color:${C.dim}">AI Engineer</span></td>` +
    `</tr></table></td></tr>` +
    // card
    `<tr><td style="background:${C.card};border:1px solid ${C.line};border-radius:14px;padding:32px 32px 24px">` +
    `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:${opts.badgeBg};color:${opts.badgeFg};font:600 11px ${FONT};letter-spacing:.06em;text-transform:uppercase">${esc(opts.badge)}</span>` +
    `<h1 style="margin:14px 0 18px;font:700 24px/1.25 ${FONT};color:${C.ink};letter-spacing:-0.02em">${esc(opts.title)}</h1>` +
    opts.body +
    `</td></tr>` +
    // footer
    `<tr><td style="padding:18px 8px 0;font:400 12px/1.6 ${FONT};color:${C.dim}">${opts.footer}</td></tr>` +
    `</table></td></tr></table></body></html>`
  );
}

const p = (html: string) => `<p style="margin:0 0 16px;font:400 15px/1.65 ${FONT};color:${C.text}">${html}</p>`;

/* ───────────── Owner notification ───────────── */

export type OwnerInput = {
  type: EnquiryType;
  name: string;
  email: string;
  company: string;
  building: string;
  budget: string;
  timeline: string;
  message: string;
};

export function ownerEmail(i: OwnerInput) {
  const meta = TYPE_META[i.type];
  const dash = "-";
  // The form offers budget and timeline for every enquiry type, so always include them. The HTML shows them as highlight tiles.
  const rows: [string, string][] = [
    ["Name", i.name],
    ["Email", i.email],
    ["Company", i.company || dash],
    ...(i.building ? ([["Building", i.building]] as [string, string][]) : []),
  ];
  const projectRows: [string, string][] = [["Budget", i.budget || dash], ["Timeline", i.timeline || dash]];

  const subject =
    i.type === "project"
      ? `[Project] ${i.name}${i.company ? ` · ${i.company}` : ""}${i.budget ? ` · ${i.budget}` : ""}`
      : `[${meta.label}] ${i.name}${i.company ? ` · ${i.company}` : ""}${i.budget ? ` · ${i.budget}` : ""}`;

  const text =
    `${meta.badge.toUpperCase()}\n\n` +
    `${[...rows, ...projectRows].map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${i.message}\n\n` +
    `Reply to this email to answer ${i.name} directly.`;

  const detailRows = rows
    .map(
      ([k, v], idx) =>
        `<tr><td style="padding:9px 0;width:96px;font:500 12px ${FONT};color:${C.dim};text-transform:uppercase;letter-spacing:.05em;${idx ? `border-top:1px solid ${C.line};` : ""}">${k}</td>` +
        `<td style="padding:9px 0;font:500 14px ${FONT};color:${C.ink};${idx ? `border-top:1px solid ${C.line};` : ""}">${k === "Email" ? `<a href="mailto:${esc(v)}" style="color:${C.teal};text-decoration:none">${esc(v)}</a>` : esc(v)}</td></tr>`,
    )
    .join("");

  // Highlight the two fields that decide whether to prioritise a project lead.
  const highlight =
    (i.budget || i.timeline)
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px"><tr>` +
        [["Budget", i.budget], ["Timeline", i.timeline]]
          .map(
            ([k, v]) =>
              `<td width="50%" style="padding:0 4px 0 0"><div style="background:${meta.bg};border-radius:10px;padding:12px 14px">` +
              `<div style="font:600 11px ${FONT};color:${meta.fg};text-transform:uppercase;letter-spacing:.06em">${k}</div>` +
              `<div style="font:700 16px ${FONT};color:${C.ink};margin-top:2px">${esc(v || dash)}</div></div></td>`,
          )
          .join("") +
        `</tr></table>`
      : "";

  const replySubject = encodeURIComponent(`Re: ${i.type === "role" ? "Your message about a role" : i.type === "project" ? "Your project enquiry" : "Your message"}`);

  const body =
    highlight +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px">${detailRows}</table>` +
    `<div style="font:600 11px ${FONT};color:${C.dim};text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Message</div>` +
    `<div style="border-left:3px solid ${meta.fg};background:#f8faf8;border-radius:0 8px 8px 0;padding:14px 16px;font:400 15px/1.65 ${FONT};color:${C.text};margin-bottom:24px">${esc(i.message).replace(/\n/g, "<br>")}</div>` +
    button(`mailto:${i.email}?subject=${replySubject}`, `Reply to ${i.name.split(" ")[0]}`) +
    (i.type === "role" ? "" : button(CAL_URL, "Share booking link", false));

  const html = shell({
    preheader: `${i.name}${i.company ? ` (${i.company})` : ""}: ${i.message.slice(0, 90)}`,
    badge: meta.badge,
    badgeFg: meta.fg,
    badgeBg: meta.bg,
    title: i.type === "role" ? `${i.name} wants to talk about a role` : i.type === "project" ? `${i.name} has a project for you` : `${i.name} sent you a message`,
    body,
    footer: `Sent from the contact form on <a href="${SITE}" style="color:${C.dim}">jaspreetsingh.dev</a>. Replying to this email goes straight to ${esc(i.name)}.`,
  });

  return { subject, text, html };
}

/* ───────────── Visitor auto-reply ───────────── */

export function visitorEmail(type: EnquiryType, fullName: string) {
  const meta = TYPE_META[type];
  const firstRaw = fullName.split(" ")[0].slice(0, 40);
  const first = esc(firstRaw);

  const copy: Record<EnquiryType, { subject: string; title: string; preheader: string; intro: string; steps?: string[]; ctas: [string, string, boolean][]; textTail: string }> = {
    project: {
      subject: "Got your project enquiry. Here's what happens next",
      title: `Thanks ${firstRaw}, your project enquiry is in`,
      preheader: "I read every enquiry myself and reply within 24 hours.",
      intro: "Thanks for telling me about your project. I read every message myself, so you'll hear from a person, not a ticket system.",
      steps: [
        "I read your brief and note the questions that matter.",
        "Within 24 hours I reply with those questions or a suggested next step.",
        "If it looks like a fit, we book a free 30-minute call and I follow with a scoped proposal.",
      ],
      ctas: [[CAL_URL, "Book a free 30-minute call", true], [`${SITE}/work`, "See recent work", false]],
      textTail: `Skip the wait and book a call: ${CAL_URL}\nRecent work: ${SITE}/work`,
    },
    role: {
      subject: "Thanks for reaching out about the role",
      title: `Thanks ${firstRaw}, I got your message`,
      preheader: "I'll reply within 24 hours. My CV and LinkedIn are below.",
      intro: "Thanks for considering me. I'll read your message and reply within 24 hours. In the meantime, these may help.",
      ctas: [[CV, "Download my CV", true], [LINKEDIN, "View LinkedIn", false], [CAL_URL, "Book an intro call", false]],
      textTail: `CV: ${CV}\nLinkedIn: ${LINKEDIN}\nBook an intro call: ${CAL_URL}`,
    },
    other: {
      subject: "Thanks, I've got your message",
      title: `Thanks ${firstRaw}, I got your message`,
      preheader: "I read every message myself and usually reply within 24 hours.",
      intro: "Thanks for getting in touch. I read every message myself and usually reply within 24 hours.",
      ctas: [[CAL_URL, "Book a free 30-minute call", true]],
      textTail: `If it's easier to talk, book a free 30-minute call: ${CAL_URL}`,
    },
  };
  const c = copy[type];

  const steps = c.steps
    ? `<div style="font:600 11px ${FONT};color:${C.dim};text-transform:uppercase;letter-spacing:.06em;margin:4px 0 10px">What happens next</div>` +
      `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px">` +
      c.steps
        .map(
          (s, n) =>
            `<tr><td valign="top" style="padding:0 12px 10px 0"><div style="width:24px;height:24px;line-height:24px;text-align:center;border-radius:999px;background:${meta.bg};color:${meta.fg};font:700 12px/24px ${FONT}">${n + 1}</div></td>` +
            `<td style="padding:0 0 10px;font:400 15px/1.55 ${FONT};color:${C.text}">${esc(s)}</td></tr>`,
        )
        .join("") +
      `</table>`
    : "";

  const html = shell({
    preheader: c.preheader,
    badge: type === "role" ? "Message received" : "Enquiry received",
    badgeFg: meta.fg,
    badgeBg: meta.bg,
    title: c.title,
    body:
      p(`Hi ${first},`) +
      p(esc(c.intro)) +
      steps +
      `<div style="margin-top:6px">${c.ctas.map(([href, label, primary]) => button(href, label, primary)).join("")}</div>` +
      `<p style="margin:20px 0 0;font:400 15px/1.6 ${FONT};color:${C.text}">Jaspreet Singh<br><span style="color:${C.dim}">AI Engineer</span></p>`,
    footer: `You're receiving this because you used the contact form at <a href="${SITE}" style="color:${C.dim}">jaspreetsingh.dev</a>. You can reply to this email to reach me directly.`,
  });

  const text =
    `Hi ${firstRaw},\n\n${c.intro}\n\n` +
    (c.steps ? `What happens next:\n${c.steps.map((s, n) => `${n + 1}. ${s}`).join("\n")}\n\n` : "") +
    `${c.textTail}\n\nJaspreet Singh\nAI Engineer · ${SITE}`;

  return { subject: c.subject, text, html };
}
