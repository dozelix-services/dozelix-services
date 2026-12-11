import { ImageResponse } from "@vercel/og"

export const runtime = "nodejs"
export const alt = "dozelix Services — Desarrollo web para PyMEs en Chile"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          justifyContent: "center",
          background: "#12151c",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "rgba(101, 137, 236, 0.10)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(110, 207, 181, 0.08)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 100,
            height: 100,
            borderRadius: 24,
            background: "#2455db",
            color: "#ffffff",
            fontSize: 48,
            fontWeight: 900,
            marginBottom: 24,
            boxShadow: "0 0 40px rgba(36, 85, 219, 0.35)",
          }}
        >
          D
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            fontSize: 60,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#eef1f8",
          }}
        >
          <span>dozelix</span>
          <span style={{ color: "#6ecfb5" }}>Services</span>
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#9aa5b8",
            marginTop: 16,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          Desarrollo web para PyMEs en Chile
        </div>
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 32,
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
              color: "#6589ec",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6589ec" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            <span style={{ fontSize: 16, color: "#9aa5b8", letterSpacing: "0.1em" }}>
              next.js · react · typescript · tailwind
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
