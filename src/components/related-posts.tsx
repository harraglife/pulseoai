import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelatedBlogPosts } from "@/lib/blog-posts";

type RelatedPostsProps = {
  currentSlug: string;
  explicitSlugs?: string[];
  limit?: number;
};

/** Articles liés : cartes lion, deux colonnes au plus (styles dans src/styles/lion/pages/article.css). */
export function RelatedPosts({ currentSlug, explicitSlugs = [], limit = 3 }: RelatedPostsProps) {
  const posts = getRelatedBlogPosts(currentSlug, explicitSlugs, limit);

  if (!posts.length) {
    return null;
  }

  return (
    <section className="rel">
      <div className="rel__head">
        <div>
          <p className="rel__label">
            Articles liés
          </p>
          <h2 className="rel__t">
            Pour approfondir le sujet
          </h2>
        </div>
        <Link href="/blog" className="more no-arrow rel__all">
          Voir le blog
          <ArrowRight />
        </Link>
      </div>

      <div className="rel__grid">
        {posts.map((post, i) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card rel__card"
            data-reveal
            style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
          >
            <p className="rel__cat">
              {post.category}
            </p>
            <h3>
              {post.title}
            </h3>
            <p>{post.description}</p>
            <span className="more no-arrow">
              Lire l’article
              <ArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
