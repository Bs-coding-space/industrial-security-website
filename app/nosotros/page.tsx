import Link from "next/link";

export default function NosotrosPage() {
  return (
    <main className="w-full text-foreground">

      {/* HERO */}
      <section className="w-full px-6 py-24 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-black mb-6">
            Nosotros
          </h1>

          <p className="text-lg md:text-xl text-black/90 max-w-3xl mx-auto">
            EDM Industrial Security inició operaciones en el año 2024,
            enfocándose en la capacitación, entrenamiento y servicios
            de seguridad industrial y preparación ante emergencias
            laborales.
          </p>
        </div>
      </section>

      {/* INFO GENERAL */}
      <section className="px-6 py-20 bg-card">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
          <div className="bg-background border-l-4 border-orange-500 rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-orange-400 mb-3">
              Nuestra actividad
            </h2>
            <p className="text-muted-foreground">
              Desarrollamos programas de formación orientados a trabajos
              de alto riesgo, seguridad y salud en el trabajo, con un
              enfoque práctico y adaptado a entornos industriales reales.
            </p>
          </div>

          <div className="bg-background border-l-4 border-orange-500 rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-orange-400 mb-3">
              Ubicación
            </h2>
            <p className="text-muted-foreground">
              Operamos desde Lima, distrito de Lurín – Perú, brindando
              servicios presenciales de acuerdo con las necesidades de
              cada empresa.
            </p>
          </div>
        </div>
      </section>

      {/* CERTIFICACIÓN */}
      <section className="px-6 py-20 bg-gradient-to-b from-orange-500/10 to-orange-600/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-orange-400 mb-8 text-center">
            Certificación interna
          </h2>

          <div className="bg-card border border-orange-500/40 rounded-xl p-6 shadow">
            <h3 className="text-xl font-semibold mb-3">
              Capacitación en trabajos de alto riesgo
            </h3>
            <p className="text-muted-foreground">
              Certificación interna emitida por EDM Industrial Security,
              como constancia de participación y aprobación en programas
              de capacitación relacionados con trabajos de alto riesgo.
            </p>
          </div>
        </div>
      </section>

      {/* NORMAS */}
      <section className="px-6 py-20 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-orange-400 mb-8 text-center">
            Normas y estándares
          </h2>

          <div className="bg-background border border-orange-500/40 rounded-xl p-6 shadow">
            <p className="text-muted-foreground">
              Nuestros programas de capacitación se alinean a buenas
              prácticas y lineamientos técnicos establecidos por normas
              reconocidas como ANSI y ASME, aplicadas de acuerdo con el
              contexto operativo de cada organización.
            </p>
          </div>
        </div>
      </section>

      {/* CTA BLOG / CONTACTO */}
      <section className="px-6 py-24 bg-gradient-to-br from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-black mb-6">
            Conoce más sobre nuestros servicios
          </h2>

          <p className="text-black/90 mb-10">
            Mantente informado o contáctanos para recibir asesoría
            personalizada en seguridad industrial.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/blog"
              className="px-8 py-4 bg-black text-orange-400 font-bold rounded-xl hover:bg-orange-700 hover:text-black transition"
            >
              Ir al Blog
            </Link>

            <Link
              href="/contacto"
              className="px-8 py-4 bg-orange-300 text-black font-bold rounded-xl hover:bg-orange-200 transition"
            >
              Contacto
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
