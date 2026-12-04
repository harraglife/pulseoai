import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { blogSections, blogTopics } from "@/lib/blog-posts";
import "@/styles/pages/blog.css";

/** Title, description, H1 et intro : brief Semchat du 4 décembre 2026. */
const TITLE = "Agents IA sur mesure pour PME : blog et guides · PulseoAI";
const DESCRIPTION =
  "Guides sur les agents IA pour PME : prospection, service client, e-mails, recrutement, coût et mise en place. Par PulseoAI, agence IA à Nantes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.pulseoai.fr/blog",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/blog" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://www.pulseoai.fr",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://www.pulseoai.fr/blog",
    },
  ],
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Agents IA sur mesure pour PME : blog et guides",
  description: DESCRIPTION,
  url: "https://www.pulseoai.fr/blog",
  publisher: {
    "@type": "Organization",
    name: "PulseoAI",
    url: "https://www.pulseoai.fr",
  },
  blogPost: blogSections.flatMap((section) => section.posts).map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `https://www.pulseoai.fr/blog/${post.slug}`,
  })),
};

/** Étiquettes de filtre : « Agents IA » en premier (brief Semchat). */
const filterChips = [
  "Agents IA",
  "Tous",
  "SEO / GEO",
  "ChatGPT",
  "Google AI",
  "Hôtellerie",
  "Commerce local",
  "E-commerce",
  "Technique",
];

/** Thèmes du blog, repris de la meta description. */
const heroTags = [
  "Agents IA",
  "PME",
  "Prospection",
  "Service client",
  "E-mails",
  "Recrutement",
  "Coût et mise en place",
];

/** Surligne le mot clé d'un titre de bloc au feutre. */
function MarkedTitle({ title, mark, tone }: { title: string; mark: string; tone: string }) {
  const start = title.indexOf(mark);
  if (start === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, start)}
      <span className={`bl-m ${tone}`}>{mark}</span>
      {title.slice(start + mark.length)}
    </>
  );
}

/** Couleur de cadre et de surlignage, en rotation sur les 7 pastels. */
const tone = (i: number) => `bl-c${(i % 7) + 1}`;

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      {/* ---------------------------- HERO ---------------------------- */}
      <section className="bl bl-hero">
        <div className="bl-inner">
          <nav aria-label="Fil d'Ariane">
            <ol className="bl-crumb">
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li className="bl-crumb-now">Blog</li>
            </ol>
          </nav>

          <span className="bl-eyebrow">BLOG AGENTS IA</span>
          <h1>
            <span className="bl-m bl-m1">Agents IA</span> sur mesure pour PME : guides et{" "}
            <span className="bl-m bl-m2">cas concrets</span>
          </h1>
          <p className="bl-lead">
            PulseoAI conçoit des agents IA sur mesure pour les PME. Ce blog explique ce qu’un agent fait concrètement dans une entreprise, combien il coûte et comment le mettre en place, fonction par fonction. Nous intervenons à Nantes, en Loire-Atlantique, partout en France et en Suisse.
          </p>

          <div className="bl-tags">
            {heroTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="bl-cta">
            <Link href="/contact" className="bl-btn bl-btn-1">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="bl-btn bl-btn-2">
              Découvrir notre offre
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------- FILTRES -------------------------- */}
      <section className="bl" style={{ paddingTop: 0, paddingBottom: 24 }}>
        <div className="bl-filters">
          {filterChips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </section>

      {/* ---------------- ARTICLES : AGENTS IA D'ABORD, PUIS RESSOURCES -------- */}
      {blogSections.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className="bl">
          <div className="bl-inner">
            <h2>
              <MarkedTitle title={section.title} mark={section.mark} tone={`bl-m${(sectionIndex % 4) + 1}`} />
            </h2>
          </div>

          <div className={section.posts.length > 8 ? "bl-grid bl-grid-3" : "bl-grid"}>
            {section.posts.map((article, i) => (
              <Link key={article.slug} href={`/blog/${article.slug}`} className={`bl-card ${tone(i)}`}>
                <span className="bl-cat">
                  {article.date} · {article.category}
                </span>
                <h3>
                  <span>{article.title}</span>
                </h3>
                <p>{article.description}</p>
                <div className="bl-meta">
                  <span>{article.readingTime}</span>
                  <span className="bl-read">Lire l’article</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* ------------------------ EXPLORER PAR SUJET ------------------- */}
      <section className="bl">
        <div className="bl-inner">
          <h2>
            <span className="bl-m bl-m4">Explorer</span> par sujet
          </h2>
        </div>

        <div className="bl-grid bl-grid-3">
          {blogTopics.map((topic, i) => (
            <Link key={topic.title} href={topic.href} className={`bl-card ${tone(i)}`}>
              <h3>
                <span>{topic.title}</span>
              </h3>
              <p>{topic.description}</p>
              <div className="bl-meta">
                <span />
                <span className="bl-read">Explorer</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------------------- RESSOURCES ----------------------- */}
      <section className="bl">
        <div className="bl-inner">
          <span className="bl-eyebrow">RESSOURCES</span>
          <h2>
            Un blog pour rendre le <span className="bl-m bl-m2">SEO / GEO</span> plus clair.
          </h2>
        </div>

        <div className="bl-box">
          <p>
            Le référencement IA est encore nouveau, souvent flou et parfois mal expliqué. Ce blog sert à rendre le sujet concret : comment les moteurs IA choisissent leurs sources, pourquoi certaines marques sont citées, comment mesurer sa visibilité IA et quelles actions prioriser.
          </p>
          <p>
            Notre objectif est simple : aider les entreprises à comprendre ce qui change dans la recherche, sans jargon inutile, avec des guides actionnables.
          </p>
        </div>
      </section>

      {/* ---------------------------- BLOC FINAL ----------------------- */}
      <section className="bl">
        <div className="bl-inner">
          <span className="bl-eyebrow">AGENCE IA</span>
          <h2>
            Une tâche répétitive dans votre <span className="bl-m bl-m1">entreprise</span> ?
          </h2>
          <p className="bl-lead">Décrivez-la, nous vous répondons sous 48 h.</p>

          <div className="bl-cta">
            <Link href="/agents-ia" className="bl-btn bl-btn-1">
              Recruter mon agent IA
            </Link>
            <Link href="/contact" className="bl-btn bl-btn-2">
              Parler de mon projet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
