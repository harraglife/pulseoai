import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { blogSections } from "@/lib/blog-posts";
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

/** Étiquettes sous l'intro, en liens (réponse Semchat du 4 décembre 2026). */
const heroTags = [
  { label: "Agents IA", href: "#par-ou-commencer" },
  { label: "Prospection", href: "/blog/agent-ia-prospection-commerciale-pme" },
  { label: "Service client", href: "/blog/agent-ia-service-client-pme" },
  { label: "E-mails", href: "/blog/agent-ia-outlook-gestion-emails-pme" },
  { label: "Recrutement", href: "/blog/agent-ia-recrutement-pme-trier-candidatures" },
  { label: "Coût et mise en place", href: "/blog/combien-coute-agent-ia-pme" },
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
              <Link key={tag.label} href={tag.href}>
                {tag.label}
              </Link>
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

      {/* ---------------------- NAVIGATION ENTRE LES BLOCS ---------------- */}
      <section className="bl" style={{ paddingTop: 0, paddingBottom: 24 }}>
        <nav aria-label="Blocs du blog" className="bl-filters">
          {blogSections.map((section) => (
            <Link key={section.id} href={`#${section.id}`}>
              {section.navLabel ?? section.title}
            </Link>
          ))}
        </nav>
      </section>

      {/* ---------------- ARTICLES : AGENTS IA D'ABORD, PUIS RESSOURCES -------- */}
      {blogSections.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className="bl scroll-mt-24">
          <div className="bl-inner">
            <h2>
              <MarkedTitle title={section.title} mark={section.mark} tone={`bl-m${(sectionIndex % 4) + 1}`} />
            </h2>
            {section.intro ? <p className="bl-lead">{section.intro}</p> : null}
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
