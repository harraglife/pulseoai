/**
 * Entrée du hero : le H1 entre mot à mot (découpage en spans par JS uniquement,
 * le HTML du serveur garde le texte d'origine), puis l'accroche et les boutons.
 *
 * Le texte est visible dès le premier affichage : l'entrée est une animation CSS (flou et léger
 * glissement, jamais d'opacité 0) qui démarre d'elle-même, sans attendre les polices ni un délai JS.
 * Le script ne fait que découper le H1 en mots (chaque mot reçoit son retard --wd).
 *
 * Deux chemins, même logique :
 * - ENTRANCE_SCRIPT, script en ligne posé juste après le texte du hero : au premier chargement,
 *   il agit avant le premier affichage (comme la maquette), sans attendre React ;
 * - runEntrance(), appelé par le composant client après une navigation Next (le script en ligne
 *   ne s'exécute pas quand React crée la page côté client).
 *
 * Le mode du lion (fixe en mouvement réduit ou avec ?gl=off) est posé au même moment.
 */

/* Version ES5 autonome du script en ligne (aucune dépendance, aucun texte ajouté). */
export const ENTRANCE_SCRIPT = `(function(){
var d=document,st=d.querySelector('[data-stage]');if(!st)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm||/[?&]gl=off/.test(location.search)){st.classList.remove('lion-attente');st.classList.add('lion-fixe');}
var h=st.querySelector('[data-split]');if(rm||!h||h.classList.contains('is-split'))return;
var wi=0;(function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){
if(c.nodeType===3){var parts=c.textContent.split(/(\\s+)/),f=d.createDocumentFragment();
parts.forEach(function(p){if(!p)return;if(/^\\s+$/.test(p)){f.appendChild(d.createTextNode(p));return;}
var s=d.createElement('span');s.className='w';s.textContent=p;var kw=c.parentNode&&c.parentNode.classList&&c.parentNode.classList.contains('kw');
s.style.setProperty('--wd',(kw?280+wi*40:60+wi*55)+'ms');wi++;f.appendChild(s);});n.replaceChild(f,c);}
else if(c.nodeType===1)walk(c);});})(h);h.classList.add('is-split');
})();`;

/** Même chose côté client (navigation Next). Rien à annuler : l'entrée est une animation CSS. */
export function runEntrance(stage: HTMLElement): void {
  const D = document;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (rm || /[?&]gl=off/.test(location.search)) {
    stage.classList.remove("lion-attente");
    stage.classList.add("lion-fixe");
  }
  const h = stage.querySelector<HTMLElement>("[data-split]");
  if (rm || !h || h.classList.contains("is-split")) return;
  let wi = 0;
  const walk = (node: Node) => {
    Array.prototype.slice.call(node.childNodes).forEach((c: Node) => {
      if (c.nodeType === 3) {
        const parts = (c.textContent || "").split(/(\s+)/), f = D.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            f.appendChild(D.createTextNode(p));
            return;
          }
          const s = D.createElement("span");
          s.className = "w";
          s.textContent = p;
          const par = c.parentNode as Element | null;
          const kw = !!par && !!par.classList && par.classList.contains("kw");
          s.style.setProperty("--wd", (kw ? 280 + wi * 40 : 60 + wi * 55) + "ms");
          wi++;
          f.appendChild(s);
        });
        node.replaceChild(f, c);
      } else if (c.nodeType === 1) walk(c);
    });
  };
  walk(h);
  h.classList.add("is-split");
}
