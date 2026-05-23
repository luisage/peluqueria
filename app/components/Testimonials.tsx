import s from "./Testimonials.module.css";

const reviews = [
  {
    stars: 5,
    quote:
      "El mejor corte que he tenido en mi vida. Nada de prisa, nada de charla vacía. Solo el barbero, sus tijeras y una conversación que vale la hora entera.",
    name: "Carlos M.",
    since: "Cliente desde 2018",
  },
  {
    stars: 5,
    quote:
      "Una experiencia completa. El ambiente, el ritual de la toalla caliente, el olor a madera y cuero. Salí sintiéndome otro hombre. Volvería cada semana.",
    name: "Javier R.",
    since: "Cliente desde 2020",
  },
  {
    stars: 5,
    quote:
      "Encontré mi barbería de confianza después de años buscando. Cada visita es igual de cuidada que la primera. Eso, hoy en día, no tiene precio.",
    name: "Marcos L.",
    since: "Cliente desde 2015",
  },
];

export default function Testimonials() {
  return (
    <section className={`${s.section} ds-section`}>
      <span className={s.bgQuote} aria-hidden="true">"</span>

      <div className="ds-container">
        {/* Header */}
        <header className={s.header}>
          <p className={s.eyebrow} data-reveal>
            <span className={s.eyebrowLine} aria-hidden="true" />
            Testimonios
            <span className={s.eyebrowLine} aria-hidden="true" />
          </p>
          <div className={s.divider} aria-hidden="true" data-reveal data-delay="1">
            <span className={s.dividerBar} />
            <span className={s.diamond} />
            <span className={s.dividerBarRev} />
          </div>
          <h2 className={s.title} data-reveal data-delay="2">
            Lo que dicen ellos
          </h2>
        </header>

        {/* Cards */}
        <div className={s.grid}>
          {reviews.map((r, i) => (
            <article
              key={r.name}
              className={s.card}
              data-reveal
              data-delay={String(i + 1)}
            >
              <div className={s.cardAccent} aria-hidden="true" />
              <span className={s.quoteIcon} aria-hidden="true">"</span>
              <div className={s.stars} aria-label={`${r.stars} estrellas`}>
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className={s.star} aria-hidden="true">★</span>
                ))}
              </div>
              <p className={s.quote}>{r.quote}</p>
              <footer className={s.author}>
                <span className={s.authorName}>{r.name}</span>
                <span className={s.authorSince}>{r.since}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
