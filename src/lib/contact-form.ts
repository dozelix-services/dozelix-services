// Validación del formulario de contacto (compartida por cliente y API route).

export const TIPOS_PROYECTO = ["pagina-web", "tienda-online", "sistema-a-medida", "otro"] as const
export type TipoProyecto = (typeof TIPOS_PROYECTO)[number]

export const PRESUPUESTOS = ["menos-500k", "500k-1m", "1m-3m", "mas-3m", "por-definir"] as const
export type Presupuesto = (typeof PRESUPUESTOS)[number]

export interface ContactLead {
  nombre: string
  email: string
  whatsapp: string
  tipoProyecto: TipoProyecto
  presupuesto: Presupuesto | ""
  mensaje: string
}

export type ContactValidation =
  | { ok: true; data: ContactLead }
  | { ok: false; errors: Partial<Record<keyof ContactLead, string>> }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WHATSAPP_RE = /^[+\d][\d\s()-]{6,29}$/

function texto(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

export function validateContactLead(input: unknown): ContactValidation {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>
  const errors: Partial<Record<keyof ContactLead, string>> = {}

  const nombre = texto(raw.nombre)
  if (nombre.length < 2) errors.nombre = "Cuéntanos tu nombre (mínimo 2 caracteres)."
  else if (nombre.length > 80) errors.nombre = "El nombre es demasiado largo."

  const email = texto(raw.email).toLowerCase()
  if (!EMAIL_RE.test(email)) errors.email = "Ingresa un correo válido para responderte."
  else if (email.length > 254) errors.email = "El correo es demasiado largo."

  const whatsapp = texto(raw.whatsapp)
  if (whatsapp && !WHATSAPP_RE.test(whatsapp)) {
    errors.whatsapp = "Revisa el teléfono: solo dígitos, + y guiones."
  }

  const tipoRaw = texto(raw.tipoProyecto)
  if (!(TIPOS_PROYECTO as readonly string[]).includes(tipoRaw)) {
    errors.tipoProyecto = "Elige el tipo de proyecto que necesitas."
  }

  const presupuestoRaw = texto(raw.presupuesto)
  if (presupuestoRaw && !(PRESUPUESTOS as readonly string[]).includes(presupuestoRaw)) {
    errors.presupuesto = "Elige un rango de presupuesto válido."
  }

  const mensaje = texto(raw.mensaje)
  if (mensaje.length < 10) errors.mensaje = "Cuéntanos un poco más (mínimo 10 caracteres)."
  else if (mensaje.length > 2000) errors.mensaje = "El mensaje es demasiado largo (máximo 2.000 caracteres)."

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return {
    ok: true,
    data: {
      nombre,
      email,
      whatsapp,
      tipoProyecto: tipoRaw as TipoProyecto,
      presupuesto: presupuestoRaw as Presupuesto | "",
      mensaje,
    },
  }
}

export const TIPO_PROYECTO_LABELS: Record<TipoProyecto, string> = {
  "pagina-web": "Página web / sitio corporativo",
  "tienda-online": "Tienda online (e-commerce)",
  "sistema-a-medida": "Sistema a medida",
  otro: "Otro / aún no lo sé",
}

export const PRESUPUESTO_LABELS: Record<Presupuesto, string> = {
  "menos-500k": "Menos de $500.000 CLP",
  "500k-1m": "$500.000 – $1.000.000 CLP",
  "1m-3m": "$1.000.000 – $3.000.000 CLP",
  "mas-3m": "Más de $3.000.000 CLP",
  "por-definir": "Prefiero hablarlo en la reunión",
}
