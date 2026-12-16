import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { LionField } from "@/components/lion/lion-field";
import { AGENTS, START_COMMON, getAgent } from "@/lib/agents";
import "@/styles/lion/pages/agents-ia.css";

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
      <Link key={i} href={m[2]} className="ul">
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

      <div className="ag">
        <section className="band">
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
                <li>
                  <Link href="/agents-ia">Agents IA</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight />
                </li>
                <li>{a.name}</li>
              </ol>
            </nav>

            <h1 className="h1">{a.h1}</h1>
            <p className="lead">{withLinks(a.intro)}</p>
          </div>
        </section>

        <section className="sec ag-body">
          <div className="wrap is-col ag-article">
            {a.sections.map((section, i) => (
              <div key={section.title} className="ag-block" data-reveal>
                <h2>{section.title}</h2>
                <p>{withLinks(section.text)}</p>
                {section.subsections?.map((sub) => (
                  <div key={sub.title} className="ag-sub">
                    <h3>{sub.title}</h3>
                    <p>{withLinks(sub.text)}</p>
                  </div>
                ))}
                {section.bullets?.length ? (
                  <ul className="bul">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{withLinks(bullet)}</li>
                    ))}
                  </ul>
                ) : null}
                {i === 0 && a.firstTaskLink ? (
                  <p>
                    <Link href="/blog/premier-agent-ia-quelle-tache-confier" className="ul">
                      Pour choisir votre premier agent, comparez les quatre premières tâches
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
            ))}

            <div className="ag-block" data-reveal>
              <h2>Comment on démarre</h2>
              <p>
                {START_COMMON} {withLinks(a.start)}
              </p>
            </div>

            <div className="ag-block" data-reveal>
              <h2>Questions fréquentes</h2>
              <div className="faq__list">
                {a.faq.map((item) => (
                  <details key={item.q} className="faq__item">
                    <summary className="faq__q">
                      <span>{item.q}</span>
                      <span className="faq__ic" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="faq__a">{withLinks(item.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec surface-light" data-surface="light">
          <div className="wrap">
            <div className={a.guides.length > 0 ? "cards is-wide ag-next" : "cards cards--one is-col ag-next"}>
              {a.guides.length > 0 && (
                <section aria-labelledby="guides" className="card card--flat" data-reveal>
                  <h2 id="guides" className="card__t">
                    Pour aller plus loin
                  </h2>
                  <ul className="ag-links">
                    {a.guides.map((g) => (
                      <li key={g.href}>
                        <Link href={g.href}>{g.label}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section aria-labelledby="voisins" className="card card--flat" data-reveal>
                <h2 id="voisins" className="card__t">
                  Agents voisins
                </h2>
                <ul className="ag-links">
                  {voisins.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/agents-ia/${v.slug}`}>{v.name}</Link>
                    </li>
                  ))}
                </ul>
                <p className="ag-back">
                  <Link href="/agents-ia" className="more">Retour à tous les agents</Link>
                </p>
              </section>
            </div>

            <div className="is-col ag-cta" data-reveal>
              {a.cta ? <p className="lead">{a.cta}</p> : null}
              <div className="btns">
                <Link href="/contact" className="btn btn--acc btn--lg">
                  <span>Parler de mon projet</span>
                </Link>
              </div>
              <p className="small">
                <Link href="/chiffrage-agent-ia?src=agents-ia" className="ul">Faites chiffrer votre agent IA en 7 questions</Link>
                {" · "}
                <Link href="/audit-ia-gratuit" className="ul">Réserver un audit IA gratuit</Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
