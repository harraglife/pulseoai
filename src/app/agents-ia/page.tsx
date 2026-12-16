import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AgentContactForm } from "@/components/agent-contact-form";
import { LionField } from "@/components/lion/lion-field";
import { Px, type PxName } from "@/components/lion/home/pixels";
import { AGENTS, OUTILS } from "@/lib/agents";
import { blogPosts } from "@/lib/blog-posts";
import "@/styles/lion/pages/agents-ia.css";

/** Title de la spec Semchat du 5 décembre 2026 ; description inchangée. */
const TITLE = "Agents IA pour PME : agence IA Nantes · PulseoAI";
const DESCRIPTION =
  "Agence d’agents IA : création d’agent IA sur mesure connecté à votre CRM et vos outils. Automatisez relance client, devis et emails. PME, artisans, hôtels.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/agents-ia" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.pulseoai.fr/agents-ia",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PulseoAI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/** Titre d'un article du blog, pour les liens des guides. Un slug inconnu fait échouer le build. */
const guide = (slug: string) => {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) throw new Error(`/agents-ia : guide introuvable (${slug})`);
  return { href: `/blog/${slug}`, label: post.title };
};

/** Blocs de guides sous les cartes d'agents (spec Semchat, section 5.1). */
const GUIDE_BLOCKS: { nom: string; items?: string[]; guides: { href: string; label: string }[] }[] = [
  {
    nom: "Choisir et budgéter",
    guides: [
      guide("agent-ia-vs-chatbot-difference-pme"),
      guide("combien-coute-agent-ia-pme"),
      { href: "/aides-financement-agent-ia-pays-de-la-loire", label: "Aides pour financer un agent IA en Pays de la Loire" },
      guide("agence-agents-ia-comment-choisir-prestataire"),
      guide("cout-integration-ia-pme-budget"),
      guide("agent-vocal-ia-transfert-conseiller-humain-comparer"),
    ],
  },
  {
    nom: "Métier et sectoriel",
    items: [
      "IA pour artisan : devis, planning, suivi de chantier",
      "IA pour hôtel : demandes de réservation directe et réponses aux voyageurs",
      "Agent IA pour PME et automatisation pour TPE, taillés pour votre métier",
    ],
    guides: [
      guide("agent-ia-restaurant-reservations-avis"),
      guide("agent-ia-agence-immobiliere-contacts-visites"),
      guide("agent-ia-sur-mesure-pme"),
    ],
  },
  {
    nom: "Conformité",
    guides: [
      guide("agent-ia-rgpd-ai-act-pme"),
      { href: "/agent-ia-pme-suisse", label: "Projet en Suisse ? Voir ce qu’il faut vérifier" },
    ],
  },
];

