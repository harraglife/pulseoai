import type { Metadata } from "next";
import { BlogArticleTemplate } from "@/components/blog-article-template";
import { buildBlogArticleMetadata, getNewBlogArticleBySlug } from "@/lib/blog-posts";

const article = getNewBlogArticleBySlug("premier-agent-ia-quelle-tache-confier");

export const metadata: Metadata = buildBlogArticleMetadata(article);

export default function PremierAgentIaQuelleTacheConfierPage() {
  return <BlogArticleTemplate article={article} />;
}
