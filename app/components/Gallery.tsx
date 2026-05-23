import Image from "next/image";
import s from "./Gallery.module.css";

const images = [
  { src: "/barber-1.png", alt: "Maestro perfilando una barba con precisión", label: "El ritual", cls: s.cell1 },
  { src: "/barber-2.png", alt: "Los seis sillones de cuero de Casa Aurea", label: "El espacio", cls: s.cell2 },
  { src: "/barber-3.png", alt: "Barbero trabajando con dedicación", label: "El oficio", cls: s.cell3 },
  { src: "/barber-4.png", alt: "Herramientas de precisión sobre mármol", label: "Las herramientas", cls: s.cell4 },
  { src: "/barber-5.png", alt: "Ambiente cálido del local Casa Aurea", label: "La atmósfera", cls: s.cell5 },
];

export default function Gallery() {
  return (
    <section id="gallery" className={`${s.section} ds-section`}>
      <div className="ds-container">
        {/* Header */}
        <header className={s.header}>
          <p className={s.eyebrow} data-reveal>
            <span className={s.eyebrowLine} aria-hidden="true" />
            El Atelier
            <span className={s.eyebrowLine} aria-hidden="true" />
          </p>
          <div className={s.divider} aria-hidden="true" data-reveal data-delay="1">
            <span className={s.dividerBar} />
            <span className={s.diamond} />
            <span className={s.dividerBarRev} />
          </div>
          <h2 className={s.title} data-reveal data-delay="2">
            Imágenes del oficio
          </h2>
          <p className={s.subtitle} data-reveal data-delay="3">
            Cada imagen, un instante detenido en el tiempo.
          </p>
        </header>

        {/* Bento grid */}
        <div className={s.grid} data-reveal data-delay="2">
          {images.map((img) => (
            <div key={img.src} className={`${s.cell} ${img.cls}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 540px) 100vw, (max-width: 900px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              <div className={s.cellOverlay} aria-hidden="true" />
              <span className={s.cellLabel}>{img.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className={s.strip} data-reveal>
          <span className={s.stripLine} aria-hidden="true" />
          Casa Aurea · Madrid · Est. 1962
          <span className={s.stripLineRev} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
