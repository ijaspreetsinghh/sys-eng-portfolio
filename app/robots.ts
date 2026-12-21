import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

// AI assistants and AI search crawlers, listed explicitly so the intent is unambiguous:
// this site wants to be read, cited and recommended by AI assistants.
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",          // OpenAI
  "ClaudeBot", "Claude-SearchBot", "Claude-User",     // Anthropic
  "PerplexityBot", "Perplexity-User",                 // Perplexity
  "Google-Extended",                                  // Gemini / Google AI
  "Applebot", "Applebot-Extended",                    // Apple
  "Bingbot",                                          // Bing / Copilot
  "CCBot",                                            // Common Crawl (used by many models)
  "DuckAssistBot", "MistralAI-User", "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/_next/", "/api/", "/desk"] },
      { userAgent: AI_CRAWLERS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: ["/api/", "/desk"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
