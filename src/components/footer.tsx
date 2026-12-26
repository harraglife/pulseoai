"use client";

import Image from "next/image";
import Link from "next/link";

const footerNav = {
  services: [
    { name: "Agence IA Nantes", href: "/" },
    { name: "Recruter son agent IA", href: "/agents-ia" },
    { name: "Formation IA en entreprise", href: "/formation-ia-entreprise" },
  ],
  ressources: [
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
    { name: "À propos", href: "/a-propos" },
    { name: "Mentions légales", href: "/mentions-legales" },
  ],
  bottom: [
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "Contact", href: "/contact" },
  ],
};

/**
 * Pied de page, style lion (maquette 8-lion v5). Contenus et liens inchangés.
 * Pas de filigrane « P » : dans la maquette en teinte papier, il est ton sur ton (invisible).
 * Composant client : next/image (logo) est ainsi rattaché au paquet du layout. Rendu serveur, il faisait
 * charger le paquet JS de l'accueil sur toutes les pages (référence client de next/image).
 */
export function Footer() {
  return (
    <footer className="ftr" data-surface="dark">
      <div className="wrap ftr__grid">
        <div className="ftr__brand">
          <Link href="/" className="ftr__logo">
            <Image src="/lion/logo-p.svg" alt="PulseoAI" width={34} height={30} unoptimized />
            <span>
              Pulseo<span>AI</span>
            </span>
          </Link>
          <p>PulseoAI, agence IA à Nantes qui conçoit des agents IA sur mesure pour les PME.</p>
          <div className="ftr__social">
            <a
              href="https://www.linkedin.com/company/pulseoai-fr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn PulseoAI"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M3.6 5.5H1V15h2.6V5.5ZM2.3 1.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM15 9.6c0-2.6-1.4-4.3-3.6-4.3-1.2 0-2 .6-2.4 1.2V5.5H6.5V15h2.6v-5c0-1.3.5-2.1 1.6-2.1s1.6.8 1.6 2.1v5H15V9.6Z"
                />
              </svg>
            </a>
            <a href="mailto:contact@pulseoai.fr" aria-label="Email PulseoAI">
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path fill="none" stroke="currentColor" strokeWidth="1.3" d="M1.5 3.5h13v9h-13zM1.8 3.8 8 9l6.2-5.2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="ftr__cols">
          <div className="ftr__col">
            <h3>Services</h3>
            <ul>
              {footerNav.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="ftr__col">
            <h3>Ressources</h3>
            <ul>
              {footerNav.ressources.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="ftr__col">
            <h3>Contact</h3>
            <div>
              <p>
                <a href="mailto:contact@pulseoai.fr">contact@pulseoai.fr</a>
              </p>
              <p>
                <a href="tel:+33695771783">06 95 77 17 83</a>
              </p>
              <p>17 rue Océane, 44800 Saint-Herblain</p>
              <p>
                <a href="https://www.linkedin.com/company/pulseoai-fr" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap ftr__bottom">
        <p>© 2026 PulseoAI. Tous droits réservés.</p>
        <div>
          {footerNav.bottom.map((item) => (
            <Link key={item.name} href={item.href}>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
