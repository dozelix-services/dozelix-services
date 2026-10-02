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
          background: "#12100e",
          fontFamily: `"JetBrains Mono", monospace`,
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
            background: "rgba(194, 185, 128, 0.08)",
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
            background: "rgba(0, 139, 139, 0.06)",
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
            background: "#C2B980",
            color: "#12100e",
            fontSize: 48,
            fontWeight: 900,
            marginBottom: 24,
            boxShadow: "0 0 40px rgba(194, 185, 128, 0.3)",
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
            color: "#f5f2ed",
          }}
        >
          <span>dozelix</span>
          <span style={{ color: "#C2B980" }}>Services</span>
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#a8a29e",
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
              color: "#C2B980",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C2B980" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            <span style={{ fontSize: 16, color: "#a8a29e", letterSpacing: "0.1em" }}>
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
