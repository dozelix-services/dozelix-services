"use client"

import { useState, useEffect, type ReactNode } from "react"
import { Calendar, X, ExternalLink } from "lucide-react"

interface CalPopupProps {
  calLink?: string
  namespace?: string
  children?: ReactNode
}

export function CalPopup({
  calLink = "dozelix/reunion",
  children,
}: CalPopupProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    if (isOpen) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const fullCalUrl = calLink.startsWith("http")
    ? calLink
    : `https://cal.com/${calLink}`

  const embedUrl = `${fullCalUrl}?embed=true&layout=month_view`

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="inline-block w-full sm:w-auto cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            setIsOpen(true)
          }
        }}
      >
        {children}
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in-0 duration-200"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] max-h-[750px] bg-card border border-border/80 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-border/80 bg-background/95 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shadow-sm">
                  <Calendar className="size-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Agendar reunión con Diavel</h3>
                  <p className="text-xs text-muted-foreground">Selecciona el día y hora para nuestra videollamada</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={fullCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
                  title="Si el calendario no carga por las restricciones del navegador integrado, ábrelo en una nueva pestaña"
                >
                  <ExternalLink className="size-3.5" />
                  <span className="hidden sm:inline">Abrir en nueva pestaña</span>
                  <span className="sm:hidden">Abrir</span>
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-muted/80 hover:bg-muted text-foreground transition-colors shadow-sm"
                  aria-label="Cerrar modal"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 w-full relative bg-background overflow-hidden">
              <iframe
                src={embedUrl}
                className="w-full h-full border-0"
                title="Calendario de reservas Diavel"
                allow="camera; microphone; autoplay; encrypted-media; fullscreen; display-capture"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

