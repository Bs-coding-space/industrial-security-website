export default function BrigadasPage() {
  return (
    <>
      <style>{`
        @keyframes floatIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page {
          min-height: 100vh;
          background: linear-gradient(180deg, #0e0e0e, #151515);
          color: #f5f5f5;
          animation: floatIn 0.6s ease-out;
        }

        .hero {
          padding: 7rem 1rem;
          background: linear-gradient(135deg, #f97316, #ea580c);
          text-align: center;
          color: #000;
        }

        .hero h1 {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 1.5rem;
        }

        .hero p {
          max-width: 800px;
          margin: auto;
          font-size: 1.2rem;
          line-height: 1.7;
        }

        .section {
          padding: 6rem 1rem;
        }

        .container {
          max-width: 1100px;
          margin: auto;
        }

        .section-title {
          text-align: center;
          font-size: 2.4rem;
          font-weight: 800;
          color: #f97316;
          margin-bottom: 4rem;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
        }

        .card {
          background: linear-gradient(160deg, #1f1f1f, #111);
          border: 1px solid rgba(249,115,22,0.4);
          border-radius: 18px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(249,115,22,0.35);
        }

        .card h3 {
          color: #f97316;
          font-size: 1.3rem;
          margin-bottom: 0.8rem;
        }

        .card p {
          color: #d4d4d4;
          line-height: 1.7;
        }

        .highlight {
          background: rgba(249,115,22,0.08);
          border: 1px solid rgba(249,115,22,0.4);
          border-radius: 20px;
          padding: 2.5rem;
        }

        .highlight ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .highlight li {
          margin-bottom: 0.8rem;
          color: #e5e5e5;
        }

        .footer-hero {
          padding: 7rem 1rem;
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: #000;
          text-align: center;
        }

        .footer-hero h2 {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 1.2rem;
        }

        .footer-hero p {
          max-width: 750px;
          margin: auto;
          font-size: 1.1rem;
          line-height: 1.6;
        }
      `}</style>

      <main className="page">
        {/* HERO */}
        <section className="hero">
          <h1>Brigadas de Emergencia</h1>
          <p>
            Formación integral de brigadas especializadas para la respuesta
            efectiva ante incendios, evacuaciones, rescate y primeros auxilios,
            orientada a entornos industriales y operativos reales.
          </p>
        </section>

        {/* FUNCIONES */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">
              Funciones de la Brigada de Emergencia
            </h2>

            <div className="grid">
              <div className="card">
                <h3>Control de Incendios</h3>
                <p>
                  Intervención inicial ante conatos de incendio mediante el uso
                  correcto de extintores, mangueras y equipos básicos de control.
                </p>
              </div>

              <div className="card">
                <h3>Evacuación del Personal</h3>
                <p>
                  Organización y guía segura del personal hacia zonas de reunión,
                  evitando el pánico y reduciendo riesgos innecesarios.
                </p>
              </div>

              <div className="card">
                <h3>Primeros Auxilios</h3>
                <p>
                  Atención inmediata a personas lesionadas hasta la llegada de
                  personal médico especializado.
                </p>
              </div>

              <div className="card">
                <h3>Rescate Básico</h3>
                <p>
                  Apoyo en maniobras de rescate sin comprometer la seguridad del
                  brigadista ni del entorno.
                </p>
              </div>

              <div className="card">
                <h3>Comunicación en Emergencias</h3>
                <p>
                  Transmisión clara y oportuna de información para una respuesta
                  coordinada durante la emergencia.
                </p>
              </div>

              <div className="card">
                <h3>Prevención de Riesgos</h3>
                <p>
                  Identificación de condiciones inseguras y apoyo activo en
                  acciones preventivas dentro de la empresa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">Beneficios para la Empresa</h2>

            <p style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", color: "#d4d4d4", lineHeight: 1.7 }}>
              Contar con brigadas capacitadas reduce el impacto de incidentes,
              protege la vida del personal, minimiza pérdidas materiales y
              fortalece la cultura de seguridad en la organización.
            </p>
          </div>
        </section>

        {/* ALCANCE */}
        <section className="section">
          <div className="container grid">
            <div>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                Alcance del Servicio
              </h2>
              <p style={{ color: "#d4d4d4", lineHeight: 1.7 }}>
                La capacitación está dirigida a empresas industriales,
                comerciales y logísticas que requieren preparación ante
                situaciones críticas y escenarios de alto riesgo.
              </p>
              <p style={{ color: "#d4d4d4", lineHeight: 1.7 }}>
                Incluye formación teórica, práctica operativa y simulaciones
                controladas.
              </p>
            </div>

            <div className="highlight">
              <ul>
                <li>✔ Entrenamiento presencial especializado</li>
                <li>✔ Certificación interna emitida por la empresa</li>
                <li>✔ Instructores con experiencia en campo</li>
                <li>✔ Enfoque preventivo y operativo</li>
                <li>✔ Adaptado a riesgos reales</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CIERRE */}
        <section className="footer-hero">
          <h2>Preparación que protege vidas</h2>
          <p>
            La correcta formación de brigadas de emergencia es clave para una
            respuesta eficaz, organizada y segura ante cualquier situación
            crítica dentro de la empresa.
          </p>
        </section>
      </main>
    </>
  );
}
