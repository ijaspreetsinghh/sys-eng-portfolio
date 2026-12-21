import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT, sanitizeLinks } from "@/lib/assistant/knowledge";
import { verifyTurnstile, clientIp } from "@/lib/captcha";
import { HUMAN_COOKIE, HUMAN_TTL_S, issueToken, verifyToken, cookieOptions } from "@/lib/session";

// ── Limits ──
const MAX_MESSAGES = 12;          // conversation turns sent to the model
const MAX_MESSAGE_CHARS = 1000;   // per message
const MAX_TOTAL_CHARS = 6000;     // whole conversation
const RATE_LIMIT = 20;            // requests…
const RATE_WINDOW_MS = 10 * 60_000; // …per 10 minutes per IP
const TIMEOUT_MS = 20_000;

// Best-effort, per-instance rate limiter. On serverless each instance keeps its own map,
// so this stops casual abuse; use a shared store (e.g. Upstash/Vercel KV) for strict limits.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_LIMIT;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const msgs: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    const role = (m as { role?: unknown })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (text) msgs.push({ role, content: text });
  }
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  // Gemini requires the conversation to start with a user turn.
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  let total = msgs.reduce((n, m) => n + m.content.length, 0);
  while (total > MAX_TOTAL_CHARS && msgs.length > 1) total -= msgs.shift()!.content.length;
  return msgs;
}

function parsePage(body: unknown): string {
  const page = (body as { page?: unknown })?.page;
  return typeof page === "string" && /^\/[a-z0-9\-/]*$/i.test(page) ? page.slice(0, 100) : "/";
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    reply: { type: "STRING" },
    links: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: { href: { type: "STRING" }, label: { type: "STRING" } },
        required: ["href", "label"],
      },
    },
    brief: { type: "STRING" },
    suggestions: { type: "ARRAY", items: { type: "STRING" } },
    bookCall: { type: "BOOLEAN" },
  },
  required: ["reply", "links", "brief", "suggestions", "bookCall"],
};

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.MODEL || "gemini-2.5-flash-lite";
  if (!apiKey) {
    return NextResponse.json({ error: "The assistant is not configured yet." }, { status: 503 });
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "You've sent a lot of messages. Please wait a few minutes, or reach Jaspreet directly via the contact page." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const messages = parseMessages(body);
  if (!messages) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const page = parsePage(body);

  // Bot protection: a signed "human" cookie from an earlier passed check, or a fresh Turnstile token.
  let newHumanCookie: string | null = null;
  if (!verifyToken(req.cookies.get(HUMAN_COOKIE)?.value, "human")) {
    const captchaToken = (body as { captchaToken?: unknown })?.captchaToken;
    if (typeof captchaToken !== "string" || !captchaToken || !(await verifyTurnstile(captchaToken.slice(0, 4000), ip))) {
      return NextResponse.json(
        { error: "Please complete the security check, then send your message again.", code: "captcha" },
        { status: 403 }
      );
    }
    newHumanCookie = issueToken("human", HUMAN_TTL_S);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: `${SYSTEM_PROMPT}\n\nThe visitor is currently viewing the page: ${page}` }],
          },
          contents: messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1024,
            responseMimeType: "application/json",
            responseSchema: RESPONSE_SCHEMA,
          },
        }),
      }
    );

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Gemini error", res.status, detail.slice(0, 500));
      return NextResponse.json(
        { error: "The assistant is unavailable right now. You can still reach Jaspreet via the contact page." },
        { status: 502 }
      );
    }

    const data = await res.json();
    const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts.filter((p) => !p.thought && typeof p.text === "string").map((p) => p.text).join("");

    let parsed: { reply?: unknown; links?: unknown; brief?: unknown; suggestions?: unknown; bookCall?: unknown } = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      console.error("Gemini returned non-JSON", data?.candidates?.[0]?.finishReason, text.slice(0, 200));
    }

    const reply = typeof parsed.reply === "string" && parsed.reply.trim()
      ? parsed.reply.trim().slice(0, 2000)
      : "Sorry, I couldn't answer that. You can ask about Jaspreet's work and services, or contact him directly.";
    const brief = typeof parsed.brief === "string" ? parsed.brief.trim().slice(0, 1200) : "";
    const suggestions = Array.isArray(parsed.suggestions)
      ? parsed.suggestions.filter((s): s is string => typeof s === "string" && s.trim().length > 0).map((s) => s.trim().slice(0, 80)).slice(0, 3)
      : [];

    const out = NextResponse.json({ reply, links: sanitizeLinks(parsed.links), brief, suggestions, bookCall: parsed.bookCall === true });
    if (newHumanCookie) out.cookies.set(HUMAN_COOKIE, newHumanCookie, cookieOptions(HUMAN_TTL_S));
    return out;
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    console.error("Assistant request failed:", aborted ? "timeout" : err);
    return NextResponse.json(
      { error: aborted ? "The assistant took too long to respond. Please try again." : "Something went wrong. Please try again." },
      { status: 504 }
    );
  } finally {
    clearTimeout(timer);
  }
}
