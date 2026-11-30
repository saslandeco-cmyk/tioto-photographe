const SITE_URL = "https://tioto-photographe-mariage.fr";

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // Moteurs de recherche classiques
      { userAgent: "Googlebot", allow: "/", disallow: "/api/" },
      { userAgent: "Bingbot", allow: "/", disallow: "/api/" },
      // IA : ChatGPT (OpenAI)
      { userAgent: "GPTBot", allow: "/", disallow: "/api/" },
      { userAgent: "ChatGPT-User", allow: "/", disallow: "/api/" },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: "/api/" },
      // IA : Gemini / Bard (Google)
      { userAgent: "Google-Extended", allow: "/", disallow: "/api/" },
      // Autres assistants IA courants
      { userAgent: "PerplexityBot", allow: "/", disallow: "/api/" },
      { userAgent: "ClaudeBot", allow: "/", disallow: "/api/" },
      { userAgent: "anthropic-ai", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
