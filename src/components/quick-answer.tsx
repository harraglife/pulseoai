type QuickAnswerProps = {
  question: string;
  answer: string;
};

/** Réponse rapide en tête d'article : encadré lion teinté bleu (styles dans src/styles/lion/pages/article.css). */
export function QuickAnswer({ question, answer }: QuickAnswerProps) {
  return (
    <section className="qa">
      <p className="qa__label">
        Réponse rapide
      </p>
      <h2 className="qa__q">{question}</h2>
      <p className="qa__a">{answer}</p>
    </section>
  );
}
