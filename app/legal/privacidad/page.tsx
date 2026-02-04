export default function PrivacidadPage() {
  return (
    <main className="w-full">

      {/* Header */}
      <section className="px-6 py-24 bg-gradient-to-br from-orange-500 to-red-600">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-black">
            Política de Privacidad
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-20 bg-card">
        <div className="max-w-4xl mx-auto space-y-8">

          <div className="bg-background border-l-4 border-orange-500 p-6 rounded-xl">
            <p className="text-muted-foreground">
              E&M Industrial Security respeta la privacidad de los usuarios
              y se compromete a proteger la información personal que se
              recopile a través de este sitio web.
            </p>
          </div>

          <div className="bg-background border border-orange-500/40 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-orange-400">
              Información recopilada
            </h2>
            <p className="text-muted-foreground">
              Podemos recopilar datos como nombre, correo electrónico y
              teléfono únicamente cuando el usuario los proporciona
              voluntariamente mediante formularios de contacto.
            </p>
          </div>

          <div className="bg-background border border-orange-500/40 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-orange-400">
              Uso de la información
            </h2>
            <p className="text-muted-foreground">
              La información recopilada se utiliza exclusivamente para
              fines de comunicación, atención al cliente y prestación
              de servicios relacionados con seguridad industrial.
            </p>
          </div>

          <div className="bg-background border border-orange-500/40 rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-orange-400">
              Protección de datos
            </h2>
            <p className="text-muted-foreground">
              E&M Industrial Security implementa medidas técnicas y
              organizativas para proteger los datos personales frente
              a accesos no autorizados.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
