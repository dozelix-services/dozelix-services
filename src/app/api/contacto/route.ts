import { Resend } from "resend"
import { NextResponse } from "next/server"
import { siteConfig } from "@/data/site"
import {
  validateContactLead,
  TIPO_PROYECTO_LABELS,
  PRESUPUESTO_LABELS,
  type ContactLead,
} from "@/lib/contact-form"

export const runtime = "nodejs"

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function buildText(lead: ContactLead): string {
  return [
    `Nueva cotización desde ${siteConfig.name}`,
    "",
    `Nombre: ${lead.nombre}`,
    `Correo: ${lead.email}`,
    `WhatsApp/teléfono: ${lead.whatsapp || "—"}`,
    `Tipo de proyecto: ${TIPO_PROYECTO_LABELS[lead.tipoProyecto]}`,
    `Presupuesto estimado: ${lead.presupuesto ? PRESUPUESTO_LABELS[lead.presupuesto] : "—"}`,
    "",
    "Mensaje:",
    lead.mensaje,
    "",
    "Responde directamente a este correo: el reply-to apunta al visitante.",
  ].join("\n")
}

function buildHtml(lead: ContactLead): string {
  const filas: Array<[string, string]> = [
    ["Nombre", lead.nombre],
    ["Correo", lead.email],
    ["WhatsApp/teléfono", lead.whatsapp || "—"],
    ["Tipo de proyecto", TIPO_PROYECTO_LABELS[lead.tipoProyecto]],
    ["Presupuesto estimado", lead.presupuesto ? PRESUPUESTO_LABELS[lead.presupuesto] : "—"],
  ]
  const filasHtml = filas
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("")
  return `<p><strong>Nueva cotización desde ${escapeHtml(siteConfig.name)}</strong></p><table>${filasHtml}</table><p style="margin-top:16px"><strong>Mensaje:</strong></p><p style="white-space:pre-wrap">${escapeHtml(lead.mensaje)}</p><p style="color:#555">Responde directamente a este correo: el reply-to apunta al visitante.</p>`
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "El cuerpo debe ser JSON válido." }, { status: 400 })
  }

  // Honeypot anti-spam: si el campo oculto viene lleno, fingir éxito sin enviar.
  const raw = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>
  if (typeof raw.empresa === "string" && raw.empresa.trim() !== "") {
    return NextResponse.json({ ok: true })
  }

  const validation = validateContactLead(body)
  if (!validation.ok) {
    return NextResponse.json({ ok: false, errors: validation.errors }, { status: 400 })
  }
  const lead = validation.data

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("[contacto] RESEND_API_KEY no configurada")
    return NextResponse.json(
      { ok: false, error: "El correo no está configurado todavía. Escríbenos a contacto@dozelix.cl." },
      { status: 503 },
    )
  }

  const resend = new Resend(apiKey)
  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM ?? `Dozelix services <contacto@mail.dozelix.cl>`,
    to: process.env.CONTACT_TO ?? siteConfig.contactEmail,
    replyTo: lead.email,
    subject: `Nueva cotización web: ${TIPO_PROYECTO_LABELS[lead.tipoProyecto]} — ${lead.nombre}`,
    text: buildText(lead),
    html: buildHtml(lead),
  })

  if (error) {
    console.error("[contacto] Resend error:", error.message)
    return NextResponse.json(
      { ok: false, error: "No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos a contacto@dozelix.cl." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true, id: data?.id })
}
