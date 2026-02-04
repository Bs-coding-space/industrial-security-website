import Link from "next/link";

export default function MatpelPage() {
  return (
    <main className="w-full bg-background text-foreground">

      {/* HERO */}
      <section className="w-full px-6 py-24 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-black mb-6">
            Manejo de Materiales Peligrosos (MATPEL)
          </h1>

          <p className="text-lg md:text-xl text-black/90 mb-10">
            Entrenamiento especializado para la identificación, manipulación y
            respuesta ante incidentes con materiales peligrosos en entornos
            industriales.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#riesgos"
              className="px-6 py-3 bg-black text-orange-400 font-semibold rounded-xl hover:bg-orange-700 hover:text-black transition"
            >
              Riesgos
            </a>
            <a
              href="#procedimientos"
              className="px-6 py-3 bg-orange-300 text-black font-semibold rounded-xl hover:bg-orange-200 transition"
            >
              Procedimientos
            </a>
            <a
              href="#respuesta"
              className="px-6 py-3 bg-black text-orange-400 font-semibold rounded-xl hover:bg-orange-700 hover:text-black transition"
            >
              Respuesta
            </a>
          </div>
        </div>
      </section>

      {/* RIESGOS */}
      <section id="riesgos" className="px-6 py-20 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-orange-400 mb-12">
            Riesgos Asociados a MATPEL
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Riesgos Químicos",
                "Exposición a sustancias tóxicas, corrosivas o inflamables que pueden afectar la salud."
              ],
              [
                "Riesgos Físicos",
                "Explosiones, incendios o reacciones violentas por manejo inadecuado."
              ],
              [
                "Riesgos Ambientales",
                "Contaminación del suelo, aire y agua por derrames o fugas."
              ],
              [
                "Riesgos Operativos",
                "Fallas en procesos por falta de identificación correcta del material."
              ],
              [
                "Riesgos Humanos",
                "Lesiones, intoxicaciones o daños permanentes al personal."
              ],
              [
                "Riesgos Legales",
                "Sanciones por incumplimiento de normas de seguridad industrial."
              ]
            ].map(([title, text], i) => (
              <div
                key={i}
                className="bg-background border-l-4 border-orange-500 rounded-xl p-6 shadow-md hover:shadow-orange-500/30 transition"
              >
                <h3 className="text-xl font-semibold text-orange-400 mb-3">
                  {title}
                </h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCEDIMIENTOS */}
      <section
        id="procedimientos"
        className="px-6 py-20 bg-gradient-to-b from-orange-500/10 to-orange-600/20"
      >
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-bold text-orange-400 mb-4">
              Procedimientos Seguros
            </h2>

            <p className="mb-4">
              La capacitación en MATPEL contempla procedimientos claros para la
              manipulación segura de sustancias peligrosas, reduciendo riesgos
              operativos y humanos.
            </p>

            <p>
              Se enseña la correcta identificación, almacenamiento y transporte
              de materiales peligrosos según su clasificación.
            </p>
          </div>

          <div className="bg-card border border-orange-500/40 rounded-xl p-6">
            <ul className="space-y-3">
              <li>✔ Identificación de materiales peligrosos</li>
              <li>✔ Uso correcto de EPP</li>
              <li>✔ Señalización y rotulado</li>
              <li>✔ Almacenamiento seguro</li>
              <li>✔ Control de derrames</li>
            </ul>
          </div>
        </div>
      </section>

      {/* RESPUESTA */}
      <section id="respuesta" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-orange-400 mb-12">
            Respuesta ante Emergencias MATPEL
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              [
                "Evaluación Inicial",
                "Identificación rápida del tipo de material y nivel de peligro."
              ],
              [
                "Control del Área",
                "Aislamiento de la zona y protección del personal."
              ],
              [
                "Acción Segura",
                "Aplicación de procedimientos para contener o neutralizar el riesgo."
              ]
            ].map(([title, text], i) => (
              <div
                key={i}
                className="bg-card rounded-xl p-6 border border-orange-500/40 shadow hover:shadow-orange-500/30 transition"
              >
                <h3 className="text-xl font-semibold text-orange-400 mb-3">
                  {title}
                </h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 bg-gradient-to-br from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-black mb-6">
            Capacitación MATPEL para tu empresa
          </h2>
          <p className="text-black/90 mb-8">
            Reduce riesgos y prepara a tu personal para actuar de forma segura.
          </p>

          <Link
            href="/contacto"
            className="inline-block px-8 py-4 bg-black text-orange-400 font-bold rounded-xl hover:bg-orange-700 hover:text-black transition"
          >
            Solicitar Información
          </Link>
        </div>
      </section>

    </main>
  );
}
