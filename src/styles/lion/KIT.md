# Kit lion : mode d'emploi pour les pages

Socle de la refonte « lion » (teinte papier). Tout ce qui est ici est déjà chargé sur toutes les pages par `src/app/globals.css` : **n'importe rien de plus** pour l'utiliser. Ton CSS de page (`src/styles/lion/pages/<page>.css`) s'importe dans ta page et ne fait qu'ajuster ce qui est propre à ta page.

Règle d'or : on ne change que des `className`, des enveloppes `div`/`span` sans texte et du CSS. Aucun texte, titre, lien, image ou JSON-LD ne bouge (voir `refonte-controle/BRIEF-COMMUN.md`).

## 1. Fichiers et couches

| Fichier | Contenu |
|---|---|
| `tokens.css` | jetons de la maquette, teinte papier, sur `:root` |
| `base.css` | reset (`@layer base`) et classes génériques (`@layer components`) |
| `nav.css`, `footer.css`, `cta-flottant.css`, `field.css` | navigation, pied de page, bouton flottant, champ de lettres (socle) |

Les classes du socle sont dans `@layer components` : un utilitaire Tailwind (`mt-8`) ou ton CSS de page (sans couche) passent devant sans `!important`. N'écris jamais de règle sur des balises nues hors de ta page (`h2 { … }`) : préfixe toujours par ta classe racine (`.fq h2`).

Tailwind reste chargé (utilitaires de mise en page), mais **les alias de couleur de l'ancienne charte (`navy`, `cyan`, `cyan-dark`, `gray-light`) sont retirés** : une page ne dépend d'aucune classe de couleur Tailwind ni de `--p-*`, `th-*`, `pa-btn*`. Le code mort de l'ancien style (articles en 410, composants inutilisés) est exclu du balayage Tailwind (`@source not` dans `globals.css`) : si tu réutilises un de ces fichiers, retire sa ligne.

## 2. Jetons (`var(--…)`)

