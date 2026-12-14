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
          {/* Marca «D >_» (2026-12-14): misma geometría que
              public/brand/mark.svg, en SVG inline para @vercel/og */}
          <svg width="78" height="84" viewBox="251 176 603 648">
            <path
              fillRule="evenodd"
              fill="#6475CE"
              stroke="#13182A"
              strokeWidth="8"
              strokeLinejoin="round"
              d="M270 195H515C710 195 835 315 835 500C835 685 710 805 515 805H270ZM355 275V725H510C660 725 745 635 745 500C745 365 660 275 510 275Z"
            />
            <path
              fill="#45B890"
              stroke="#13182A"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M340 375C350 365 368 365 378 377L478 482C488 492 488 508 478 518L378 623C368 635 350 635 340 625C329 615 329 598 340 586L422 500L340 414C329 402 329 385 340 375Z"
            />
            <rect
              x="440"
              y="582"
              width="165"
              height="52"
              rx="26"
              fill="#45B890"
              stroke="#13182A"
              strokeWidth="10"
            />
          </svg>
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
