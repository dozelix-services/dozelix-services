import { ImageResponse } from "@vercel/og"

export const runtime = "nodejs"
export const alt = "dozelix Services — Tienda de servicios web para PyMEs en Chile"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Anti-SLOP: lockup plano sobre papel, sin orbes con blur ni glow.
// La tienda se lee como ficha: marca, rubro y condiciones de compra.
export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2f3f8",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 8,
              background: "#2455db",
              color: "#ffffff",
              fontSize: 44,
              fontWeight: 900,
            }}
          >
            <span>d</span>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#35C9A7",
                marginLeft: 3,
                marginTop: 18,
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#171c29",
            }}
          >
            <span>dozelix</span>
            <span style={{ color: "#1f6f5c", marginLeft: 14 }}>Services</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "#171c29",
            }}
          >
            Tienda de servicios web para PyMEs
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
            borderTop: "2px solid #d5d9e4",
            paddingTop: 28,
            fontSize: 20,
            color: "#3c4457",
          }}
        >
          <span>Entrega 5–10 días hábiles</span>
          <span style={{ marginLeft: 36 }}>Pago 50% + 50%</span>
          <span style={{ marginLeft: 36 }}>Sin suscripción</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
