import Image from "next/image";
import s from "./Services.module.css";

const services = [
  {
    num: "01",
    name: "Corte Clásico",
    desc: "Preciso y atemporal, cada línea trazada con milimétrica exactitud.",
    price: "$25",
  },
  {
    num: "02",
    name: "Arreglo de Barba",
    desc: "Perfil, volumen y definición para un rostro que habla por sí solo.",
    price: "$20",
  },
  {
    num: "03",
    name: "Afeitado con Navaja",
    desc: "Un ritual de caballero: toalla caliente, espuma artesanal, navaja recta.",
    price: "$30",
  },
  {
    num: "04",
    name: "Corte & Barba",
    desc: "La experiencia completa. Corte, arreglo y acabado con productos de autor.",
    price: "$40",
  },
  {
    num: "05",
    name: "Tratamiento Capilar",
    desc: "Nutrición profunda y brillo duradero con formulaciones exclusivas.",
    price: "$18",
  },
  {
    num: "06",
    name: "Recorte de Perfil",
    desc: "Línea impecable entre visitas. Rápido, limpio, sin concesiones.",
    price: "$12",
  },
];

export default function Services() {
  return (
    <section id="services" className={`${s.section} ds-section`}>
      <div className="ds-container">
        {/* Header */}
        <header className={s.header}>
          <p className={s.eyebrow} data-reveal>
            <span className={s.eyebrowLine} aria-hidden="true" />
            Casa Aurea
            <span className={s.eyebrowLine} aria-hidden="true" />
          </p>
          <div className={s.divider} aria-hidden="true" data-reveal data-delay="1">
            <span className={s.dividerBar} />
            <span className={s.diamond} />
            <span className={s.dividerBarRev} />
          </div>
          <h2 className={s.title} data-reveal data-delay="2">
            Nuestros Servicios
          </h2>
          <p className={s.subtitle} data-reveal data-delay="3">
            Cada servicio, una promesa de excelencia. Cada visita, un ritual.
          </p>
        </header>

        {/* Layout */}
        <div className={s.layout}>
          {/* Service list */}
          <ul className={s.list} style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {services.map((srv, i) => (
              <li
                key={srv.num}
                className={s.item}
                data-reveal
                data-delay={String(Math.min(i + 1, 6))}
              >
                <div className={s.itemNum}>
                  <span className={s.numDot} aria-hidden="true" />
                  <span className={s.numText}>{srv.num}</span>
                </div>
                <div className={s.itemBody}>
                  <span className={s.itemName}>{srv.name}</span>
                  <span className={s.itemDesc}>{srv.desc}</span>
                </div>
                <div className={s.itemPrice}>
                  <em>desde</em>
                  <br />
                  {srv.price}
                </div>
              </li>
            ))}
          </ul>

          {/* Image */}
          <div className={s.imageBlock} data-reveal data-delay="2">
            <div className={s.imageWrap}>
              <Image
                src="/barber-1.png"
                alt="Maestro barbero trabajando en Casa Aurea"
                fill
                sizes="(max-width: 900px) 100vw, 420px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
              <div className={s.imageOverlay} aria-hidden="true" />
            </div>
            <div className={s.imageCornerTl} aria-hidden="true" />
            <div className={s.imageCornerBr} aria-hidden="true" />
            <p className={s.imageCaption}>El arte del corte</p>
          </div>
        </div>

        {/* Note */}
        <p className={s.note} data-reveal>
          Todos los servicios incluyen consulta personalizada ·{" "}
          <a href="#contact" className={s.noteLink}>
            Reservar ahora
          </a>
        </p>
      </div>
    </section>
  );
}
