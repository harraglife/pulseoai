import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { AGENTS, START_COMMON, getAgent } from "@/lib/agents";
import "@/styles/pages/agents-ia.css";

/** Une page par agent IA (spec Semchat du 5 décembre 2026). Toute autre URL répond en 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return AGENTS.map((a) => ({ agent: a.slug }));
}

/** Rend les liens écrits [libellé](/chemin) dans les textes des agents. */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

/** Texte brut d'un texte à liens, pour le JSON-LD (identique à l'affichage, sans les liens). */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ agent: string }>;
}): Promise<Metadata> {
  const { agent } = await params;
  const a = getAgent(agent);
  if (!a) return {};
  const url = `https://www.pulseoai.fr/agents-ia/${a.slug}`;
  return {
    title: { absolute: a.title },
    description: a.description,
    alternates: { canonical: `/agents-ia/${a.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: a.title,
      description: a.description,
      url,
      siteName: "PulseoAI",
      locale: "fr_FR",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function AgentPage({ params }: { params: Promise<{ agent: string }> }) {
  const { agent } = await params;
  const a = getAgent(agent);
  if (!a) notFound();
  const url = `https://www.pulseoai.fr/agents-ia/${a.slug}`;
  const voisins = a.neighbours
    .map((slug) => getAgent(slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  /** FAQPage : uniquement les questions affichées sur cette page. */
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
    })),
  };

  /** Service propre à la page, seulement quand le brief le demande (serviceType). */
  const serviceJsonLd = a.serviceType
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: a.serviceType,
        name: a.h1,
        description: a.description,
        url,
        provider: { "@id": "https://www.pulseoai.fr/#organization" },
        areaServed: [
          { "@type": "City", name: "Nantes" },
          { "@type": "AdministrativeArea", name: "Loire-Atlantique" },
          { "@type": "Country", name: "France" },
          { "@type": "Country", name: "Suisse" },
        ],
      }
    : null;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
      { "@type": "ListItem", position: 2, name: "Agents IA", item: "https://www.pulseoai.fr/agents-ia" },
      { "@type": "ListItem", position: 3, name: a.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {serviceJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      ) : null}

      <div className="pa">
        <section className="pa-section pa-agent-hero">
          <div className="pa-inner">
            <nav aria-label="Fil d'Ariane">
              <ol className="pa-crumb">
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link href="/agents-ia">Agents IA</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li className="pa-crumb-now">{a.name}</li>
              </ol>
            </nav>

            <h1 className="pa-h1 pa-h1-agent">{a.h1}</h1>
            <p className="pa-lead">{withLinks(a.intro)}</p>
          </div>
        </section>

        <section className="pa-section pa-agent-body">
          <div className="pa-article">
            {a.sections.map((section, i) => (
              <div key={section.title} className="pa-article-block">
                <h2 className="pa-article-h2">{section.title}</h2>
                <p className="pa-article-text">{withLinks(section.text)}</p>
                {section.subsections?.map((sub) => (
                  <div key={sub.title} className="pa-article-sub">
                    <h3 className="pa-article-h3">{sub.title}</h3>
                    <p className="pa-article-text">{withLinks(sub.text)}</p>
                  </div>
                ))}
                {section.bullets?.length ? (
                  <ul className="pa-article-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{withLinks(bullet)}</li>
                    ))}
                  </ul>
                ) : null}
                {i === 0 && a.firstTaskLink ? (
                  <p className="pa-article-text">
                    <Link href="/blog/premier-agent-ia-quelle-tache-confier">
                      Pour choisir votre premier agent, comparez les quatre premières tâches
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
            ))}

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Comment on démarre</h2>
              <p className="pa-article-text">
                {START_COMMON} {withLinks(a.start)}
              </p>
            </div>

            <div className="pa-article-block">
              <h2 className="pa-article-h2">Questions fréquentes</h2>
              <div className="pa-faq">
                {a.faq.map((item) => (
                  <details key={item.q} className="pa-faq-item">
                    <summary>
                      <span>{item.q}</span>
                      <span className="pa-faq-sign" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="pa-faq-answer">{withLinks(item.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pa-section pa-agent-links">
          <div className="pa-inner">
            <div className={a.guides.length > 0 ? "pa-duo" : "pa-duo pa-duo-single"}>
              {a.guides.length > 0 && (
                <section aria-labelledby="guides" className="pa-card pa-card-1">
                  <h2 id="guides" className="pa-card-title">
                    Pour aller plus loin
                  </h2>
                  <ul className="pa-link-list">
                    {a.guides.map((g) => (
                      <li key={g.href}>
                        <Link href={g.href}>{g.label}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section aria-labelledby="voisins" className="pa-card pa-card-2">
                <h2 id="voisins" className="pa-card-title">
                  Agents voisins
                </h2>
                <ul className="pa-link-list">
                  {voisins.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/agents-ia/${v.slug}`}>{v.name}</Link>
                    </li>
                  ))}
                </ul>
                <p className="pa-fam-link">
                  <Link href="/agents-ia">Retour à tous les agents</Link>
                </p>
              </section>
            </div>

            {a.cta ? <p className="pa-lead">{a.cta}</p> : null}
            <div className="pa-actions">
              <Link href="/contact" className="pa-btn pa-btn-primary">
                <span>Parler de mon projet</span>
              </Link>
            </div>
            <p className="pa-chiffrage-link">
              <Link href="/chiffrage-agent-ia?src=agents-ia">Faites chiffrer votre agent IA en 7 questions</Link>
              {" · "}
              <Link href="/audit-ia-gratuit">Réserver un audit IA gratuit</Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
