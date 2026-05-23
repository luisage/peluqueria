"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import s from "./Booking.module.css";

const services = [
  "Corte Clásico — $25",
  "Arreglo de Barba — $20",
  "Afeitado con Navaja — $30",
  "Corte & Barba — $40",
  "Tratamiento Capilar — $18",
  "Recorte de Perfil — $12",
];

const hours = [
  { day: "Lunes — Viernes", time: "09:00 – 20:00" },
  { day: "Sábado", time: "09:00 – 18:00" },
  { day: "Domingo", time: "Cerrado", closed: true },
];

export default function Booking() {
  const [sent, setSent] = useState(false);
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  function update(k: keyof typeof fields, v: string) {
    setFields((f) => ({ ...f, [k]: v }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className={`${s.section} ds-section`}>
      {/* Background image */}
      <div className={s.bgImg} aria-hidden="true">
        <Image
          src="/barber-4.png"
          alt=""
          fill
          style={{ objectFit: "cover" }}
          priority={false}
        />
      </div>

      <div className={`${s.inner} ds-container`}>
        {/* Header */}
        <header className={s.header}>
          <p className={s.eyebrow} data-reveal>
            <span className={s.eyebrowLine} aria-hidden="true" />
            Reservas
            <span className={s.eyebrowLine} aria-hidden="true" />
          </p>
          <div className={s.divider} aria-hidden="true" data-reveal data-delay="1">
            <span className={s.dividerBar} />
            <span className={s.diamond} />
            <span className={s.dividerBarRev} />
          </div>
          <h2 className={s.title} data-reveal data-delay="2">
            Reservar una cita
          </h2>
          <p className={s.subtitle} data-reveal data-delay="3">
            Una hora que vale la semana. Elige el momento, nosotros hacemos el resto.
          </p>
        </header>

        <div className={s.layout}>
          {/* Form */}
          <div data-reveal data-delay="2">
            {sent ? (
              <div className={s.success}>
                <p className={s.successTitle}>¡Solicitud recibida!</p>
                <p className={s.successText}>
                  Nos pondremos en contacto en menos de 24 horas para confirmar
                  su cita. Gracias por elegir Casa Aurea.
                </p>
              </div>
            ) : (
              <form className={s.form} onSubmit={handleSubmit} noValidate>
                <div className={s.formRow}>
                  <div className={s.field}>
                    <label htmlFor="name" className={s.label}>Nombre completo</label>
                    <input
                      id="name"
                      type="text"
                      className={s.input}
                      placeholder="Aurelio Gómez"
                      value={fields.name}
                      onChange={(e) => update("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="phone" className={s.label}>Teléfono</label>
                    <input
                      id="phone"
                      type="tel"
                      className={s.input}
                      placeholder="+34 600 000 000"
                      value={fields.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={s.fieldFull}>
                  <label htmlFor="service" className={s.label}>Servicio</label>
                  <select
                    id="service"
                    className={s.select}
                    value={fields.service}
                    onChange={(e) => update("service", e.target.value)}
                    required
                  >
                    <option value="">Selecciona un servicio</option>
                    {services.map((sv) => (
                      <option key={sv} value={sv}>{sv}</option>
                    ))}
                  </select>
                </div>

                <div className={s.formRow}>
                  <div className={s.field}>
                    <label htmlFor="date" className={s.label}>Fecha preferida</label>
                    <input
                      id="date"
                      type="date"
                      className={s.input}
                      value={fields.date}
                      onChange={(e) => update("date", e.target.value)}
                      required
                    />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="time" className={s.label}>Hora preferida</label>
                    <input
                      id="time"
                      type="time"
                      className={s.input}
                      min="09:00"
                      max="20:00"
                      value={fields.time}
                      onChange={(e) => update("time", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={s.fieldFull}>
                  <label htmlFor="message" className={s.label}>Mensaje (opcional)</label>
                  <textarea
                    id="message"
                    className={s.textarea}
                    placeholder="Cuéntanos lo que necesitas..."
                    value={fields.message}
                    onChange={(e) => update("message", e.target.value)}
                  />
                </div>

                <button type="submit" className={s.submitBtn}>
                  <span>Solicitar cita</span>
                  <span className={s.btnArrow} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className={s.contactBlock} data-reveal data-delay="3">
            <div>
              <h3 className={s.contactTitle}>Encuéntranos</h3>
              <p className={s.contactSubtitle}>
                El mejor corte de tu vida te espera a una cita de distancia.
              </p>
              <div className={s.contactRule} aria-hidden="true" />
            </div>

            <div className={s.infoGroup}>
              {/* Address */}
              <div className={s.infoItem}>
                <div className={s.infoIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div className={s.infoText}>
                  <span className={s.infoLabel}>Dirección</span>
                  <span className={s.infoValue}>
                    Calle del Barquillo 17<br />
                    Madrid 28004, España
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div className={s.infoItem}>
                <div className={s.infoIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className={s.infoText}>
                  <span className={s.infoLabel}>Teléfono</span>
                  <span className={s.infoValue}>
                    <a href="tel:+34912345678">+34 91 234 56 78</a>
                  </span>
                </div>
              </div>

              {/* Email */}
              <div className={s.infoItem}>
                <div className={s.infoIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className={s.infoText}>
                  <span className={s.infoLabel}>Email</span>
                  <span className={s.infoValue}>
                    <a href="mailto:reservas@casaaurea.es">reservas@casaaurea.es</a>
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div className={s.infoItem}>
                <div className={s.infoIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className={s.infoText}>
                  <span className={s.infoLabel}>Horario</span>
                  <div className={s.hoursGrid}>
                    {hours.map((h) => (
                      <Fragment key={h.day}>
                        <span className={s.hoursDay}>{h.day}</span>
                        <span className={h.closed ? s.hoursClosed : s.hoursTime}>
                          {h.time}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/34666123456"
              target="_blank"
              rel="noopener noreferrer"
              className={s.whatsapp}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
