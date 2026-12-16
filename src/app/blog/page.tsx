import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { blogSections } from "@/lib/blog-posts";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/blog.css";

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

/** Met en valeur le mot clé d'un titre de bloc (Geist Pixel bleu), sans en changer le texte. */
function MarkedTitle({ title, mark }: { title: string; mark: string }) {
  const start = title.indexOf(mark);
  if (start === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, start)}
      <span className="kw">{mark}</span>
      {title.slice(start + mark.length)}
    </>
  );
}

/** Numéro décoratif sur deux chiffres (étiquettes CSS, jamais dans le texte). */
const nn = (n: number) => String(n).padStart(2, "0");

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

      {/* ---------------------------- BANDEAU ---------------------------- */}
      <section className="band bl-band">
        <LionField variant="band" />
        <div className="band__inner">
          <nav aria-label="Fil d'Ariane" className="crumb">
            <ol>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li aria-hidden>
                <ChevronRight />
              </li>
              <li>Blog</li>
            </ol>
          </nav>

          <span className="eyebrow bl-eyebrow">BLOG AGENTS IA</span>
          <h1 className="h1">
            <span className="kw">Agents IA</span> sur mesure pour PME : guides et{" "}
            <span className="kw">cas concrets</span>
          </h1>
          <p className="lead">
            PulseoAI conçoit des agents IA sur mesure pour les PME. Ce blog explique ce qu’un agent fait concrètement dans une entreprise, combien il coûte et comment le mettre en place, fonction par fonction. Nous intervenons à Nantes, en Loire-Atlantique, partout en France et en Suisse.
          </p>

          <div className="bl-tags">
            {heroTags.map((tag) => (
              <Link key={tag.label} href={tag.href}>
                {tag.label}
              </Link>
            ))}
          </div>

          <div className="btns">
            <Link href="/contact" className="btn btn--acc">
              Parler de mon projet
            </Link>
            <Link href="/agents-ia" className="btn btn--ghost">
              Découvrir notre offre
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------- NAVIGATION ENTRE LES BLOCS ---------------- */}
      <section className="bl-nav">
        <nav aria-label="Blocs du blog" className="bl-filters">
          {blogSections.map((section, i) => (
            <Link key={section.id} href={`#${section.id}`} data-n={nn(i + 1)}>
              {section.navLabel ?? section.title}
            </Link>
          ))}
        </nav>
      </section>

      {/* ---------------- ARTICLES : AGENTS IA D'ABORD, PUIS RESSOURCES -------- */}
      {blogSections.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className="bl-sec">
          <div className="wrap sec__head bl-head">
            <div
              className="sec__label"
              data-n={`${nn(sectionIndex + 1)} / ${nn(blogSections.length)}`}
              aria-hidden="true"
            />
            <h2 className="h2" data-reveal>
              <MarkedTitle title={section.title} mark={section.mark} />
            </h2>
            {section.intro ? (
              <p className="lead" data-reveal style={{ "--rd": "80ms" } as React.CSSProperties}>
                {section.intro}
              </p>
            ) : null}
          </div>

          <div className="wrap is-wide cards bl-grid">
            {section.posts.map((article, i) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="card bl-card"
                data-reveal
                style={{ "--rd": `${(i % 2) * 70}ms` } as React.CSSProperties}
              >
                <span className="bl-cat">
                  {article.date} · {article.category}
                </span>
                <h3>
                  <span>{article.title}</span>
                </h3>
                <p>{article.description}</p>
                <div className="bl-meta">
                  <span>{article.readingTime}</span>
                  <span className="more bl-read">Lire l’article</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* ---------------------------- BLOC FINAL ----------------------- */}
      <section className="bl-end surface-light" data-surface="light">
        <div className="wrap is-col bl-end__in">
          <span className="eyebrow">AGENCE IA</span>
          <h2 className="h2" data-reveal>
            Une tâche répétitive dans votre <span className="kw">entreprise</span> ?
          </h2>
          <p className="lead" data-reveal style={{ "--rd": "80ms" } as React.CSSProperties}>
            Décrivez-la, nous vous répondons sous 48 h.
          </p>

          <div className="btns">
            <Link href="/agents-ia" className="btn btn--solid">
              Recruter mon agent IA
            </Link>
            <Link href="/contact" className="btn btn--acc">
              Parler de mon projet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