const FAQ = [
  {
    q: "Un agent IA, est-ce simplement ChatGPT branché sur mes outils ?",
    a: "Non. Un assistant attend votre message, un agent se déclenche sur un événement : une demande qui arrive, une échéance, un dossier qui change d'état. Ce qui change, ce n'est pas le modèle, c'est de connecter l'IA à son CRM, à sa messagerie et à ses outils métier, puis de lui donner le droit d'agir.",
  },
  {
    q: "Est-ce que l'agent peut se tromper ?",
    a: "Oui, comme tout système automatisé. C'est pour cette raison que l'on définit dès le cadrage ce que l'agent fait seul et ce qu'il vous soumet avant envoi. Au démarrage, les actions sensibles passent par une validation humaine ; l'agent gagne en autonomie une fois que vous êtes en confiance.",
  },
  {
    q: "Qui garde le contrôle ?",
    a: "Vous. L'agent travaille dans les outils de votre entreprise, avec les accès que vous lui donnez, et vous pouvez les retirer à tout moment. Chaque action de l'agent est réversible et le périmètre reste défini par vous.",
  },
  {
    q: "Que se passe-t-il pendant le mois de mise en place ?",
    a: "La première semaine sert au cadrage : on choisit la tâche à automatiser et on définit ce que l'agent fait seul. Viennent ensuite les accès aux outils, la construction, puis les tests sur vos vrais dossiers. Vous relisez ses premières sorties avant qu'il prenne la main.",
  },
  {
    q: "Avec quels outils un agent IA peut-il fonctionner ?",
    a: "Un agent peut se connecter aux outils que vous utilisez déjà : messagerie, agenda, tableurs, stockage de fichiers, CRM, messagerie d'équipe, base de données ou outils d'automatisation. Si l'outil expose une interface de connexion, l'intégration est envisageable.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};


/** Icône pixel de chaque carte d'agent (décorative), mêmes dessins que les cartes de la maquette lion. */
const AGENT_PX: Record<string, PxName> = {
  "agent-commercial": "commercial",
  "agent-prospection": "prospection",
  "agent-service-client": "chat",
  "agent-vocal": "vocal",
  "agent-emails": "mail",
  "agent-administratif": "doc",
  "agent-recrutement": "person",
  "assistant-dirigeant": "agenda",
};

/** Décalage d'entrée d'un bloc révélé au défilement. */
const rd = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

export default function AgentsIaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />


      <div className="ag">
        {/* ---------- 1. BANDEAU ---------- */}
        <section className="band">
          <LionField variant="band" />
          <div className="band__inner">
            <p className="eyebrow">Agence IA Nantes sur mesure, spécialisée pour les PME</p>
            <h1 className="h1">
              Recrutez votre{" "}
              <span className="kw">agent IA</span>.
            </h1>
            <p className="lead">
              Imaginez quelqu&apos;un qui ouvre vos mails avant vous. Qui
              prépare vos devis pendant que vous êtes sur le terrain. Qui
              relance vos impayés sans jamais oublier, sans jamais
              s&apos;énerver.
            </p>
            <p className="ag-punch">
              <span>
                Il ne prend pas de congés et il ne démissionne pas.
              </span>
            </p>
            <p className="txt">
              PulseoAI est une agence d’agents IA. Nous prenons en charge la
              création d’agent IA sur mesure, puis sa mise en place dans les
              outils métier de votre entreprise : messagerie, CRM, devis,
              facturation, planning.
              Notre rôle d’intégrateur IA s’arrête là où commence votre métier.
            </p>
            <div className="btns">
              <a href="#cadrer" className="btn btn--acc btn--lg">
                <span>Cadrer mon premier agent</span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- 2. CHATGPT VS AGENT ---------- */}
        <section className="sec ag-first">
          <div className="wrap is-col">
            <div className="sec__head ag-solo">
              <p className="sec__label">Assistant ou agent</p>
              <h2 className="h2" data-reveal>
                Vous avez déjà ChatGPT. Et pourtant rien n&apos;est{" "}
                <span className="kw">automatisé</span>.
              </h2>
              <p className="lead" data-reveal style={rd(80)}>
                ChatGPT répond quand on lui parle. Un agent, lui, se déclenche
                tout seul, va chercher l&apos;information dans vos outils, et
                prépare ou exécute l&apos;action. La différence n&apos;est pas
                l&apos;intelligence, c&apos;est l&apos;accès à vos données et le
                droit d&apos;agir.
              </p>
              <p className="txt" data-reveal style={rd(140)}>
                Concrètement, intégrer l’IA dans ses outils métier veut dire lui
                ouvrir les bons accès : connecter l’IA à son CRM pour qu’elle
                retrouve un historique, à la messagerie pour qu’elle lise une
                demande, à l’outil de facturation pour qu’elle sache ce qui reste
                impayé. C’est ce qui transforme un assistant en agent IA sur
                mesure, ancrée dans le quotidien de votre entreprise.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 3. DEUX EXEMPLES ---------- */}
        <section className="sec sec--flush">
          <div className="wrap">
            <div className="sec__head">
              <p className="sec__label">Sur le terrain</p>
              <h2 className="h2" data-reveal>Deux exemples concrets</h2>
            </div>

            <div className="cards is-wide">
              <article className="card ag-ex px-lit" data-reveal>
                <span className="card__ico" aria-hidden="true" data-n="01">
                  <Px name="building" />
                </span>
                <h3>L&apos;hôtelier</h3>
                <p>
                  Chaque semaine, des demandes de réservation directe arrivent
                  par email. L&apos;agent les lit, vérifie les disponibilités,
                  prépare une réponse personnalisée avec les tarifs et le lien
                  de réservation. L&apos;hôtelier relit et valide en un clic.
                  Les demandes ne dorment plus 48 heures dans une boîte mail.
                </p>
              </article>

              <article className="card ag-ex px-lit" data-reveal style={rd(70)}>
                <span className="card__ico" aria-hidden="true" data-n="02">
                  <Px name="pencil" />
                </span>
                <h3>L&apos;artisan</h3>
                <p>
                  Les demandes de devis arrivent par téléphone, formulaire et
                  messages. L&apos;agent les centralise, pose les questions
                  manquantes, structure le besoin et prépare un brouillon de
                  devis. L&apos;artisan arrive le soir sur un dossier déjà monté
                  au lieu d&apos;une pile de notes.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- 3 bis. FAMILLES D'AGENTS ---------- */}
        <section className="sec sec--flush">
          <div className="wrap">
            <div className="sec__head">
              <p className="sec__label">Les agents · 08</p>
              <h2 className="h2" data-reveal>
                Un agent pour chaque partie de votre activité
              </h2>
            </div>

            {/* une carte par agent, lien sur le nom vers sa page (il couvre toute la carte) */}
            <div className="cards is-wide ag-agents">
              {AGENTS.map((agent, i) => (
                <article
                  key={agent.slug}
                  className="card card--link ag-agent px-lit"
                  data-reveal
                  style={rd((i % 2) * 70)}
                >
                  <span className="card__ico" aria-hidden="true" data-n={String(i + 1).padStart(2, "0")}>
                    <Px name={AGENT_PX[agent.slug] ?? "robot"} />
                  </span>
                  <h3>
                    <Link href={`/agents-ia/${agent.slug}`}>
                      <span>{agent.name}</span>
                    </Link>
                  </h3>
                  {agent.cardItems && (
                    <ul className="bul">
                      {agent.cardItems.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  )}
                  {agent.cardText && <p>{agent.cardText}</p>}
                  {agent.cardGuide && (
                    <p className="ag-agent__guide">
                      <Link href={agent.cardGuide.href} className="more">{agent.cardGuide.label}</Link>
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="is-col ag-after">
              <p className="txt" data-reveal>
                Vous hésitez entre un agent et un recrutement ?{" "}
                <Link href="/blog/agent-ia-ou-embauche-pme" className="ul">agent IA ou embauche : comment décider</Link>.
              </p>
            </div>

            {/* guides pour choisir, par secteur et sur la conformité */}
            <div className="is-wide ag-guides">
              {GUIDE_BLOCKS.map((bloc) => (
                <article key={bloc.nom} className="ag-guide" data-reveal>
                  <h3 className="ag-guide__t">
                    <span>{bloc.nom}</span>
                  </h3>
                  <div>
                    {bloc.items && (
                      <ul className="bul ag-guide__items">
                        {bloc.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    )}
                    <ul className="ag-links">
                      {bloc.guides.map((g) => (
                        <li key={g.href}>
                          <Link href={g.href}>{g.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 4. OUTILS COMPATIBLES ---------- */}
        <section className="sec sec--flush">
          <div className="wrap">
            <div className="sec__head">
              <p className="sec__label">Outils connectés</p>
              <h2 className="h2" data-reveal>
                Les <span className="kw">outils</span> que
                votre agent peut brancher
              </h2>
              <p className="lead" data-reveal style={rd(80)}>
                Un agent se connecte aux outils qui exposent une interface de
                connexion (API). La liste n&apos;est pas exhaustive.
              </p>
            </div>

            <div className="is-wide" data-reveal>
              <div className="tbl-wrap">
                <table className="tbl ag-tbl">
                  <thead>
                    <tr>
                      <th scope="col">Domaine</th>
                      <th scope="col">Outils</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OUTILS.map((o) => (
                      <tr key={o.domaine}>
                        <th scope="row">{o.domaine}</th>
                        <td>{o.outils}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="is-col ag-after">
              <p>
                <Link href="/agents-ia/outils-connectes" className="more">Voir comment chaque outil change votre journée</Link>
              </p>
              <p className="small">
                Un agent IA se connecte aux outils que votre entreprise utilise
                déjà, via leurs interfaces de connexion publiques. Les noms cités sont ceux
                de leurs éditeurs respectifs.
              </p>
              <p className="small">
                Vous hésitez sur la tâche à confier en premier ?{" "}
                <Link href="/blog/premier-agent-ia-quelle-tache-confier" className="ul">
                  Comparer les quatre premières tâches
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 5. METHODE ---------- */}
        <section className="sec surface-light" data-surface="light">
          <div className="wrap is-col">
            <div className="sec__head">
              <p className="sec__label">Méthode · 4 étapes</p>
              <h2 className="h2" data-reveal>
                Installation, puis{" "}
                <span className="kw">maintenance incluse</span>
              </h2>
            </div>

            <div className="ag-steps">
              <article className="ag-step" data-reveal>
                <span className="ag-step__n">01</span>
                <h3>Vous nous contactez</h3>
                <p>
                  On échange sur votre quotidien et ce qui vous fait perdre du
                  temps.
                </p>
              </article>

              <article className="ag-step" data-reveal>
                <span className="ag-step__n">02</span>
                <h3>On cadre le projet</h3>
                <p>
                  On identifie le bon premier cas, celui qui a le plus
                  d&apos;impact et le moins de risque. On définit ce que
                  l&apos;agent fait seul et ce qu&apos;il vous soumet.
                </p>
              </article>

              <article className="ag-step" data-reveal>
                <span className="ag-step__n">03</span>
                <h3>Nous construisons et livrons</h3>
                <p>
                  Comptez environ un mois entre le premier échange et un agent
                  qui tourne dans vos outils. Ce mois sert à connecter les accès,
                  construire l’agent, puis le tester sur vos vrais dossiers. Vous
                  relisez ses premières sorties et on ajuste avant de lui laisser
                  la main.
                </p>
              </article>

              <article className="ag-step" data-reveal>
                <span className="ag-step__n">04</span>
                <h3>Nous restons là</h3>
                <p>
                  Un abonnement mensuel couvre la maintenance, les mises à jour
                  et les modifications au fil du temps. Son montant dépend de
                  l&apos;agent et de ce qu&apos;il prend en charge. Un agent vit
                  avec votre entreprise, il évolue avec elle.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- 5 bis. LIMITES ---------- */}
        <section className="sec">
          <div className="wrap">
            <div className="sec__head">
              <p className="sec__label">En toute franchise</p>
              <h2 className="h2" data-reveal>
                Ce qu’un agent IA{" "}
                <span className="kw">ne fait pas</span>
              </h2>
              <p className="lead" data-reveal style={rd(80)}>
                Un agent IA sur mesure n’a d’intérêt que si vous savez aussi
                où il s’arrête. Voici ce que nous ne promettons pas.
              </p>
            </div>

            <div className="cards is-wide">
              <article className="card ag-limit px-lit" data-reveal>
                <span className="card__ico" aria-hidden="true">
                  <Px name="cross" />
                </span>
                <h3>Il ne décide pas à votre place</h3>
                <p>
                  Un agent prépare, trie, rédige et relance. Il ne fixe pas vos
                  prix, ne choisit pas vos clients et n’engage pas votre
                  entreprise. Sur un envoi client, un devis ou un paiement, il
                  soumet et vous validez. L’autonomie se gagne cas par cas, une
                  fois que vous avez vu comment il travaille.
                </p>
              </article>

              <article className="card ag-limit px-lit" data-reveal style={rd(70)}>
                <span className="card__ico" aria-hidden="true">
                  <Px name="cross" />
                </span>
                <h3>Il ne répare pas une organisation floue</h3>
                <p>
                  Pour automatiser les tâches administratives, encore faut-il que
                  l’information existe quelque part. Si les devis vivent sur des
                  bouts de papier et que rien n’est tracé, l’agent n’a rien à
                  lire. Dans ce cas, on commence par remettre les données au bon
                  endroit, pas par installer un agent.
                </p>
              </article>
            </div>

            <div className="is-col ag-after">
              <p className="txt" data-reveal>
                Ce n’est pas non plus le bon moment si votre entreprise change de
                modèle dans les semaines qui viennent, ou si la tâche visée ne revient pas chaque semaine. Un agent se rentabilise sur ce qui se répète et
                vous fait perdre du temps chaque semaine.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 6 bis. FORMULAIRE COURT ---------- */}
        <section className="sec sec--flush ag-cadrer" id="cadrer">
          <div className="wrap is-col">
            <div className="sec__head">
              <p className="sec__label">Cadrage</p>
              <h2 className="h2" data-reveal>Parlons de votre premier agent.</h2>
              <p className="lead" data-reveal style={rd(80)}>
                Dites-nous ce qui vous prend du temps. Nous vous répondons sous 48 h
                maximum, souvent plus vite.
              </p>
            </div>

            <div className="ag-form">
              <AgentContactForm />
            </div>
            <div className="ag-after">
              <p className="small">
                Vous voulez d’abord savoir ce qui fera varier le coût ?{" "}
                <Link href="/chiffrage-agent-ia?src=agents-ia" className="ul">Faites chiffrer votre agent IA en 7 questions</Link>.
              </p>
              <p className="small">
                Vous hésitez encore sur la tâche à confier ?{" "}
                <Link href="/audit-ia-gratuit" className="ul">Réservez un audit IA gratuit</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 6. FAQ ---------- */}
        <section className="sec surface-light" data-surface="light">
          <div className="wrap is-col">
            <div className="sec__head">
              <p className="sec__label">FAQ</p>
              <h2 className="h2" data-reveal>Questions fréquentes sur les agents IA</h2>
            </div>

            <div className="faq__list" data-reveal style={rd(80)}>
              {FAQ.map((item) => (
                <details key={item.q} className="faq__item">
                  <summary className="faq__q">
                    <span>{item.q}</span>
                    <span className="faq__ic" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="faq__a">{item.a}</p>
                </details>
              ))}
            </div>

            <div className="ag-after">
              <p className="small">
                Pour aller plus loin, lisez notre guide{" "}
                <Link href="/blog/comment-utiliser-ia-entreprise" className="ul">
                  comment utiliser l’IA dans son entreprise
                </Link>
                , notre comparatif{" "}
                <Link href="/blog/outils-ia-pme" className="ul">quels outils IA pour une PME</Link> et notre article sur{" "}
                <Link href="/blog/dots-openai-agents-ia-pme" className="ul">ce que les agents Dots d’OpenAI changent pour une PME</Link>.
              </p>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
