"use client";

import { useEffect, useRef } from "react";
import s from "./Hero.module.css";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ── Video source + parallax ──
    const video = videoRef.current;
    if (video) {
      const source = document.createElement("source");
      source.src = "/barber.mp4";
      source.type = "video/mp4";
      video.appendChild(source);
      video.load();
      video.play().catch(() => {});

      const onMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * 8;
        video.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
      };
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      return () => window.removeEventListener("mousemove", onMouseMove);
    }
  }, []);

  useEffect(() => {
    // ── Custom cursor ──
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!fine || !dot || !ring) {
      if (dot) dot.style.display = "none";
      if (ring) ring.style.display = "none";
      return;
    }

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    };
    window.addEventListener("mousemove", onMouseMove);

    const ringEl = ring;
    function tick() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ringEl.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    }
    tick();

    const interactables = document.querySelectorAll("a, button");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add(s.isHover));
      el.addEventListener("mouseleave", () =>
        ring.classList.remove(s.isHover)
      );
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section className={s.hero}>
        {/* Media */}
        <video
          ref={videoRef}
          className={s.heroMedia}
          autoPlay
          loop
          muted
          playsInline
          poster="/barber-poster.jpg"
          aria-hidden="true"
        />

        {/* Overlays */}
        <div className={s.heroOverlay} />
        <div className={s.heroVignette} />
        <div className={s.heroGrain} />

        {/* Corner ornaments */}
        <div className={`${s.corner} ${s.cornerTl}`} />
        <div className={`${s.corner} ${s.cornerBr}`} />

        {/* Top chrome */}
        <header className={`${s.chrome} ${s.reveal} ${s.r1}`}>
          <div className={s.brand}>
            <div className={s.brandMark}>
              <span>A</span>
            </div>
            <div className={s.brandWord}>
              CASA <em>AUREA</em>
            </div>
          </div>
          <nav className={s.nav}>
            <a href="#services" className={s.navLink}>Servicios</a>
            <a href="#about" className={s.navLink}>Maestros</a>
            <a href="#gallery" className={s.navLink}>Atelier</a>
            <a href="#contact" className={s.navLink}>Contacto</a>
          </nav>
          <button className={s.chromeCta}>Reservar</button>
        </header>

        {/* Left rail */}
        <div className={`${s.rail} ${s.railLeft}`}>
          <span className={s.railNum}>EST · 1962</span>
          Madrid — Calle del Barquillo 17
        </div>

        {/* Right badge */}
        <div className={s.badge}>
          <div className={s.badgeNum}>No.07</div>
          <div className={s.badgeLabel}>Sillón Maestro</div>
          <div className={s.badgeSub}>Reservado para visitas privadas</div>
        </div>

        {/* Main content */}
        <div className={s.heroInner}>
          <div className={s.stage}>
            <div className={s.stageLine} aria-hidden="true" />

            <div className={`${s.eyebrow} ${s.reveal} ${s.r2}`}>
              <span className={s.eyebrowDot} />
              <span className={s.eyebrowText}>
                Estilo<span>·</span>Precisión<span>·</span>Legado
              </span>
            </div>

            <div className={`${s.divider} ${s.reveal} ${s.r3}`}>
              <span className={s.dividerBar} />
              <span className={s.dividerDiamond} />
              <span className={s.dividerBarReverse} />
            </div>

            <h1 className={s.headline}>
              <span className={`${s.headlineRow} ${s.reveal} ${s.r4}`}>
                El arte del
              </span>
              <span className={`${s.headlineRow} ${s.reveal} ${s.r5}`}>
                <span className={s.headlineGold}>corte certero</span>
              </span>
            </h1>

            <div className={s.rule} aria-hidden="true" />

            <p className={`${s.subhead} ${s.reveal} ${s.r6}`}>
              Una barbería forjada a mano alzada — donde cada filo, cada gesto
              y cada silencio cuentan.
            </p>

            <p className={`${s.body} ${s.reveal} ${s.r7}`}>
              Tres maestros barberos. Seis sillones de cuero curado. Una cita,
              una conversación, un ritual que dura una hora exacta.
            </p>

            <div className={`${s.ctas} ${s.reveal} ${s.r7}`}>
              <a href="#book" className={`${s.btn} ${s.btnPrimary}`}>
                <span>Reservar Cita</span>
                <span className={s.btnArrow} />
              </a>
              <a href="#services" className={`${s.btn} ${s.btnGhost}`}>
                <span>Ver Servicios</span>
                <span className={s.btnArrow} />
              </a>
            </div>

            <div className={`${s.stats} ${s.reveal} ${s.r8}`}>
              <div className={s.stat}>
                <div className={s.statNum}>
                  62<em>años</em>
                </div>
                <div className={s.statLabel}>de oficio</div>
              </div>
              <div className={s.stat}>
                <div className={s.statNum}>
                  28K<em>+</em>
                </div>
                <div className={s.statLabel}>clientes atendidos</div>
              </div>
              <div className={s.stat}>
                <div className={s.statNum}>14</div>
                <div className={s.statLabel}>premios del gremio</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={s.scroll}>
          <div className={s.scrollText}>Desliza para descubrir</div>
          <div className={s.scrollLine} />
        </div>
      </section>

      {/* Custom cursor (fixed, outside section flow) */}
      <div ref={dotRef} className={s.cursorDot} aria-hidden="true" />
      <div ref={ringRef} className={s.cursorRing} aria-hidden="true" />
    </>
  );
}
