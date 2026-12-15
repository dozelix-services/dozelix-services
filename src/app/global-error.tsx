"use client"

import { useEffect } from "react"
import { fontVariables } from "@/lib/fonts"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="es-CL" className={fontVariables}>
      <body className="bg-background text-foreground font-sans antialiased flex items-center justify-center min-h-screen p-6">
        <div className="max-w-md text-center space-y-4">
          <h2 className="text-2xl font-bold">Ocurrió un error inesperado</h2>
          <p className="text-muted-foreground text-sm">
            Ha sucedido un problema al cargar la aplicación. Por favor, intenta nuevamente.
          </p>
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  )
}
