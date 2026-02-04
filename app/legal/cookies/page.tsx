'use client'

import { useState } from 'react'

export default function CookiesPage() {
  const [accepted, setAccepted] = useState(false)

  const aceptar = () => {
    localStorage.setItem('cookiesAccepted', 'true')
    setAccepted(true)
  }

  return (
    <main className="px-6 py-16 bg-card min-h-screen">
      <div className="max-w-4xl mx-auto space-y-10">

        <h1 className="text-4xl font-bold text-orange-400">
          Política de Cookies
        </h1>

        <div className="bg-background border border-border rounded-xl p-6 space-y-6 max-h-[500px] overflow-y-auto">
          <p>
            Este sitio utiliza cookies con fines técnicos y de mejora
            de experiencia del usuario.
          </p>

          <p>
            Las cookies permiten recordar preferencias de navegación
            y analizar el uso del sitio para optimizar su funcionamiento.
          </p>

          <p>
            EDM Industrial Security no utiliza cookies con fines
            publicitarios externos ni de terceros.
          </p>

          <p>
            El usuario puede deshabilitar las cookies desde la
            configuración de su navegador.
          </p>
        </div>

        {!accepted ? (
          <button
            onClick={aceptar}
            className="px-8 py-3 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition"
          >
            Aceptar cookies
          </button>
        ) : (
          <p className="text-green-500 font-semibold">
            ✔ Cookies aceptadas
          </p>
        )}

      </div>
    </main>
  )
}
