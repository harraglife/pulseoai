import Link from "next/link";
import { ARTICLE_AUTHOR, ARTICLE_AUTHOR_PATH, articleAuthorJsonLd } from "@/lib/article-author";
import Image from "next/image";
import { ArrowLeft, Calendar, ChevronRight, Clock, User } from "lucide-react";
import type { BlogArticle } from "@/lib/blog-posts";
import type { BlogTable } from "@/lib/blog-articles-2026-09";
import { getArticleSchemaEnhancements } from "@/lib/article-metadata";
import { QuickAnswer } from "@/components/quick-answer";
import { RelatedPosts } from "@/components/related-posts";
import { isNoindexedBlogHref } from "@/lib/blog-noindex";
import { ContactForm } from "@/components/contact-form";
import { AgentContactForm } from "@/components/agent-contact-form";
import "@/styles/article.css";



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
    const className = "font-medium text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:text-cyan-dark";
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${href}-${match.index}`} href={href} className={className}>
          {label}
        </Link>
      ) : (
        <a key={`${href}-${match.index}`} href={href} className={className} target="_blank" rel="noopener noreferrer">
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

function ArticleTable({ table }: { table: BlogTable }) {
  return (
    <div className="ba-table overflow-x-auto rounded-[20px] border border-[#DEE6F3]">
      <table className="w-full border-collapse text-left text-[14px] leading-6 text-navy/78">
        {table.caption ? <caption className="px-4 pt-3 text-left text-[13px] text-navy/60">{table.caption}</caption> : null}
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col" className="border-b border-[#DEE6F3] px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-navy">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 === 1 ? "bg-[#F7F8FB]" : undefined}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-b border-[#EEF2F8] px-4 py-3 align-top">
                  {renderInline(cell)}
                </td>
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
          <span className="ba-mark">{word}</span>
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

      <article className="ba bg-white">
        <div className="border-b border-[#E8EDF7] bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFD_100%)]">
          <div className="mx-auto max-w-[980px] px-6 pb-10 pt-7 lg:pb-14 lg:pt-10">
            <nav aria-label="Fil d'Ariane">
              <ol className="flex items-center gap-2 text-sm text-navy/64">
                <li>
                  <Link href="/" className="transition-colors hover:text-cyan">
                    Accueil
                  </Link>
                </li>
                <li>
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link href="/blog" className="transition-colors hover:text-cyan">
                    Blog
                  </Link>
                </li>
                <li>
                  <ChevronRight className="size-3.5" />
                </li>
                <li className="font-medium text-navy">Article</li>
              </ol>
            </nav>

            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-cyan transition-colors hover:text-cyan-dark"
            >
              <ArrowLeft className="size-4" />
              Retour au blog
            </Link>

            <div className="mt-5 max-w-[760px]">
              <span className="inline-flex items-center rounded-full border border-[#D8E1F3] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan shadow-sm">
                {article.category}
              </span>
              <h1 className="mt-5 text-[30px] font-semibold leading-[1.05] tracking-[-0.05em] text-navy sm:text-[46px]">
                <MarkedArticleTitle title={article.title} />
              </h1>
              <p className="mt-4 text-[16px] leading-7 text-navy/64 sm:mt-5 sm:text-[17px]">{article.description}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-navy/64">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" />
                {article.date}
              </span>
              {article.showUpdatedDate && article.dateModified && article.dateModified !== article.date ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  Mis à jour le {article.dateModified}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" />
                {article.readingTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4" />
                <Link href={ARTICLE_AUTHOR_PATH} className="transition-colors hover:text-navy hover:underline">
                  {ARTICLE_AUTHOR.name}
                </Link>
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[820px] px-6 py-10 lg:py-14">
          <div className="ba-box rounded-[28px] border border-[#DEE6F3] p-5 sm:p-6">
            {article.intro.split("\n\n").map((paragraph, i) => (
              <p
                key={paragraph}
                className={`text-[16px] font-medium leading-7 text-navy/86 sm:text-[18px] sm:leading-8${i > 0 ? " mt-3" : ""}`}
              >
                {renderInline(paragraph)}
              </p>
            ))}
          </div>

          {article.quickAnswer ? (
            <div className="quick-answer">
              <QuickAnswer question={article.quickAnswer.question} answer={article.quickAnswer.answer} />
            </div>
          ) : null}

          {readAlso.length ? (
            <div className="ba-box ba-box-light mt-6 rounded-[22px] border border-[#E3EAF5] px-5 py-4 text-[14px] leading-6 text-navy/66">
              <span className="font-semibold text-navy">À lire aussi :</span>{" "}
              {readAlso.map((item, index) => (
                <span key={item.href}>
                  <Link href={item.href} className="font-medium text-cyan transition-colors hover:text-cyan-dark">
                    {item.label}
                  </Link>
                  {index < readAlso.length - 1 ? ", " : "."}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
            {article.sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="text-[22px] font-semibold tracking-[-0.035em] text-navy sm:text-[24px]">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-7 text-navy/68 sm:text-[16px] sm:leading-8">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderInline(paragraph)}</p>
                  ))}
                  {section.bullets?.length ? (
                    <ul className="space-y-2 pl-5 text-[15px] leading-7 text-navy/68">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="list-disc marker:text-cyan">
                          {renderInline(bullet)}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {tableOf(section) ? <ArticleTable table={tableOf(section)!} /> : null}
                  {section.closing?.map((paragraph) => (
                    <p key={paragraph}>{renderInline(paragraph)}</p>
                  ))}
                  {index === 1 && article.bodyCta ? (
                    <p className="ba-box ba-box-light rounded-[20px] border border-[#DDE7F4] px-4 py-4 text-[15px] leading-7 text-navy/72">
                      {article.bodyCta.intro}{" "}
                      <Link href={article.bodyCta.href} className="font-semibold text-cyan transition-colors hover:text-cyan-dark">
                        {article.bodyCta.linkLabel}
                      </Link>
                      {article.bodyCta.outro ?? ""}
                    </p>
                  ) : null}
                  {section.subsections?.map((subsection) => (
                    <div key={subsection.title} className="pt-2">
                      <h3 className="text-[18px] font-semibold tracking-[-0.025em] text-navy sm:text-[19px]">
                        {subsection.title}
                      </h3>
                      <div className="mt-3 space-y-4 text-[15px] leading-7 text-navy/68 sm:text-[16px] sm:leading-8">
                        {subsection.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{renderInline(paragraph)}</p>
                        ))}
                        {subsection.bullets?.length ? (
                          <ul className="space-y-2 pl-5 text-[15px] leading-7 text-navy/68">
                            {subsection.bullets.map((bullet) => (
                              <li key={bullet} className="list-disc marker:text-cyan">
                                {renderInline(bullet)}
                              </li>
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
              <div className="ba-cta-card">
                <Image
                  sizes="(max-width: 767px) 110px, 140px"
                  src="/illustrations/numeros1.png"
                  alt="Mascotte lion pouce levé"
                  width={1536}
                  height={1536}
                  loading="lazy"
                  className="ba-cta-lion"
                />
                <div className="ba-cta-body">
                  <p className="ba-cta-title">{cta.title}</p>
                  <p className="ba-cta-text">{cta.text}</p>
                  <Link href={cta.href} className="pa-btn pa-btn-primary ba-cta-btn">
                    {cta.label}
                  </Link>
                </div>
              </div>
            );
          })()}

          {article.faqItems?.length ? (
            <section className="ba-faq mt-10 sm:mt-12">
              <h2 className="text-[22px] font-semibold tracking-[-0.035em] text-navy sm:text-[24px]">
                {article.faqTitle ?? "Questions fréquentes"}
              </h2>
              <div className="mt-5 space-y-3">
                {article.faqItems.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-[22px] border border-[#DEE6F3] bg-white px-5 py-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-navy">
                      <span>{item.question}</span>
                      <span className="text-cyan transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 max-w-[78ch] text-[15px] leading-7 text-navy/68">
                      {renderInline(item.answer)}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <RelatedPosts currentSlug={article.slug} explicitSlugs={article.relatedSlugs} limit={article.relatedLimit} />
        </div>

        <section className="ba-form-section" id="formulaire">
          <div className="ba-form-head">
            <Image
              sizes="(max-width: 767px) 200px, 420px"
              src="/illustrations/VHl73R9s.png"
              alt="Mascotte lion qui invite à parler de votre projet"
              width={1536}
              height={1536}
              loading="lazy"
              className="ba-lion"
            />
            {isAgentArticle ? (
              <>
                <h2>Vous avez une tâche à confier à un agent IA ?</h2>
                <p>Dites-nous ce qui vous prend du temps. Nous vous répondons sous 48 h maximum, souvent plus vite.</p>
              </>
            ) : (
              <>
                <h2>Une tâche répétitive à confier à un agent IA ?</h2>
                <p>
                  Décrivez-nous la tâche qui vous prend du temps chaque semaine. Nous vous répondons sous 48 h maximum, souvent plus vite.
                </p>
              </>
            )}
          </div>

          <div className="ba-form-wrap">
            {isAgentArticle ? <AgentContactForm /> : <ContactForm />}
          </div>

          <p className="ba-form-links">
            {isAgentArticle ? (
              <Link href="/agents-ia">Découvrir nos agents IA</Link>
            ) : (
              <Link href="/agents-ia">Découvrir notre offre</Link>
            )}
            <span aria-hidden> · </span>
            <Link href={isAgentArticle ? "/agents-ia#cadrer" : "/contact"}>Nous contacter</Link>
          </p>
        </section>
      </article>
    </>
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