- Fonds : `--base` #f3efe6 (papier, fond de page), `--base-2` #ebe5d7 (panneau soutenu), `--deep` #efeadf (pied de page), `--sheet` #fbf9f4 (section claire), `--sheet-2` #fff, `--cream` #e9e2d3 (FAQ).
- Encre : `--ink` #15171f, `--ink-hi` #000 (titres), `--ink-2` (.86, texte courant fort), `--ink-3` (.76, texte secondaire), `--ink-4` (.64, mentions, numéros), `--on-ink` (texte sur fond encre). Sur section claire : `--pine`, `--pine-2`, `--pine-3`, `--pine-line`.
- Lignes : `--line` (.11), `--line-2` (.2). Carte translucide : `--card`.
- Accent (bleu du logo) : `--cyan` #2547d0, `--acc-light` (même bleu), `--on-acc` #fff, `--glow`/`--indigo` #4e60fa, `--violet` #5630c6. Versions RVB pour les transparences : `--ink-rgb`, `--acc-rgb`, `--accl-rgb`, `--pine-rgb`, `--base-rgb`, `--sheet-rgb`, `--deep-rgb`, `--vio-rgb`, `--glow-rgb`, `--nav-rgb` → `rgba(var(--acc-rgb), .12)`.
- Polices : `--f-display` General Sans 500 (titres), `--f-body` Geist (texte), `--f-mono` Geist Mono (libellés, numéros), `--f-pixel` Geist Pixel (mots-clés, chiffres).
- Mouvement : `--ease`, `--ease-out`, `--ease-io`, `--ease-drawer`.
- Mise en page : `--nav-h` (64, 56 sous 768), `--gut` (24, 40 dès 1200), `--col` (680 téléphone, **560** dès 768 : colonne de lecture), `--wide` (920, **720** dès 768 : cartes et grilles), `--wrap` 1120, `--prose` 680 (articles), `--sec-y` (184 / 150 sous 980 / 118 sous 768), `--r` 8, `--r-card` 12, `--cta-h` (68 sous 1280 : barre d'appel).

## 3. Tailles cibles

| | Téléphone 390 | Tablette 820 | Ordinateur 1440 |
|---|---|---|---|
| `.h1` (page intérieure) | 35 px | 40 px | 53 px |
| `.h1--long` (article) | 31 px | 34 px | 43 px |
| `.h1--hero` (accueil seulement) | 41 px | 47 px | 64 px |
| `.h2` | 33 px | 31 px | 40 px |
| `.h3` | 22 px | 23 px | 27 px |
| `.lead` | 17 px | 15,5 px | 15,5 px |
| `.lead` dans `.band__inner` | 17 px | 17 px | 17 px |
| `.txt` | 17 px | 14,5 px | 14,5 px |
| `.prose` | 16,5 px | 17 px | 17 px |
| texte de carte `.card p` | 15,5 px | 13,5 px | 13,5 px |

Dès 768 px, la maquette v5 lit la page « comme un fil » : titres grands, textes et cartes compacts, colonne de 560 px. Ne compense pas en grossissant le texte (sauf `.prose`, déjà à 17 px).

## 4. Patrons

### Bandeau de tête (toutes les pages intérieures)

```tsx
import { LionField } from "@/components/lion/lion-field";

<section className="band">
  <LionField variant="band" />
  <div className="band__inner">
    <nav aria-label="Fil d'Ariane" className="crumb">
      <ol>
        <li><Link href="/">Accueil</Link></li>
        <li aria-hidden><ChevronRight /></li>   {/* garde les séparateurs existants */}
        <li>FAQ</li>
      </ol>
    </nav>
    <h1 className="h1">Questions fréquentes sur les <span className="kw">agents IA</span> pour PME</h1>
    <p className="lead">…intro existante…</p>
    <div className="btns">…boutons existants…</div>
  </div>
</section>
```

- `.band` remonte sous la navigation fixe (marge négative intégrée) : il doit être **le premier bloc** de la page. Le `<main>` a déjà `padding-top: var(--nav-h)`, une page sans bandeau ne passe donc jamais sous la barre.
- Alignement : `.band__inner` est calé sur la colonne large (`--wide`). Si le bloc qui suit le bandeau ouvre sur la colonne de lecture (`.wrap.is-col` en premier enfant, ou `.wrap` > `.sec__head`) ou sur la prose (`.wrap` > `.prose`), le fil d'Ariane, le H1 et l'intro partent automatiquement du bord gauche de cette colonne (le H1 garde la place jusqu'au bord droit de la colonne large). Rien à faire dans ta page.
- `<LionField variant="band" />` : vivant d'office (lumière qui balaie, loupe sous la souris ou le doigt, réaction au défilement, grain qui frémit), s'efface en fondu vers le papier en bas du bandeau, garde dégagées les lignes de texte de `.band__inner`. `aria-hidden`, aucun texte DOM, figé en mouvement réduit, en pause hors écran.
- Le mot-clé d'un titre existant (ancien `span` surligné) devient `<span className="kw">`. Ne crée pas de `span.kw` autour d'un mot qui n'était pas mis en valeur.
- `.band__meta` : ligne de métadonnées existante (date, temps de lecture) en mono.
- Titre très long (articles) : `className="h1 h1--long"`.

### Section type

```tsx
<section className="sec" aria-labelledby="t-x">
  <div className="wrap">
    <div className="sec__head">
      <div className="sec__label" data-n="Le constat" aria-hidden="true" />   {/* étiquette décorative, texte en CSS */}
      <h2 className="h2" id="t-x" data-reveal>… <span className="kw">mot-clé</span> …</h2>
      <p className="lead" data-reveal style={{ "--rd": "80ms" } as React.CSSProperties}>…</p>
    </div>
    …contenu dans .is-wide (cartes) ou .is-col (texte)…
  </div>
</section>
```

- `.sec` (marges `--sec-y`), `.sec--tight` (×0,6), `.sec--flush` (sans marge haute).
- Surfaces : par défaut le papier. `.surface-light` (feuille claire, ajoute `data-surface="light"` : la navigation passe en copie claire au-dessus), `.surface-cream` (FAQ).
- `.sec__label` : étiquette **décorative seulement**, texte en `data-n` + CSS, toujours `aria-hidden`. N'y mets jamais un texte de contenu.
- Colonnes : `.wrap` (1120), `.wrap.is-col` (560 / 680), `.wrap.is-wide` (720 / 920), `.wrap.is-prose` (680) ; à l'intérieur d'un `.wrap` : `.is-col`, `.is-wide`.
- `.sec__foot` : rangée de boutons centrée sous une section.

### Titres et textes

`.h1`, `.h2`, `.h3` (titre de carte ou de sous-partie), `.kw` (mot-clé en Geist Pixel bleu), `.eyebrow` (sur-titre mono bleu, pour un texte existant), `.lead` (intro), `.txt` (texte courant), `.small`, `.mono`, `.num` (chiffres tabulaires). Le niveau HTML ne change jamais : un `h3` qui doit paraître grand prend `className="h2"`, il reste `h3`.

### Boutons (lequel pour quoi)

- `btn btn--acc` : **tout ce qui mène à un formulaire** (`/contact`, `/audit-ia-gratuit`, `/chiffrage-agent-ia`, `#cadrer`, `#reserver`, envoi de formulaire). Bleu.
- `btn btn--solid` : action principale qui ne mène pas à un formulaire (encre).
- `btn btn--ghost` : action secondaire (contour).
- Tailles : `btn--sm` (38 px), défaut 46 px, `btn--lg` (52 px). `btn--block` : pleine largeur.
- La flèche est dessinée en CSS. Si le bouton contient déjà une icône SVG en dernier enfant, la flèche CSS s'efface d'elle-même ; `no-arrow` la retire à la main.
- Groupe : `<div className="btns">`. Sous 480 px, un libellé long passe à la ligne (jamais de débordement).
- Un `<button>` prend les mêmes classes.

### Liens dans le texte

- `<a className="ul">` : soulignement fin qui se recharge au survol. Les liens `.ul` vers `/contact`, `/audit-ia-gratuit`, `/chiffrage-agent-ia` ou `#cadrer` passent en bleu tout seuls (`.ul.is-acc` pour forcer).
- Dans `.prose`, les `<a>` **sans classe** sont soulignés automatiquement : rien à ajouter.
- `.more` : lien « voir plus » existant, avec flèche CSS (`.more.no-arrow` sans flèche).

### Cartes et grilles (deux colonnes au plus)

```tsx
<div className="cards is-wide">
  <Link href="/agents-ia/agent-prospection" className="card px-lit" data-reveal>
    <span className="card__ico" aria-hidden="true" data-n="01"><svg className="px" …/></span>
    <h3>…</h3>
    <p>…</p>
    <span className="more">…texte existant…</span>
  </Link>
</div>
```

- `.cards` (2 colonnes, 1 sous 768), `.cards--one`. `.card` (fond translucide, filet), `a.card` ou `.card--link` (survol : relève + filet bleu + halo), `.card--flat`, `.card--sheet` (feuille blanche ombrée). Dans une carte : `h3` ou `.card__t`, `p`, `li`, `.more`, `.card__ico` (numéro décoratif via `data-n`).
- `.cells` : panneau à cases bordées (engagements, points clés), 2 colonnes (`.cells--one` : une seule). Chaque enfant direct est une case.
- `.lined` : grille lignée sans fond (« pourquoi nous »), enfants avec `.px`, `h3`, `p`.
- Plus de deux colonnes : jamais.

### Listes

- `.bul` : puces carrées bleues (sur `ul`). `.nums` : numérotation 01, 02 en mono bleu (sur `ol`).
- `.panel-list` : liste en panneau à filets (limites, vigilances), une icône `.px` ou SVG en premier enfant de chaque `li`.
- `.res__list` > `a.res__item[data-n="01"]` : liste de liens numérotée (ressources, articles liés), `h3` ou `.res__t`, `p`, `.more`.

### FAQ en `<details>`

```tsx
<div className="faq__list">
  <details className="faq__item" name="faq">
    <summary className="faq__q"><span>…question…</span><span className="faq__ic" aria-hidden="true" /></summary>
    <div className="faq__a"><p>…réponse…</p></div>
  </details>
</div>
```
Numéro 01, 02 et croix en CSS. `name="faq"` : une seule ouverte à la fois (facultatif). Sur fond crème : section `.surface-cream`.

### Chiffres clés

```tsx
<div className="stats__panel">
  <div className="stat" data-stat style={{ "--sd": "0ms" } as React.CSSProperties}>
    <p className="stat__v"><span className="val">40</span></p>
    <p className="stat__l">…</p>
  </div>
</div>
```
`.val` s'imprime à l'entrée dans l'écran (seulement avec `data-stat`). Décalage : `--sd`.

### Prose (articles, mentions légales)

```tsx
<div className="prose">…h2, h3, h4, p, ul, ol, table, blockquote, pre, figure, hr existants…</div>
```
Colonne de 680 px, texte 17 px (16,5 sur téléphone), interligne 1,78. Titres `h2` / `h3` en General Sans avec `scroll-margin-top` sous la navigation. Listes à puces carrées, listes numérotées 01, citations à filet bleu, code et `pre` en Geist Mono, tableaux stylés et défilants sur téléphone.

### Tableau hors prose

```tsx
<div className="tbl-wrap"><table className="tbl">…</table></div>
```
En-têtes mono en capitales, lignes à filets, défilement horizontal dans le cadre.

### Encadré, badge, citation

- `.note` (encadré à filet, liseré bleu en haut), `.note--acc` (teinté bleu), `.note--sheet` (feuille blanche). `.note__label` pour un libellé existant (mono bleu en capitales).
- `.badge` (étiquette mono à filet), `.badge--acc` (bleue), `.badge--dot`, groupe `.badges`.
- `.quote` : citation hors prose (`cite` ou `footer` en mono).

### Formulaires (base, l'agent Formulaires affine dans `forms.css`)

`.label`, `.input` / `.textarea` / `.select`, `.help`, `.err`, `.check` (case à cocher + texte), `.chips` > `label.chip` > `input` + `span` (choix en puces, comme la maquette). Focus : filet bleu + halo. `aria-invalid="true"` : filet rouge.

## 5. Mouvement

- `data-reveal` sur un bloc : entrée en fondu et flou à l'arrivée dans l'écran ; décalage `style={{ "--rd": "120ms" }}`. **Rien n'est caché par le CSS seul** : au montage, le script laisse visible (sans animation) tout ce qui est déjà à l'écran, et ne masque que ce qui est plus bas, hors écran (attribut `data-rv`), qu'il révèle à son entrée. Le premier écran s'affiche donc dès le premier rendu (LCP), sans attendre JavaScript. Visible sans JavaScript, en mouvement réduit, et d'office si l'observateur ne répond pas en 4 s (`reveal-off`). Marche après une navigation Next (nouveaux éléments classés de la même façon).
- État « vu » : classe `is-in` **et** attribut `data-in`. Dans ton CSS, écris `.ma-classe.is-in, .ma-classe[data-in]` si ton élément a un `className` qui change au rendu. Un état masqué propre à ta page s'écrit `.ma-classe[data-rv]:not([data-in])` (jamais `.js .ma-classe` : ce serait caché avant que le script décide).
- Cibles surveillées : `[data-reveal]`, `.px-lit` (icônes pixel qui s'allument case par case), `[data-stat]`, `.viz`.
- Défilement doux (Lenis) à la souris seulement, coupé en mouvement réduit (module chargé à la demande : rien sur téléphone). Les ancres de la page (`#cadrer`, `#reserver`…) arrivent sous la navigation. Une zone qui défile seule prend `data-lenis-prevent`.
- Tout ce que tu animes : coupé dans `@media (prefers-reduced-motion: reduce)`, en pause hors écran.

### Icônes pixel

`<svg className="px" viewBox="0 0 7 7" aria-hidden="true" focusable="false">` avec des `<rect x y width="1" height="1" style={{ "--d": "56ms" }} />` (grille 7 × 7, `--d` = délai d'allumage). Couleur : `currentColor`. Reprends les dessins de la maquette (`templates-refonte/8-lion/index.html`, cartes d'agents et section « pourquoi »).

## 6. Fond et grain

- Le papier (`--base`) et le grain (`.grain`, fixe, posé par le layout) couvrent tout le site : ne pose pas de fond opaque sur `body` ou `main`.
- Une section claire (`.surface-light`) est la seule autre surface ; évite les fonds blancs isolés.

## 7. Accueil : `LionField` dans le hero

```tsx
const field = useRef<LionFieldApi>(null);
<div className="stage">
  <LionField variant="hero" ref={field}
    reserve=".stage__copy .h1 .w, .stage__copy .h1, .hero__lead, .hero__actions .btn, .hero__aside" />
  …
</div>
// lunettes posées : field.current?.setAlive(true)   ; retirées ou saisies : field.current?.setAlive(false)
// claquement : field.current?.shock(x, y, dx, dy)  (x, y en px depuis le coin haut gauche du parent du canvas)
```
- `variant="hero"` : calme au départ (texte machine qui défile), `setAlive(true)` allume lumière, loupe, réaction au défilement et grain ; `setAlive(false)` remet les lignes en place ; `shock()` projette le texte puis fait apparaître les marques pixel (et rend le champ vivant).
- Variante sans ref : `onReady={(api) => …}` (appelée avec `null` au démontage). `resize()` force un recalcul.
- Le module du champ (`field.ts`) est chargé en différé, après l'affichage : les appels `shock`, `setAlive`, `resize` faits avant qu'il soit prêt sont gardés et rejoués dans l'ordre ; `onReady` est appelé quand il est prêt.
- Coût : boucle arrêtée hors écran et onglet caché, 30 images par seconde au calme, seuls les caractères à l'écran sont dessinés, trame et réserve préparées en calques. Ne pas dessiner dans ce canvas depuis l'extérieur.
- Le parent doit être `position: relative` : le canvas le couvre (`.lion-field`, `inset: 0`, `z-index: 0`). Le hero remonte sous la navigation avec la classe `.under-nav` (ou ses propres règles).
- Le H1 du hero prend `className="h1 h1--hero"` (taille de la maquette) ; `.h1` seul est le titre des pages intérieures.
- Fragments du texte : `fragments={[…]}` (noms de tâches neutres par défaut), jamais dans le DOM.

## 8. Ce que le socle fait déjà (ne le refais pas)

Navigation fixe bicolore et menu mobile, pied de page, bouton flottant (1280 px et plus, masqué quand le pied de page est à l'écran) et barre d'appel (en dessous de 1280 px), même logique qu'avant pour le reste, lien « Aller au contenu », grain, défilement doux, révélations, polices (fichiers Geist réduits aux caractères latins du site dans `src/styles/lion/fonts` : Geist et Geist Pixel préchargées, Geist Mono activée après le chargement de la page avec un repli de même chasse, General Sans depuis Fontshare avec un repli Arial aux métriques ajustées ; un caractère hors latin s'afficherait dans la police de repli), `padding-top` du `<main>`, place en bas pour la barre d'appel (`--cta-h`, jusqu'à 1279 px).
