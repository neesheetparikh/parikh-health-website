import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

// AI search and assistant crawlers, named explicitly so their access never
// depends on a future change to the wildcard rule. Being crawlable by these is
// what lets ChatGPT, Claude, Gemini, Perplexity, Grok, Copilot and Apple
// Intelligence read, cite and recommend the practice.
const AI_CRAWLERS = [
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's behalf
  "GPTBot", // OpenAI
  "Claude-SearchBot", // Claude search
  "Claude-User", // Claude browsing on a user's behalf
  "ClaudeBot", // Anthropic
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini
  "Applebot",
  "Applebot-Extended", // Apple Intelligence
  "bingbot", // Bing + Microsoft Copilot (and ChatGPT search draws on Bing)
  "DuckAssistBot",
  "meta-externalagent",
  "Amazonbot",
  "xAI-Bot", // Grok
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /_next/ holds the CSS and JS that pages need to render; blocking it stops
      // Google from seeing the page as visitors do, so it stays crawlable.
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
