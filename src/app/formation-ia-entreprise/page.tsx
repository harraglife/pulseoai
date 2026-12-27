import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { LionField } from "@/components/lion/lion-field";
import { getFormation } from "@/lib/formations";
import "@/styles/lion/pages/offres.css";

/** Page « Formation IA en entreprise ». Tous les textes sont dans src/lib/formations.ts. */
const F = getFormation("formation-ia-entreprise");
const URL_PAGE = `https://www.pulseoai.fr/${F.slug}`;

export const metadata: Metadata = {
  title: { absolute: F.title },
  description: F.description,
  alternates: { canonical: `/${F.slug}` },
  robots: { index: true, follow: true },
  openGraph: {
    title: F.title,
    description: F.description,
    url: URL_PAGE,
    siteName: "PulseoAI",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: F.title,
    description: F.description,
    images: ["/og-image.png"],
  },
};

/** Rend les liens écrits [libellé](/chemin). */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.pulseoai.fr" },
        { "@type": "ListItem", position: 2, name: F.name, item: URL_PAGE },
      ],
    },
    {
      "@type": "Service",
      "@id": `${URL_PAGE}#service`,
      name: F.name,
      serviceType: "Formation à l’intelligence artificielle en entreprise",
      description: F.description,
      url: URL_PAGE,
      provider: { "@id": "https://www.pulseoai.fr/#organization" },
      areaServed: ["Nantes", "Loire-Atlantique", "France"],
    },
    {
      "@type": "FAQPage",
      mainEntity: F.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: plain(item.a) },
      })),
    },
  ],
};

export default function FormationIaEntreprisePage() {
  // Début du titre en bleu ; si le titre ne commence plus par ces mots, il s'affiche en entier, sans bleu.
  const accent = F.h1.startsWith(F.h1Accent) ? F.h1Accent : "";

  return (
    <div className="pg-of">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="band">
        <LionField variant="band" />
        <div className="band__inner pg-of__hero">
          <div className="pg-of__hero-txt">
            <nav aria-label="Fil d'Ariane" className="crumb">
              <ol>
                <li>
                  <Link href="/">Accueil</Link>
                </li>
                <li aria-hidden>
                  <ChevronRight />
                </li>
                <li>{F.name}</li>
              </ol>
            </nav>

            <h1 className="h1">
              {accent && <span className="kw">{accent}</span>}
              {F.h1.slice(accent.length)}
            </h1>
            <p className="lead">{F.intro}</p>
            <div className="pg-of__fund">
              <p className="pg-of__fund-t">{F.funding.title}</p>
              <p className="pg-of__fund-p">
                {F.funding.text}{" "}
                <a href="#financement">{F.funding.link}</a>
              </p>
            </div>
            <p className="txt">{F.formIntro}</p>
          </div>

          <div id="parler" className="pg-of__hero-form">
            <ContactForm sujet={F.name} source="formation" question={F.formQuestion} exemple={F.formExample} />
          </div>
        </div>
      </section>

      <section className="pg-of__body">
        <div className="wrap is-col">
          <div className="pg-of__block">
            <h2 className="h2" data-reveal>{F.factsTitle}</h2>
            <div className="tbl-wrap pg-of__tbl">
              <table className="tbl">
                <tbody>
                  {F.facts.map((fact) => (
                    <tr key={fact.label}>
                      <th scope="row">{fact.label}</th>
                      <td>{fact.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {F.sections.map((s) => (
            <div key={s.title} id={s.id} className="pg-of__block">
              <h2 className="h2" data-reveal>{s.title}</h2>
              {s.text && <p className="txt">{withLinks(s.text)}</p>}
              {s.subsections?.map((sub) => (
                <div key={sub.title} className="pg-of__sub">
                  <h3 className="pg-of__h3">{sub.title}</h3>
                  {sub.prompt && (
                    <div className="pg-of__prompt">
                      <p className="pg-of__prompt-l">Vous demandez</p>
                      <p>« {sub.prompt} »</p>
                    </div>
                  )}
                  <p className="txt">{withLinks(sub.text)}</p>
                </div>
              ))}
              {s.after && <p className="txt">{withLinks(s.after)}</p>}
            </div>
          ))}

          <div className="pg-of__block pg-of__faq" data-surface="light">
            <h2 className="h2" data-reveal>Questions fréquentes</h2>
            <div className="faq__list">
              {F.faq.map((item) => (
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

      <section className="pg-of__end">
        <div className="wrap pg-of__end-head">
          <h2 className="h2" data-reveal>{F.ctaTitle}</h2>
          <p className="lead">{F.ctaText}</p>
          <div className="btns">
            <a href="#parler" className="btn btn--acc btn--lg">
              <span>Parler de ma formation</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
