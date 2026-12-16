import type { Metadata } from "next";
import Link from "next/link";
import { LionField } from "@/components/lion/lion-field";
import "@/styles/lion/pages/not-found.css";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};


export default function NotFound() {
  return (
    <>
      <section className="band pg-404">
        <LionField variant="band" />
        <div className="band__inner pg-404__inner">
          <p className="pg-404__code">404</p>
          <h1 className="h1">
            Cette page est <span className="kw">introuvable</span>.
          </h1>
          <p className="lead">
            Le lien est peut-être ancien, ou l&apos;adresse comporte une erreur.
            Voici par où continuer.
          </p>

          <nav className="btns pg-404__links">
            <Link href="/" className="btn btn--solid">Accueil</Link>
            <Link href="/agents-ia" className="btn btn--ghost">Notre offre</Link>
            <Link href="/blog" className="btn btn--ghost">Blog</Link>
            <Link href="/faq" className="btn btn--ghost">FAQ</Link>
            <Link href="/contact" className="btn btn--acc">Contact</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
