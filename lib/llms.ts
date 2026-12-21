import { YEARS_AND_PROJECTS } from "@/lib/site-stats";
// Builds /llms.txt (concise map) and /llms-full.txt (full text) from the same data as the site,
// so AI assistants get an accurate, citable summary that never drifts from the pages.
import { about, projects, services, SOCIAL_LINKS, studio, COUNTRIES_SERVED } from "@/lib/data";
import { articles } from "@/lib/insights";
import { serviceFaqs, serviceOffers } from "@/lib/serviceExtras";

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");

export function buildLlmsTxt(site: string): string {
  const L: string[] = [];
  L.push(`# Jaspreet Singh — AI Engineer & Full-Stack Developer`);
  L.push("");
  L.push(`> ${about.name} is an AI Engineer with a full-stack background, based in ${about.location}. ${YEARS_AND_PROJECTS} delivered for clients in ${COUNTRIES_SERVED.join(", ")}. He builds LLM-powered assistants and AI workflows for web, mobile and SaaS products, and takes half-built AI products to production (reliable, cost-optimised, easy to use). Available for freelance AI and software projects worldwide, working directly with clients, and open to the right remote role.`);
  L.push("");
  L.push(`Contact: ${SOCIAL_LINKS.email} · LinkedIn ${SOCIAL_LINKS.linkedin} · GitHub ${SOCIAL_LINKS.github} · Book a call or message via ${site}/contact · CV ${site}/jaspreetcv.pdf`);
  L.push("");
  L.push("## Key pages");
  L.push(`- [Home](${site}/): overview of AI engineering services and selected work`);
  L.push(`- [About](${site}/about): background, experience and education`);
  L.push(`- [Work with me](${site}/hire): availability, skills, AI work, CV`);
  L.push(`- [Services](${site}/services): all services`);
  L.push(`- [Work](${site}/work): all case studies`);
  L.push(`- [Insights](${site}/insights): articles on production AI engineering`);
  L.push(`- [Contact](${site}/contact): call booking, WhatsApp, email, contact form`);
  L.push("");
  L.push("## Services");
  for (const s of services) L.push(`- [${s.title}](${site}${s.href}): ${s.shortDesc}`);
  L.push("");
  L.push("## Case studies");
  for (const p of projects) L.push(`- [${p.name}](${site}/work/${p.id}): ${p.desc}`);
  L.push("");
  L.push("## Insights");
  for (const a of articles) L.push(`- [${a.title}](${site}/insights/${a.slug}): ${a.description}`);
  L.push("");
  L.push("## Optional");
  L.push(`- [Full text for AI assistants](${site}/llms-full.txt)`);
  L.push(`- [${studio.name}](${studio.url}): ${studio.tagline}`);
  return L.join("\n") + "\n";
}

export function buildLlmsFullTxt(site: string): string {
  const L: string[] = [buildLlmsTxt(site), "", "---", "", "# Full details", ""];
  L.push("## About");
  L.push(...about.bio, "");
  L.push("## Engineering principles");
  for (const pr of about.mindset.principles) L.push(`- ${pr.title}: ${pr.desc}`);
  L.push("");
  L.push("## Experience");
  for (const e of about.experience) {
    L.push(`### ${e.role} — ${e.company} (${e.period}, ${e.location})`);
    for (const b of e.bullets) L.push(`- ${b}`);
    if (e.stack.length) L.push(`Stack: ${e.stack.join(", ")}`);
    L.push("");
  }
  L.push("## Services in detail");
  for (const s of services) {
    L.push(`### ${s.title}`, `URL: ${site}${s.href}`, s.fullDesc, "Capabilities:");
    for (const c of s.capabilities) L.push(`- ${c}`);
    const offer = serviceOffers[s.id];
    if (offer) L.push(`Offer: ${offer.name} — ${offer.duration}. ${offer.summary} ${offer.after}`);
    for (const f of serviceFaqs[s.id] ?? []) L.push(`Q: ${f.q}`, `A: ${f.a}`);
    L.push("");
  }
  L.push("## Case studies in detail");
  for (const p of projects) {
    L.push(`### ${p.name}`, `URL: ${site}/work/${p.id} · Type: ${p.type} · Role: ${p.role}`);
    L.push(`Problem: ${p.problem}`, `Solution: ${p.solution}`, `Implementation: ${p.implementation}`, `Outcome: ${p.outcome}`, "");
  }
  L.push("## Articles");
  for (const a of articles) {
    L.push(`### ${a.title}`, `URL: ${site}/insights/${a.slug} · Published ${a.date}`, plain(a.lead));
    for (const b of a.body) {
      if (b.type === "ul") for (const it of b.items) L.push(`- ${plain(it)}`);
      else L.push(b.type === "h2" ? `#### ${b.text}` : plain(b.text));
    }
    L.push("");
  }
  return L.join("\n") + "\n";
}
