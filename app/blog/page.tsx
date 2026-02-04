export default function BlogPage() {
  return (
    <>
      <style>{`
        .blog-page {
          min-height: 100vh;
          background: linear-gradient(180deg, #0f0f0f, #1a1a1a);
          color: #f5f5f5;
          padding-bottom: 6rem;
          animation: floatIn 0.6s ease-out;
        }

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

        .hero {
          padding: 6rem 1rem;
          text-align: center;
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #000;
        }

        .hero h1 {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .hero p {
          max-width: 700px;
          margin: auto;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .posts {
          max-width: 900px;
          margin: 4rem auto 0;
          padding: 0 1rem;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .post {
          background: linear-gradient(160deg, #1f1f1f, #111);
          border: 1px solid rgba(249,115,22,0.4);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .post:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(249,115,22,0.3);
        }

        .post h2 {
          color: #f97316;
          font-size: 1.6rem;
          margin-bottom: 0.5rem;
        }

        .date {
          display: inline-block;
          margin-bottom: 1rem;
          font-size: 0.75rem;
          padding: 0.3rem 0.7rem;
          border-radius: 999px;
          background: rgba(249,115,22,0.15);
          color: #f97316;
        }

        .post p {
          line-height: 1.7;
          margin-bottom: 0.8rem;
          color: #d4d4d4;
        }

        .footer {
          margin-top: 6rem;
          padding: 4rem 1rem;
          text-align: center;
          border-top: 1px solid rgba(249,115,22,0.3);
          background: #111;
        }

        .footer h3 {
          color: #f97316;
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .footer p {
          max-width: 600px;
          margin: auto;
          color: #bdbdbd;
          line-height: 1.6;
        }
      `}</style>

      <main className="blog-page">
        {/* HERO */}
        <section className="hero">
          <h1>Blog de Seguridad Industrial</h1>
          <p>
            Artículos técnicos, prevención de riesgos y experiencias reales
            aplicadas a la seguridad industrial y la respuesta ante emergencias.
          </p>
        </section>

        {/* POSTS */}
        <section className="posts">
          <article className="post">
            <h2>La importancia de las brigadas de emergencia</h2>
            <span className="date">Noviembre 2025</span>
            <p>
              Las brigadas de emergencia son fundamentales para actuar de manera
              inmediata ante incendios, evacuaciones y accidentes laborales.
            </p>
            <p>
              Un equipo entrenado permite controlar situaciones críticas en los
              primeros minutos, reduciendo daños humanos y materiales, además
              de apoyar a los servicios externos.
            </p>
          </article>

          <article className="post">
            <h2>Trabajos de alto riesgo: control y prevención</h2>
            <span className="date">Julio 2025</span>
            <p>
              Actividades como trabajos en altura, espacios confinados y trabajos
              calientes presentan riesgos elevados si no se gestionan correctamente.
            </p>
            <p>
              La capacitación técnica, el uso correcto de EPP y la aplicación de
              procedimientos seguros son claves para evitar accidentes graves.
            </p>
          </article>

          <article className="post">
            <h2>Capacitación como pilar de la seguridad laboral</h2>
            <span className="date">Enero 2026</span>
            <p>
              La formación continua del personal mejora la capacidad de respuesta
              ante emergencias y fortalece la cultura preventiva.
            </p>
            <p>
              Una empresa capacitada protege a su equipo, cumple estándares y
              garantiza operaciones más seguras y eficientes.
            </p>
          </article>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <h3>Seguridad que se aprende</h3>
          <p>
            En E&M Industrial Security compartimos conocimiento práctico para
            reducir riesgos, proteger vidas y fortalecer la seguridad en el
            entorno industrial.
          </p>
        </footer>
      </main>
    </>
  );
}
