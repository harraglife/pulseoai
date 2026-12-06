import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AgentContactForm } from "@/components/agent-contact-form";
import { AGENTS, OUTILS } from "@/lib/agents";
import { blogPosts } from "@/lib/blog-posts";
import "@/styles/pages/agents-ia.css";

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
const GUIDE_BLOCKS: { nom: string; cls: string; items?: string[]; guides: { href: string; label: string }[] }[] = [
  {
    nom: "Choisir et budgéter",
    cls: "pa-f2",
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
    cls: "pa-f7",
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
    cls: "pa-f4",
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


export default function AgentsIaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />


      <div className="pa">
        {/* ---------- 1. HERO ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <p className="pa-eyebrow">Agence IA Nantes sur mesure, spécialisée pour les PME</p>
            <h1 className="pa-h1">
              Recrutez votre{" "}
              <span className="pa-mark pa-mark-peche">agent IA</span>.
            </h1>
            <p className="pa-hook">
              Imaginez quelqu&apos;un qui ouvre vos mails avant vous. Qui
              prépare vos devis pendant que vous êtes sur le terrain. Qui
              relance vos impayés sans jamais oublier, sans jamais
              s&apos;énerver.
            </p>
            <p className="pa-hook-punch">
              <span className="pa-mark pa-mark-jaune">
                Il ne prend pas de congés et il ne démissionne pas.
              </span>
            </p>
            <Image
              sizes="(max-width: 767px) 200px, 420px"
              src="/illustrations/VHl73R9s.png"
              alt="Mascotte lion qui présente les agents IA"
              width={1536}
              height={1536}
              priority
              className="pa-lion pa-lion-hero"
            />
            <p className="pa-text">
              PulseoAI est une agence d’agents IA. Nous prenons en charge la
              création d’agent IA sur mesure, puis sa mise en place dans les
              outils métier de votre entreprise : messagerie, CRM, devis,
              facturation, planning.
              Notre rôle d’intégrateur IA s’arrête là où commence votre métier.
            </p>
            <div className="pa-actions">
              <a href="#cadrer" className="pa-btn pa-btn-primary">
                <span>Cadrer mon premier agent</span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- 2. CHATGPT VS AGENT ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <div className="pa-with-lion">
              <Image
                sizes="(max-width: 767px) 200px, 420px"
                src="/illustrations/xyEexm52.png"
                alt="Mascotte lion pensive"
                width={1536}
                height={1536}
                loading="lazy"
                className="pa-lion pa-lion-mid"
              />
              <h2 className="pa-h2">
                Vous avez déjà ChatGPT. Et pourtant rien n&apos;est{" "}
                <span className="pa-mark pa-mark-vert">automatisé</span>.
              </h2>
            </div>
            <p className="pa-text">
              ChatGPT répond quand on lui parle. Un agent, lui, se déclenche
              tout seul, va chercher l&apos;information dans vos outils, et
              prépare ou exécute l&apos;action. La différence n&apos;est pas
              l&apos;intelligence, c&apos;est l&apos;accès à vos données et le
              droit d&apos;agir.
            </p>
            <p className="pa-text">
              Concrètement, intégrer l’IA dans ses outils métier veut dire lui
              ouvrir les bons accès : connecter l’IA à son CRM pour qu’elle
              retrouve un historique, à la messagerie pour qu’elle lise une
              demande, à l’outil de facturation pour qu’elle sache ce qui reste
              impayé. C’est ce qui transforme un assistant en agent IA sur
              mesure, ancrée dans le quotidien de votre entreprise.
            </p>
          </div>
        </section>

        {/* ---------- 3. DEUX EXEMPLES ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <h2 className="pa-h2">Deux exemples concrets</h2>

            <div className="pa-duo">
              <article className="pa-card pa-card-1">
                <h3 className="pa-card-title">L&apos;hôtelier</h3>
                <p className="pa-card-text">
                  Chaque semaine, des demandes de réservation directe arrivent
                  par email. L&apos;agent les lit, vérifie les disponibilités,
                  prépare une réponse personnalisée avec les tarifs et le lien
                  de réservation. L&apos;hôtelier relit et valide en un clic.
                  Les demandes ne dorment plus 48 heures dans une boîte mail.
                </p>
              </article>

              <article className="pa-card pa-card-2">
                <h3 className="pa-card-title">L&apos;artisan</h3>
                <p className="pa-card-text">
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
        <section className="pa-section">
          <div className="pa-inner">
            <div className="pa-with-lion pa-with-lion-right">
              <Image
                sizes="(max-width: 767px) 200px, 420px"
                src="/illustrations/q0BWcbVt.png"
                alt="Mascotte lion présentant les familles d'agents"
                width={1536}
                height={1536}
                loading="lazy"
                className="pa-lion pa-lion-mid"
              />
              <h2 className="pa-h2">
                Un agent pour chaque partie de votre activité
              </h2>
            </div>
          </div>

          {/* une carte par agent, lien sur le nom vers sa page */}
          <div className="pa-fams">
            {AGENTS.map((agent, i) => (
              <article key={agent.slug} className={`pa-fam pa-f${(i % 8) + 1}`}>
                <h3 className="pa-fam-title">
                  <Link href={`/agents-ia/${agent.slug}`}>
                    <span className="pa-fam-mark">{agent.name}</span>
                  </Link>
                </h3>
                {agent.cardItems && (
                  <ul className="pa-fam-list">
                    {agent.cardItems.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                {agent.cardText && <p className="pa-fam-text">{agent.cardText}</p>}
                {agent.cardGuide && (
                  <p className="pa-fam-link">
                    <Link href={agent.cardGuide.href}>{agent.cardGuide.label}</Link>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="pa-inner">
            <p className="pa-note">
              Vous hésitez entre un agent et un recrutement ?{" "}
              <Link href="/blog/agent-ia-ou-embauche-pme">agent IA ou embauche : comment décider</Link>.
            </p>
          </div>

          {/* guides pour choisir, par secteur et sur la conformité */}
          <div className="pa-fams pa-fams-guides">
            {GUIDE_BLOCKS.map((bloc) => (
              <article key={bloc.nom} className={`pa-fam ${bloc.cls}`}>
                <h3 className="pa-fam-title">
                  <span className="pa-fam-mark">{bloc.nom}</span>
                </h3>
                {bloc.items && (
                  <ul className="pa-fam-list">
                    {bloc.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                <ul className="pa-link-list">
                  {bloc.guides.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href}>{g.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 4. OUTILS COMPATIBLES ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <h2 className="pa-h2">
              Les <span className="pa-mark pa-mark-jaune">outils</span> que
              votre agent peut brancher
            </h2>
            <p className="pa-text">
              Un agent se connecte aux outils qui exposent une interface de
              connexion (API). La liste n&apos;est pas exhaustive.
            </p>
          </div>

          <div className="pa-tools-wrap">
            <table className="pa-tools">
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

          <div className="pa-inner">
            <p className="pa-chiffrage-link">
              <Link href="/agents-ia/outils-connectes">Voir comment chaque outil change votre journée</Link>
            </p>
            <p className="pa-note">
              Un agent IA se connecte aux outils que votre entreprise utilise
              déjà, via leurs interfaces de connexion publiques. Les noms cités sont ceux
              de leurs éditeurs respectifs.
            </p>
            <p className="pa-note">
              Vous hésitez sur la tâche à confier en premier ?{" "}
              <Link href="/blog/premier-agent-ia-quelle-tache-confier">
                Comparer les quatre premières tâches
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ---------- 5. METHODE ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <h2 className="pa-h2">
              Installation, puis{" "}
              <span className="pa-mark pa-mark-bleu">maintenance incluse</span>
            </h2>

            <div className="pa-steps">
              <article className="pa-step pa-s1">
                <span className="pa-step-num">01</span>
                <h3 className="pa-step-title">Vous nous contactez</h3>
                <p className="pa-step-text">
                  On échange sur votre quotidien et ce qui vous fait perdre du
                  temps.
                </p>
              </article>

              <article className="pa-step pa-s2">
                <span className="pa-step-num">02</span>
                <h3 className="pa-step-title">On cadre le projet</h3>
                <p className="pa-step-text">
                  On identifie le bon premier cas, celui qui a le plus
                  d&apos;impact et le moins de risque. On définit ce que
                  l&apos;agent fait seul et ce qu&apos;il vous soumet.
                </p>
              </article>

              <article className="pa-step pa-s3">
                <span className="pa-step-num">03</span>
                <h3 className="pa-step-title">Nous construisons et livrons</h3>
                <p className="pa-step-text">
                  Comptez environ un mois entre le premier échange et un agent
                  qui tourne dans vos outils. Ce mois sert à connecter les accès,
                  construire l’agent, puis le tester sur vos vrais dossiers. Vous
                  relisez ses premières sorties et on ajuste avant de lui laisser
                  la main.
                </p>
              </article>

              <article className="pa-step pa-s4">
                <span className="pa-step-num">04</span>
                <h3 className="pa-step-title">Nous restons là</h3>
                <p className="pa-step-text">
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
        <section className="pa-section">
          <div className="pa-inner">
            <h2 className="pa-h2">
              Ce qu’un agent IA{" "}
              <span className="pa-mark pa-mark-vert">ne fait pas</span>
            </h2>
            <p className="pa-text">
              Un agent IA sur mesure n’a d’intérêt que si vous savez aussi
              où il s’arrête. Voici ce que nous ne promettons pas.
            </p>

            <div className="pa-duo">
              <article className="pa-card pa-card-1">
                <h3 className="pa-card-title">Il ne décide pas à votre place</h3>
                <p className="pa-card-text">
                  Un agent prépare, trie, rédige et relance. Il ne fixe pas vos
                  prix, ne choisit pas vos clients et n’engage pas votre
                  entreprise. Sur un envoi client, un devis ou un paiement, il
                  soumet et vous validez. L’autonomie se gagne cas par cas, une
                  fois que vous avez vu comment il travaille.
                </p>
              </article>

              <article className="pa-card pa-card-2">
                <h3 className="pa-card-title">Il ne répare pas une organisation floue</h3>
                <p className="pa-card-text">
                  Pour automatiser les tâches administratives, encore faut-il que
                  l’information existe quelque part. Si les devis vivent sur des
                  bouts de papier et que rien n’est tracé, l’agent n’a rien à
                  lire. Dans ce cas, on commence par remettre les données au bon
                  endroit, pas par installer un agent.
                </p>
              </article>
            </div>

            <p className="pa-text">
              Ce n’est pas non plus le bon moment si votre entreprise change de
              modèle dans les semaines qui viennent, ou si la tâche visée ne revient pas chaque semaine. Un agent se rentabilise sur ce qui se répète et
              vous fait perdre du temps chaque semaine.
            </p>
          </div>
        </section>

        {/* ---------- 6 bis. FORMULAIRE COURT ---------- */}
        <section className="pa-section" id="cadrer">
          <div className="pa-inner">
            <div className="pa-with-lion">
              <Image
                sizes="(max-width: 767px) 200px, 420px"
                src="/illustrations/g3p2LNK1.png"
                alt="Mascotte lion qui invite à échanger"
                width={1536}
                height={1536}
                loading="lazy"
                className="pa-lion pa-lion-mid"
              />
              <h2 className="pa-h2">Parlons de votre premier agent.</h2>
            </div>
            <p className="pa-lead">
              Dites-nous ce qui vous prend du temps. Nous vous répondons sous 48 h
              maximum, souvent plus vite.
            </p>

            <AgentContactForm />
            <p className="pa-chiffrage-link">
              Vous voulez d’abord savoir ce qui fera varier le coût ?{" "}
              <Link href="/chiffrage-agent-ia?src=agents-ia">Faites chiffrer votre agent IA en 7 questions</Link>.
            </p>
            <p className="pa-chiffrage-link">
              Vous hésitez encore sur la tâche à confier ?{" "}
              <Link href="/audit-ia-gratuit">Réservez un audit IA gratuit</Link>.
            </p>
          </div>
        </section>

        {/* ---------- 6. FAQ ---------- */}
        <section className="pa-section">
          <div className="pa-inner">
            <h2 className="pa-h2">Questions fréquentes sur les agents IA</h2>

            <div className="pa-faq">
              {FAQ.map((item) => (
                <details key={item.q} className="pa-faq-item">
                  <summary>
                    <span>{item.q}</span>
                    <span className="pa-faq-sign" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="pa-faq-answer">{item.a}</p>
                </details>
              ))}
            </div>

            <p className="pa-note">
              Pour aller plus loin, lisez notre guide{" "}
              <Link href="/blog/comment-utiliser-ia-entreprise">
                comment utiliser l’IA dans son entreprise
              </Link>
              , notre comparatif{" "}
              <Link href="/blog/outils-ia-pme">quels outils IA pour une PME</Link> et notre article sur{" "}
              <Link href="/blog/dots-openai-agents-ia-pme">ce que les agents Dots d’OpenAI changent pour une PME</Link>.
            </p>
          </div>
        </section>

      </div>
    </>
  );
}
