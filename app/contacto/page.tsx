'use client'

import { Mail, Phone } from 'lucide-react'

export default function ContactoPage() {
  const email = 'eimindustrialsexurityweb@gmail.com'
  const whatsapp = '51920285090'

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-24"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
        animation: 'float-in-up 0.6s ease-out forwards',
      }}
    >
      <section className="w-full max-w-4xl space-y-16">

        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-primary">
            Contáctanos
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Escríbenos para recibir información detallada sobre nuestros
            servicios de capacitación, entrenamiento y seguridad industrial.
            Nuestro equipo te responderá a la brevedad.
          </p>
        </header>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-4 hover:border-primary transition">
            <Mail className="w-10 h-10 mx-auto text-primary" />
            <h2 className="text-xl font-semibold">Correo electrónico</h2>
            <p className="text-muted-foreground">
              Para consultas formales, cotizaciones o información técnica,
              puedes escribirnos directamente a nuestro correo empresarial.
            </p>

            <a
              href={`mailto:${email}?subject=Consulta%20Servicios%20EDM%20Industrial%20Security`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition"
            >
              Enviar correo
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-4 hover:border-accent transition">
            <Phone className="w-10 h-10 mx-auto text-accent" />
            <h2 className="text-xl font-semibold">WhatsApp</h2>
            <p className="text-muted-foreground">
              Si necesitas atención rápida o deseas coordinar una capacitación,
              contáctanos directamente vía WhatsApp.
            </p>

            <a
              href={`https://wa.me/${whatsapp}?text=Hola,%20deseo%20información%20sobre%20sus%20servicios%20de%20seguridad%20industrial`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:scale-105 transition"
            >
              Abrir WhatsApp
            </a>
          </div>
        </div>

        {/* Footer text */}
        <div className="text-center text-muted-foreground text-sm max-w-2xl mx-auto">
          <p>
            E&M Industrial Security opera desde Lima, Lurín – Perú, brindando
            servicios presenciales según los requerimientos de cada empresa y
            sector industrial.
          </p>
        </div>

      </section>
    </main>
  )
}
