import Image from "next/image";
import s from "./About.module.css";

const stats = [
  { num: "62", sup: "años", label: "De tradición" },
  { num: "28K", sup: "+", label: "Clientes atendidos" },
  { num: "14", sup: "", label: "Premios del gremio" },
  { num: "3", sup: "", label: "Maestros barberos" },
];

const timeline = [
  { year: "1962", text: "Fundación en el corazón de Madrid por Aurelio Gómez." },
  { year: "1975", text: "Primer premio nacional de barbería artesanal." },
  { year: "1991", text: "Segunda generación. El oficio pasa de padre a hijo." },
  { year: "2008", text: "Reconocidos entre las diez mejores barberías de España." },
  { year: "2024", text: "Tercera generación. El legado continúa." },
];

export default function About() {
  return (
    <section id="about" className={`${s.section} ds-section`}>
      <div className="ds-container">
        {/* Header */}
        <header className={s.header}>
          <p className={s.eyebrow} data-reveal>
            <span className={s.eyebrowLine} aria-hidden="true" />
            Nuestra Historia
            <span className={s.eyebrowLine} aria-hidden="true" />
          </p>
          <div className={s.divider} aria-hidden="true" data-reveal data-delay="1">
            <span className={s.dividerBar} />
            <span className={s.diamond} />
            <span className={s.dividerBarRev} />
          </div>
          <h2 className={s.title} data-reveal data-delay="2">
            Forjados en el oficio
          </h2>
          <p className={s.subtitle} data-reveal data-delay="3">
            Tres generaciones, una sola obsesión: la perfección del corte.
          </p>
        </header>

        {/* Split 1: text left, image right */}
        <div className={s.split}>
          <div className={s.textBlock}>
            <p className={s.blockEyebrow} data-reveal>EST. 1962 · Madrid</p>
            <h3 className={s.blockTitle} data-reveal data-delay="1">
              El arte que <span className={s.goldWord}>no caduca</span>
            </h3>
            <div className={s.rule} data-reveal data-delay="2" aria-hidden="true" />
            <p className={s.blockBody} data-reveal data-delay="2">
              Casa Aurea nació en 1962 cuando Aurelio Gómez abrió sus puertas
              en la Calle del Barquillo. Lo que empezó como una silla y unas
              tijeras se convirtió en un referente del gremio madrileño.
            </p>
            <p className={s.blockBody} data-reveal data-delay="3">
              Hoy, tres generaciones después, el espíritu es idéntico: escuchar
              al cliente, dominar cada herramienta y nunca apresurarse. Un corte
              bien hecho no se mide en minutos.
            </p>
            <div className={s.timeline} data-reveal data-delay="3">
              {timeline.map((t) => (
                <div key={t.year} className={s.timelineItem}>
                  <span className={s.timelineYear}>{t.year}</span>
                  <span className={s.timelineText}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={s.imageWrap} data-reveal data-delay="2">
            <Image
              src="/barber-5.png"
              alt="Interior de Casa Aurea con iluminación cálida"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            <div className={s.imageInset} aria-hidden="true" />
            <span className={s.imageYear} aria-hidden="true">1962</span>
          </div>
        </div>

        {/* Stats bar */}
        <div className={s.statsBar}>
          {stats.map((st, i) => (
            <div key={st.label} className={s.statItem} data-reveal data-delay={String(i + 1)}>
              <span className={s.statNum}>
                {st.num}
                {st.sup && <em>{st.sup}</em>}
              </span>
              <span className={s.statLabel}>{st.label}</span>
            </div>
          ))}
        </div>

        {/* Split 2: image left, text right */}
        <div className={`${s.split} ${s.splitReverse}`}>
          <div className={s.imageWrap} data-reveal data-delay="1">
            <Image
              src="/barber-2.png"
              alt="Los sillones de cuero de Casa Aurea"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            <div className={s.imageInset} aria-hidden="true" />
          </div>

          <div className={s.textBlock}>
            <p className={s.blockEyebrow} data-reveal>El taller</p>
            <h3 className={s.blockTitle} data-reveal data-delay="1">
              Seis sillones,<br />
              <span className={s.goldWord}>seis historias</span>
            </h3>
            <div className={s.rule} data-reveal data-delay="2" aria-hidden="true" />
            <p className={s.blockBody} data-reveal data-delay="2">
              Cada uno de nuestros seis sillones de cuero curado lleva el
              nombre de un maestro que formó parte de Casa Aurea. No son
              muebles, son homenajes.
            </p>
            <p className={s.blockBody} data-reveal data-delay="3">
              Materiales nobles, herramientas importadas y un silencio cómplice
              entre cliente y barbero. Así se crea el ambiente que convierte
              una visita en un ritual semanal esperado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
