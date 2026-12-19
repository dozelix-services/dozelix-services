import { ImageResponse } from "@vercel/og"

export const runtime = "nodejs"
export const alt = "Dozelix services — Samuel, desarrollo web y software para PyMEs en Chile"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Estilo terminal geométrico marino (ticket 0003): composición centrada y
// equilibrada sobre fondo claro, azul marino profundo + verde azulado
// oscuro con contorno gris medio. HEX equivalentes a los tokens de
// src/css/main.css (primary-strong, secondary-strong, outline, border);
// @vercel/og renderiza con su fuente interna, sin webfont cargada.
export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f2f3f8",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          {/* Marca «D >_» (2026-12-14): misma geometría que
              public/brand/mark.svg, en SVG inline para @vercel/og */}
          <svg width="90" height="96" viewBox="141 75 819 875">
            <path
              fillRule="evenodd"
              fill="#ffffff"
              d="M156 90H609.5L820 190L945 392.5V632.5L820 835L609.5 935H156ZM293 228H522.8A284.5 284.5 0 0 1 522.8 797H293Z"
            />
            <path
              fillRule="evenodd"
              fill="#0f265c"
              d="M172.5 106.5V918.5H605.8L808.5 822.2L928.5 627.8V397.2L808.5 202.8L605.8 106.5ZM276.5 211.5H522.8A301 301 0 0 1 522.8 813.5H276.5Z"
            />
            <path
              fill="#ffffff"
              d="M176.2 316.5L350.9 512.5L176.2 708.5H312.4L487.1 512.5L312.4 316.5Z"
            />
            <path
              fill="#124f59"
              d="M213 333L373 512.5L213 692H305L465 512.5L305 333Z"
            />
            <path fill="#ffffff" d="M427.1 608.5L357.6 710.5H584.3L655.3 608.5Z" />
            <path fill="#124f59" d="M435.8 625H623.7L575.7 694H388.8Z" />
          </svg>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#191e29",
            }}
          >
            <span>Dozelix</span>
            <span style={{ color: "#124f59", marginLeft: 16 }}>services</span>
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "#191e29",
            }}
          >
            Desarrollo web y software para PyMEs
          </div>
          <div
            style={{
              fontSize: 19,
              color: "#5b6474",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Concepción, Chile
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            borderTop: "2px solid #aeb4c2",
            paddingTop: 28,
            fontSize: 20,
            color: "#3c4457",
          }}
        >
          <span>Entrega 5–10 días hábiles</span>
          <span>Pago por hitos</span>
          <span>Sin suscripción</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
