import type { NextConfig } from "next"

const securityHeaders = [
  // Los orígenes GA4/Clarity/Meta solo se usan si el loader respectivo está
  // activo (env NEXT_PUBLIC_* + consentimiento analytics); sin ID no se carga
  // ningún script de esos vendors (ver src/components/analytics/*).
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.clarity.ms https://connect.facebook.net; script-src-elem 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.clarity.ms https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://app.cal.com; font-src 'self' data:; img-src 'self' data: https://app.cal.com https://plausible.io https://www.facebook.com; connect-src 'self' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com https://cloudflareinsights.com https://www.google-analytics.com https://*.google-analytics.com https://*.clarity.ms https://www.facebook.com https://connect.facebook.net https://vitals.vercel-insights.com; frame-src 'self' https://app.cal.com https://vercel.live; form-action 'none'; frame-ancestors 'none'; base-uri 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
]

const nextConfig: NextConfig = {
  // Dev en LAN (teléfono u otro equipo por http://192.168.x.x:<puerto>):
  // sin esto Next 16 bloquea los recursos de dev desde orígenes que no
  // son localhost y la página no hidrata (botones inertes, p. ej. el
  // toggle de tema). Solo aplica a `next dev`; en producción no existe.
  allowedDevOrigins: ["192.168.1.9", "192.168.1.*"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "clsx", "tailwind-merge"],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  poweredByHeader: false,
  // Única fuente de headers de seguridad y redirect de host (vercel.json conserva solo build + cache de estáticos)
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
  async rewrites() {
    return [
      {
        source: "/.well-known/security.txt",
        destination: "/security.txt",
      },
    ]
  },
  async redirects() {
    return [
      {
        // La antigua página de empresa (2026-12-12) volvió a personal:
        // Dozelix es marca personal de Samuel (ticket 0006).
        source: "/empresa",
        destination: "/sobre-mi",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "dozelix.cl" }],
        destination: "https://www.dozelix.cl/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
