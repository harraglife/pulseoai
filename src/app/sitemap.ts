import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { blogPosts, getNewBlogArticleBySlug, parseFrenchDate } from "@/lib/blog-posts";
import { AGENTS } from "@/lib/agents";
import { isNoindexedBlogSlug } from "@/lib/blog-noindex";

/** Date au format AAAA-MM-JJ, sans décalage de fuseau horaire. */
const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/",                      lastModified: "2026-12-27", changeFrequency: "weekly"  as const, priority: 1.0 },
    { path: "/agents-ia",             lastModified: "2026-12-06", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/formation-ia-entreprise", lastModified: "2026-12-27", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/agent-ia-pme-suisse",   lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/aides-financement-agent-ia-pays-de-la-loire", lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/chiffrage-agent-ia",    lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/agents-ia/outils-connectes", lastModified: "2026-12-05", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/audit-ia-gratuit",      lastModified: "2026-12-26", changeFrequency: "monthly" as const, priority: 0.8 },
    // Une page par agent IA (spec Semchat du 5 décembre 2026).
    // Date de la dernière vraie modification, par page (6 décembre : lien vers l'article assistant).
    ...AGENTS.map((a) => ({
      path: `/agents-ia/${a.slug}`,
      lastModified: a.slug === "assistant-dirigeant" ? "2026-12-06" : "2026-12-05",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/faq",                   lastModified: "2026-12-27", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/a-propos",              lastModified: "2026-12-26", changeFrequency: "yearly"  as const, priority: 0.6 },
    { path: "/blog",                  lastModified: "2026-12-06", changeFrequency: "weekly"  as const, priority: 0.8 },
    { path: "/contact",               lastModified: "2026-12-05", changeFrequency: "yearly"  as const, priority: 0.5 },
    { path: "/mentions-legales",      lastModified: "2026-12-26", changeFrequency: "yearly"  as const, priority: 0.2 },
  ];

  const staticBlogSlugs = new Set<string>([
    "referencement-chatgpt-apparaitre-ia",
    "veille-concurrentielle-seo-ia-serp-locales",
  ]);

  const blogEntries: MetadataRoute.Sitemap = blogPosts
    .filter((post) => !staticBlogSlugs.has(post.slug) && !isNoindexedBlogSlug(post.slug))
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      // Date de dernière modification de l'article quand elle existe (remarque Semchat du 5 décembre 2026).
      lastModified: isoDay(parseFrenchDate(getNewBlogArticleBySlug(post.slug)?.dateModified ?? post.dateModified ?? post.date)),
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
