"use client";

import Link from "next/link";

export default function CapacitacionPage() {
  return (
    <>
      <main className="container">

        {/* HERO */}
        <section className="hero">
          <h1>Capacitación en Seguridad Industrial</h1>
          <p>
            Programas de capacitación presencial orientados a la prevención de
            riesgos críticos y a la protección del personal en entornos
            industriales reales.
          </p>

          <div className="hero-buttons">
            <a href="#programas">Programas</a>
            <a href="#certificacion">Certificación</a>
            <a href="#modalidad">Modalidad</a>
          </div>
        </section>

        {/* PROGRAMAS */}
        <section id="programas" className="section">
          <h2>Programas de Capacitación</h2>

          <div className="grid">
            {[
              ["Trabajos en Altura", "Prevención de caídas, uso correcto de EPP y procedimientos seguros en trabajos elevados."],
              ["Trabajos en Caliente", "Control de riesgos por chispas, calor y llamas para prevenir incendios y explosiones."],
              ["Espacios Confinados", "Identificación de riesgos atmosféricos y aplicación de protocolos seguros de ingreso y rescate."],
              ["Seguridad y Salud en el Trabajo", "Prevención de accidentes laborales y fortalecimiento de la cultura de seguridad."],
              ["Preparación ante Emergencias", "Respuesta organizada ante incendios, evacuaciones y primeros auxilios."],
              ["Prevención de Riesgos", "Identificación de peligros y aplicación de controles preventivos en el entorno laboral."]
            ].map(([title, text], i) => (
              <div className="card" key={i}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICACION */}
        <section id="certificacion" className="section highlight">
          <h2>Certificación</h2>
          <p>
            Contamos con certificación interna en
            <strong> Capacitación en Trabajos de Alto Riesgo</strong>, emitida por
            <strong> E&M Industrial Security</strong>.
          </p>
          <p>
            Al finalizar la capacitación, los participantes reciben un
            <strong> certificado interno</strong> que valida su formación.
          </p>
        </section>

        {/* MODALIDAD */}
        <section id="modalidad" className="section">
          <h2>Modalidad</h2>
          <p>
            Las capacitaciones se realizan en modalidad
            <strong> presencial</strong>, con formación práctica y adaptada al
            entorno real de trabajo.
          </p>
        </section>

        {/* CTA */}
        <section className="cta">
          <h2>Capacita a tu personal</h2>
          <p>
            Solicita información sobre nuestros programas de capacitación en
            seguridad industrial.
          </p>
          <Link href="/contacto" className="cta-button">
            Contactar
          </Link>
        </section>

      </main>

      <style jsx>{`
        .container {
          background: #000;
          color: #fff;
          width: 100%;
          animation: float-in-up 0.6s ease-out forwards;
        }

        /* HERO */
        .hero {
          padding: 6rem 1rem;
          text-align: center;
          background: #000;
        }

        .hero h1 {
          font-size: 3rem;
          color: #e53935;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }

        .hero p {
          max-width: 720px;
          margin: 0 auto 2.5rem;
          line-height: 1.7;
          color: #fff;
        }

        .hero-buttons a {
          display: inline-block;
          margin: 0.5rem;
          padding: 0.9rem 1.8rem;
          border: 2px solid #e53935;
          color: #fff;
          border-radius: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .hero-buttons a:hover {
          background: #e53935;
          color: #000;
        }

        /* SECTIONS */
        .section {
          padding: 5rem 1rem;
          max-width: 1100px;
          margin: auto;
        }

        .section h2 {
          text-align: center;
          font-size: 2.3rem;
          color: #e53935;
          margin-bottom: 2.5rem;
        }

        .highlight {
          border-top: 1px solid #e53935;
          border-bottom: 1px solid #e53935;
        }

        /* GRID */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .card {
          border: 1px solid #e53935;
          border-radius: 16px;
          padding: 1.6rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          background: #000;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 30px rgba(229, 57, 53, 0.4);
        }

        .card h3 {
          color: #e53935;
          margin-bottom: 0.8rem;
          font-size: 1.2rem;
        }

        .card p {
          color: #fff;
          line-height: 1.6;
        }

        /* CTA */
        .cta {
          padding: 6rem 1rem;
          text-align: center;
          background: #000;
          border-top: 2px solid #e53935;
        }

        .cta h2 {
          font-size: 2.6rem;
          color: #e53935;
          margin-bottom: 1.2rem;
        }

        .cta p {
          max-width: 600px;
          margin: 0 auto 2rem;
          color: #fff;
        }

        .cta-button {
          display: inline-block;
          padding: 1rem 2.2rem;
          background: #e53935;
          color: #000;
          font-weight: 700;
          border-radius: 16px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .cta-button:hover {
          background: #fff;
          color: #000;
        }

        @keyframes float-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
