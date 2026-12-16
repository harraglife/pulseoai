"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Largeur du mode « bouton flottant » (en dessous : barre pleine largeur, place réservée en bas du body). */
const DESKTOP = "(min-width: 1280px)";

/**
 * Bouton d'action fixe, commun a tout le site.
 * Ordinateur large (1280 px et plus) : bouton bleu en bas a droite, masque quand le pied de page est a l'ecran.
 * En dessous : barre pleine largeur en bas (zone sure de l'iPhone).
 * Masque en haut de page, masque quand un formulaire est a l'ecran, absent sur /contact.
 * Destination selon la page : agents IA vers le formulaire de /agents-ia, le reste vers /contact.
 */
export function FloatingCta({ agentSlugs }: { agentSlugs: string[] }) {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [desktop, setDesktop] = useState(false);

  const isAgent =
    pathname.startsWith("/agents-ia") || agentSlugs.some((slug) => pathname === `/blog/${slug}`);
  const href = isAgent ? "/agents-ia#cadrer" : "/contact";
  const label = isAgent ? "Cadrer mon agent IA" : "Parler de mon projet";
  const disabled = pathname.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const targets = document.querySelectorAll("main form, #cadrer");
    if (!targets.length) {
      setFormVisible(false);
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setFormVisible(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  // Ordinateur large : le bouton flotte dans la marge ; il s'efface quand le pied de page arrive à l'écran
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onMq = () => setDesktop(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const footer = document.querySelector("body > footer, footer.ftr");
    const observer = footer
      ? new IntersectionObserver((entries) => setFooterVisible(entries[entries.length - 1]?.isIntersecting ?? false))
      : null;
    if (footer) observer?.observe(footer);
    return () => {
      mq.removeEventListener("change", onMq);
      observer?.disconnect();
    };
  }, []);

  if (disabled) return null;
  const show = scrolled && !formVisible && !(desktop && footerVisible);

  return (
    <div className={`floating-cta${show ? " is-visible" : ""}`} aria-hidden={!show}>
      <Link href={href} className="btn btn--acc floating-cta-btn" tabIndex={show ? 0 : -1}>
        {label}
      </Link>
    </div>
  );
}
