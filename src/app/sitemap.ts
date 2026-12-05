import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { blogPosts, parseFrenchDate } from "@/lib/blog-posts";
import { AGENTS } from "@/lib/agents";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/",                      lastModified: "2026-06-01", changeFrequency: "weekly"  as const, priority: 1.0 },
    { path: "/agents-ia",             lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/agent-ia-pme-suisse",   lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/aides-financement-agent-ia-pays-de-la-loire", lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/chiffrage-agent-ia",    lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/agents-ia/outils-connectes", lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/audit-ia-gratuit",      lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    // Une page par agent IA (spec Semchat du 5 décembre 2026).
    ...AGENTS.map((a) => ({
      path: `/agents-ia/${a.slug}`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/faq",                   lastModified: "2026-05-10", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/a-propos",              lastModified: "2026-04-28", changeFrequency: "yearly"  as const, priority: 0.6 },
    { path: "/blog",                  lastModified: "2026-06-04", changeFrequency: "weekly"  as const, priority: 0.8 },
    { path: "/blog/referencement-chatgpt-apparaitre-ia",      lastModified: "2026-06-12", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/blog/veille-concurrentielle-seo-ia-serp-locales", lastModified: "2026-06-12", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact",               lastModified: "2026-04-15", changeFrequency: "yearly"  as const, priority: 0.5 },
    { path: "/mentions-legales",      lastModified: "2026-01-10", changeFrequency: "yearly"  as const, priority: 0.2 },
  ];

  const staticBlogSlugs = new Set<string>([
    "referencement-chatgpt-apparaitre-ia",
    "veille-concurrentielle-seo-ia-serp-locales",
  ]);

  const blogEntries: MetadataRoute.Sitemap = blogPosts
    .filter((post) => !staticBlogSlugs.has(post.slug))
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: parseFrenchDate(post.date).toISOString().split("T")[0],
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: p.lastModified,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...blogEntries,
  ];
}
