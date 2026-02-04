'use client'

import { useState } from 'react'

export default function TerminosPage() {
  const [accepted, setAccepted] = useState(false)

  const aceptar = () => {
    localStorage.setItem('termsAccepted', 'true')
    setAccepted(true)
  }

  return (
    <main className="px-6 py-16 bg-card min-h-screen">
      <div className="max-w-4xl mx-auto space-y-10">

        <h1 className="text-4xl font-bold text-orange-400">
          Términos y Condiciones
        </h1>

        <div className="bg-background border border-border rounded-xl p-6 space-y-6 max-h-[500px] overflow-y-auto">
          <p>
            El presente documento regula el acceso y uso del sitio web
            de E&M Industrial Security. Al navegar por este sitio, el
            usuario acepta los términos aquí descritos.
          </p>

          <p>
            La información contenida tiene fines informativos y
            comerciales relacionados con servicios de capacitación,
            entrenamiento y seguridad industrial.
          </p>

          <p>
            E&M Industrial Security no garantiza que la información
            publicada sustituya evaluaciones técnicas o profesionales
            específicas en cada entorno laboral.
          </p>

          <p>
            El uso indebido del contenido publicado será
            responsabilidad exclusiva del usuario.
          </p>

          <p>
            Todos los textos, diseños y contenidos son propiedad de
            E&M Industrial Security.
          </p>
        </div>

        {!accepted ? (
          <button
            onClick={aceptar}
            className="px-8 py-3 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition"
          >
            Acepto los términos
          </button>
        ) : (
          <p className="text-green-500 font-semibold">
            ✔ Términos aceptados
          </p>
        )}

      </div>
    </main>
  )
}
