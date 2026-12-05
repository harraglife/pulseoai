import { blogPosts, parseFrenchDate } from "@/lib/blog-posts";
import { isNoindexedBlogSlug } from "@/lib/blog-noindex";

export async function GET() {
  const baseUrl = "https://www.pulseoai.fr";

  const items = blogPosts
    .filter((post) => !isNoindexedBlogSlug(post.slug))
    .sort((a, b) => parseFrenchDate(b.date).getTime() - parseFrenchDate(a.date).getTime())
    .map(
      (post) => `
<item>
  <title><![CDATA[${post.title}]]></title>
  <link>${baseUrl}/blog/${post.slug}</link>
  <guid isPermaLink="true">${baseUrl}/blog/${post.slug}</guid>
  <description><![CDATA[${post.description}]]></description>
  <pubDate>${parseFrenchDate(post.date).toUTCString()}</pubDate>
  <category><![CDATA[${post.category}]]></category>
</item>`,
    )
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog agents IA | PulseoAI</title>
    <link>${baseUrl}/blog</link>
    <description>Guides pour choisir, chiffrer et mettre en place des agents IA sur mesure dans une PME.</description>
    <language>fr-FR</language>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
