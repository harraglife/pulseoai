import Link from "next/link";
import { ARTICLE_AUTHOR, ARTICLE_AUTHOR_PATH, articleAuthorJsonLd } from "@/lib/article-author";
import { ArrowLeft, Calendar, ChevronRight, Clock, User } from "lucide-react";
import type { BlogArticle } from "@/lib/blog-posts";
import type { BlogTable } from "@/lib/blog-articles-2026-09";
import { getArticleSchemaEnhancements } from "@/lib/article-metadata";
import { QuickAnswer } from "@/components/quick-answer";
import { RelatedPosts } from "@/components/related-posts";
import { isNoindexedBlogHref } from "@/lib/blog-noindex";
import { ContactForm } from "@/components/contact-form";
import { AgentContactForm } from "@/components/agent-contact-form";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/article.css";


/**
 * Liens dans le texte, syntaxe [libelle](url).
 * Lien interne (commence par /) : composant Link. Lien externe : ouvre un nouvel onglet.
 */
const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g;

function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK.lastIndex = 0;
  while ((match = INLINE_LINK.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    if (isNoindexedBlogHref(href)) {
      // Article sorti de l'index : le lien devient du texte simple.
      parts.push(label);
      last = match.index + match[0].length;
      continue;
    }
    // Sans classe : le soulignement des liens de texte vient de .prose (et de article.css hors prose).
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${href}-${match.index}`} href={href}>
          {label}
        </Link>
      ) : (
        <a key={`${href}-${match.index}`} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 ? parts[0] : parts;
}

/** Retire la syntaxe de lien pour ne compter que les mots lus. */
function stripInlineLinks(text: string) {
  return text.replace(INLINE_LINK, "$1");
}

/** Certains articles portent un tableau optionnel en plus du type de base. */
function tableOf(block: object): BlogTable | undefined {
  return (block as { table?: BlogTable }).table;
}

/** Tableau lion : cadre qui défile en largeur sur téléphone, en-têtes mono, lignes à filets. */
function ArticleTable({ table }: { table: BlogTable }) {
  return (
    <div className="tbl-wrap ar-tbl">
      <table className="tbl">
        {table.caption ? <caption>{table.caption}</caption> : null}
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{renderInline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Mots-cles surlignes dans le titre, du plus long au plus court. */
const TITLE_KEYWORDS = [
  "Google AI Overviews",
  "réservations directes",
  "moteurs de réponse",
  "recherche vocale",
  "Schema.org",
  "schema.org",
  "llms.txt",
  "Perplexity",
  "TripAdvisor",
  "e-commerce",
  "marketplace",
  "ChatGPT",
  "Booking",
  "Gemini",
  "Claude",
  "hôtel",
  "GEO",
  "SEO",
  "PME",
  "IA",
];

/** Surligne le premier mot-cle trouve dans le titre, sans en changer le texte. */
function MarkedArticleTitle({ title }: { title: string }) {
  for (const word of TITLE_KEYWORDS) {
    const match = new RegExp(`(^|[^\\p{L}])(${word})(?![\\p{L}])`, "u").exec(title);
    if (match && match.index !== undefined) {
      const start = match.index + match[1].length;
      return (
        <>
          {title.slice(0, start)}
          <span className="kw">{word}</span>
          {title.slice(start + word.length)}
        </>
      );
    }
  }
  return <>{title}</>;
}

export function BlogArticleTemplate({ article }: { article: BlogArticle }) {
  const isAgentArticle = article.category === "Agents IA";
  /** « À lire aussi » sans les articles sortis de l'index. */
  const readAlso = (article.contextualLinks ?? []).filter((item) => !isNoindexedBlogHref(item.href));
  const articleSchemaEnhancements = getArticleSchemaEnhancements(article.slug);
  const estimatedWordCount = countWords([
    article.title,
    article.description,
    article.intro,
    article.quickAnswer?.question,
    article.quickAnswer?.answer,
    article.bodyCta?.intro,
    article.bodyCta?.linkLabel,
    article.bodyCta?.outro,
    article.faqTitle,
    ...(article.contextualLinks ?? []).map((item) => item.label),
    ...(article.faqItems?.flatMap((item) => [item.question, item.answer]) ?? []),
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(section.closing ?? []),
      ...(section.subsections?.flatMap((subsection) => [
        subsection.title,
        ...subsection.paragraphs,
        ...(subsection.bullets ?? []),
      ]) ?? []),
    ]),
  ]);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.schemaHeadline ?? article.title,
    datePublished: isoDate(article.date),
    dateModified: isoDate(article.dateModified ?? article.date),
    inLanguage: "fr-FR",
    url: `https://www.pulseoai.fr/blog/${article.slug}`,
    articleSection: article.articleSection ?? article.category,
    keywords: article.keywords,
    author: articleAuthorJsonLd,
    publisher: {
      "@type": "Organization",
      name: "PulseoAI",
      url: "https://www.pulseoai.fr",
      logo: {
        "@type": "ImageObject",
        url: "https://www.pulseoai.fr/logo.png",
      },
    },
    image: "https://www.pulseoai.fr/og-image.png",
    description: article.metaDescription ?? article.description,
    wordCount: estimatedWordCount,
    ...(articleSchemaEnhancements?.about ? { about: articleSchemaEnhancements.about } : {}),
    ...(articleSchemaEnhancements?.mentions ? { mentions: articleSchemaEnhancements.mentions } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      // La réponse rapide n’est déclarée que si l’article en a une, sinon le sélecteur ne trouve rien.
      cssSelector: article.quickAnswer ? ["h1", ".quick-answer"] : ["h1"],
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.pulseoai.fr/blog/${article.slug}`,
    },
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
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `https://www.pulseoai.fr/blog/${article.slug}`,
      },
    ],
  };

  const faqJsonLd = article.faqItems?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {articleSchemaEnhancements?.howTo ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchemaEnhancements.howTo) }}
        />
      ) : null}
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <article className="ar">
        <div className="band ar-band">
          <LionField variant="band" />
          <div className="band__inner">
            <nav aria-label="Fil d'Ariane" className="crumb">
              <ol>
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li>
                  <ChevronRight />
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <ChevronRight />
                </li>
                <li>Article</li>
              </ol>
            </nav>

            <Link href="/blog" className="ar-back">
              <ArrowLeft />
              Retour au blog
            </Link>

            <div className="ar-head">
              <span className="badge badge--acc">{article.category}</span>
              <h1 className="h1 h1--long">
                <MarkedArticleTitle title={article.title} />
              </h1>
              <p className="lead">{article.description}</p>
            </div>

            <div className="band__meta ar-meta">
              <span>
                <Calendar />
                {article.date}
              </span>
              {article.showUpdatedDate && article.dateModified && article.dateModified !== article.date ? (
                <span>
                  <Calendar />
                  Mis à jour le {article.dateModified}
                </span>
              ) : null}
              <span>
                <Clock />
                {article.readingTime}
              </span>
              <span>
                <User />
                <Link href={ARTICLE_AUTHOR_PATH} className="ar-author">
                  {ARTICLE_AUTHOR.name}
                </Link>
              </span>
            </div>
          </div>
        </div>

        <div className="ar-main">
          <div className="ar-chapo">
            {article.intro.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{renderInline(paragraph)}</p>
            ))}
          </div>

          {article.quickAnswer ? (
            <div className="quick-answer">
              <QuickAnswer question={article.quickAnswer.question} answer={article.quickAnswer.answer} />
            </div>
          ) : null}

          {readAlso.length ? (
            <div className="ar-also">
              <span className="ar-also__label">À lire aussi :</span>{" "}
              {readAlso.map((item, index) => (
                <span key={item.href}>
                  <Link href={item.href} className="ul">
                    {item.label}
                  </Link>
                  {index < readAlso.length - 1 ? ", " : "."}
                </span>
              ))}
            </div>
          ) : null}

          <div className="prose ar-prose">
            {article.sections.map((section, index) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <div className="ar-flow">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderInline(paragraph)}</p>
                  ))}
                  {section.bullets?.length ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{renderInline(bullet)}</li>
                      ))}
                    </ul>
                  ) : null}
                  {tableOf(section) ? <ArticleTable table={tableOf(section)!} /> : null}
                  {section.closing?.map((paragraph) => (
                    <p key={paragraph}>{renderInline(paragraph)}</p>
                  ))}
                  {index === 1 && article.bodyCta ? (
                    <p className="ar-nudge">
                      {article.bodyCta.intro}{" "}
                      <Link href={article.bodyCta.href} className="ul is-acc">
                        {article.bodyCta.linkLabel}
                      </Link>
                      {article.bodyCta.outro ?? ""}
                    </p>
                  ) : null}
                  {section.subsections?.map((subsection) => (
                    <div key={subsection.title} className="ar-sub">
                      <h3>{subsection.title}</h3>
                      <div className="ar-flow">
                        {subsection.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{renderInline(paragraph)}</p>
                        ))}
                        {subsection.bullets?.length ? (
                          <ul>
                            {subsection.bullets.map((bullet) => (
                              <li key={bullet}>{renderInline(bullet)}</li>
                            ))}
                          </ul>
                        ) : null}
                        {tableOf(subsection) ? <ArticleTable table={tableOf(subsection)!} /> : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {(() => {
            const cta = articleCta(article);
            return (
              <div className="ar-cta px-lit" data-reveal>
                <span className="ar-cta__ico" aria-hidden="true">
                  <PixelSpark />
                </span>
                <div className="ar-cta__body">
                  <p className="ar-cta__t">{cta.title}</p>
                  <p className="ar-cta__x">{cta.text}</p>
                  <Link href={cta.href} className="btn btn--acc">
                    {cta.label}
                  </Link>
                </div>
              </div>
            );
          })()}

          {article.faqItems?.length ? (
            <section className="ar-faq">
              <h2 className="ar-faq__t">{article.faqTitle ?? "Questions fréquentes"}</h2>
              <div className="faq__list">
                {article.faqItems.map((item) => (
                  <details key={item.question} className="faq__item">
                    <summary className="faq__q">
                      <span>{item.question}</span>
                      <span className="faq__ic faq__ic--txt">+</span>
                    </summary>
                    <p className="faq__a">{renderInline(item.answer)}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <RelatedPosts currentSlug={article.slug} explicitSlugs={article.relatedSlugs} limit={article.relatedLimit} />
        </div>

        <section className="ar-form surface-light" data-surface="light" id="formulaire">
          <div className="ar-form__head">
            {isAgentArticle ? (
              <>
                <h2 className="h2">Vous avez une tâche à confier à un agent IA ?</h2>
                <p className="lead">Dites-nous ce qui vous prend du temps. Nous vous répondons sous 48 h maximum, souvent plus vite.</p>
              </>
            ) : (
              <>
                <h2 className="h2">Une tâche répétitive à confier à un agent IA ?</h2>
                <p className="lead">
                  Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
                </p>
              </>
            )}
          </div>

          <div className="ar-form__wrap">
            {isAgentArticle ? <AgentContactForm /> : <ContactForm />}
          </div>

          <p className="ar-form__links">
            {isAgentArticle ? (
              <Link href="/agents-ia" className="ul">Découvrir nos agents IA</Link>
            ) : (
              <Link href="/agents-ia" className="ul">Découvrir notre offre</Link>
            )}
            <span aria-hidden> · </span>
            <Link href={isAgentArticle ? "/agents-ia#cadrer" : "/contact"} className="ul">Nous contacter</Link>
          </p>
        </section>
      </article>
    </>
  );
}

/** Étincelle pixel 7 x 7 de la carte d'action : décorative, s'allume case par case depuis le centre. */
const SPARK: Array<[number, number]> = [
  [3, 0], [1, 1], [3, 1], [5, 1], [2, 2], [4, 2],
  [0, 3], [1, 3], [3, 3], [5, 3], [6, 3],
  [2, 4], [4, 4], [1, 5], [3, 5], [5, 5], [3, 6],
];

function PixelSpark() {
  return (
    <svg className="px" viewBox="0 0 7 7" aria-hidden="true" focusable="false">
      {SPARK.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          style={{ "--d": `${(Math.abs(x - 3) + Math.abs(y - 3)) * 42}ms` } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}

/** Carte d’action de fin d’article : agents IA vers le formulaire de /agents-ia, le reste vers /contact. */
function articleCta(article: BlogArticle) {
  if (article.finalCta) return article.finalCta;
  if (article.category === "Agents IA") {
    return {
      href: "/agents-ia#cadrer",
      label: "Cadrer mon agent IA",
      title: article.bodyCta?.intro ?? "Une tâche répétitive qui vous prend du temps ?",
      text: "Décrivez-la en quelques lignes, on vous dit si un agent IA peut la prendre en charge.",
    };
  }
  return {
    href: "/contact",
    label: "Parler de mon projet",
    title: "Une tâche répétitive à confier à un agent IA ?",
    text: "Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.",
  };
}

function isoDate(date: string) {
  const months: Record<string, string> = {
    janvier: "01",
    février: "02",
    mars: "03",
    avril: "04",
    mai: "05",
    juin: "06",
    juillet: "07",
    août: "08",
    septembre: "09",
    octobre: "10",
    novembre: "11",
    décembre: "12",
  };

  const [day, month, year] = date.split(" ");
  return `${year}-${months[month]}-${day.padStart(2, "0")}`;
}

function countWords(values: Array<string | undefined>) {
  return values
    .filter((value): value is string => Boolean(value))
    .map(stripInlineLinks)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
