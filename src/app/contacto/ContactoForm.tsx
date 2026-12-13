"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Send } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import {
  PRESUPUESTOS,
  PRESUPUESTO_LABELS,
  TIPO_PROYECTO_LABELS,
  TIPOS_PROYECTO,
  type ContactLead,
} from "@/lib/contact-form"

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"

// `verificacion` no viaja al servidor: es el desafío antispam local.
type Errors = Partial<Record<keyof ContactLead, string>> & { verificacion?: string }

/**
 * Desafío antispam propio (2026-12-13): operación aritmética chica que se
 * genera en el cliente al montar (sin mismatch SSR/hidratación) y se
 * valida antes de enviar; al fallar, se regenera. Sin servicios externos
 * ni llaves de API — un reCAPTCHA/Turnstile real requeriría claves del
 * proyecto y tocar la CSP. Complementa al honeypot, no lo reemplaza.
 */
function nuevoDesafio(): { a: number; b: number } {
  return {
    a: 2 + Math.floor(Math.random() * 8),
    b: 2 + Math.floor(Math.random() * 8),
  }
}

export function ContactoForm() {
  const router = useRouter()
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [tipoProyecto, setTipoProyecto] = useState("")
  const [presupuesto, setPresupuesto] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState("")
  const [sending, setSending] = useState(false)
  const [desafio, setDesafio] = useState<{ a: number; b: number } | null>(null)
  const [verificacion, setVerificacion] = useState("")

  useEffect(() => {
    setDesafio(nuevoDesafio())
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError("")
    setErrors({})

    if (!desafio || Number(verificacion) !== desafio.a + desafio.b) {
      setErrors({ verificacion: "Responde la operación de verificación para enviar." })
      setDesafio(nuevoDesafio())
      setVerificacion("")
      return
    }
    setSending(true)
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ nombre, email, whatsapp, tipoProyecto, presupuesto, mensaje, empresa }),
      })
      const data: { ok?: boolean; errors?: Errors; error?: string } | null = await res.json().catch(() => null)
      if (res.ok && data?.ok) {
        track("lead_submit", { tipo: tipoProyecto })
        router.push("/gracias")
        return
      }
      if (data?.errors) setErrors(data.errors)
      setFormError(data?.error ?? "No pudimos enviar tu mensaje. Intenta de nuevo en unos minutos.")
    } catch {
      setFormError("No pudimos enviar tu mensaje. Revisa tu conexión e intenta de nuevo.")
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">Cuéntanos tu proyecto</h2>
        <p className="text-sm text-muted-foreground">
          Respondemos en menos de 24 horas hábiles. Sin compromiso.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contacto-nombre" className="text-sm font-semibold text-foreground">Nombre</label>
          <input id="contacto-nombre" className={inputClass} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" autoComplete="name" />
          {errors.nombre && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.nombre}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contacto-email" className="text-sm font-semibold text-foreground">Correo electrónico</label>
          <input id="contacto-email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.cl" autoComplete="email" />
          {errors.email && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contacto-whatsapp" className="text-sm font-semibold text-foreground">
            WhatsApp <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <input id="contacto-whatsapp" type="tel" className={inputClass} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+56 9 ..." autoComplete="tel" />
          {errors.whatsapp && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.whatsapp}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contacto-presupuesto" className="text-sm font-semibold text-foreground">
            Presupuesto estimado <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <select id="contacto-presupuesto" className={inputClass} value={presupuesto} onChange={(e) => setPresupuesto(e.target.value)}>
            <option value="">Selecciona un rango</option>
            {PRESUPUESTOS.map((p) => (
              <option key={p} value={p}>{PRESUPUESTO_LABELS[p]}</option>
            ))}
          </select>
          {errors.presupuesto && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.presupuesto}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contacto-tipo" className="text-sm font-semibold text-foreground">Tipo de proyecto</label>
        <select id="contacto-tipo" className={inputClass} value={tipoProyecto} onChange={(e) => setTipoProyecto(e.target.value)}>
          <option value="">Selecciona una opción</option>
          {TIPOS_PROYECTO.map((t) => (
            <option key={t} value={t}>{TIPO_PROYECTO_LABELS[t]}</option>
          ))}
        </select>
        {errors.tipoProyecto && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.tipoProyecto}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contacto-mensaje" className="text-sm font-semibold text-foreground">Mensaje</label>
        <textarea
          id="contacto-mensaje"
          className={cn(inputClass, "min-h-28 resize-y")}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="¿Qué quieres construir? Cuéntanos tu idea, plazos y cualquier detalle útil."
        />
        {errors.mensaje && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.mensaje}</p>}
      </div>

      <div className="space-y-1.5 sm:max-w-xs">
        <label htmlFor="contacto-verificacion" className="text-sm font-semibold text-foreground">
          Verificación antispam{" "}
          <span className="font-normal text-muted-foreground">
            (¿cuánto es {desafio ? `${desafio.a} + ${desafio.b}` : "…"}?)
          </span>
        </label>
        <input
          id="contacto-verificacion"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={verificacion}
          onChange={(e) => setVerificacion(e.target.value)}
          placeholder="Resultado de la operación"
          autoComplete="off"
        />
        {errors.verificacion && <p className="text-xs text-red-600 dark:text-red-400" role="alert">{errors.verificacion}</p>}
      </div>

      {/* Honeypot anti-spam: campo oculto que los humanos no ven ni llenan */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="contacto-empresa">Empresa</label>
        <input id="contacto-empresa" tabIndex={-1} autoComplete="off" value={empresa} onChange={(e) => setEmpresa(e.target.value)} />
      </div>

      {formError && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{formError}</p>
      )}

      <button type="submit" disabled={sending} className={cn(buttonVariants({ size: "lg" }), "w-full gap-2 disabled:opacity-60")}>
        <Send className="size-4" aria-hidden="true" />
        {sending ? "Enviando…" : "Enviar cotización"}
      </button>
      <p className="text-xs text-muted-foreground text-center">
        Al enviar aceptas que te contactemos por este medio. Sin spam ni cesión de datos.
      </p>
    </form>
  )
}
