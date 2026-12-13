import type { NextConfig } from "next"

const securityHeaders = [
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com; script-src-elem 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://app.cal.com; font-src 'self' data:; img-src 'self' data: https://app.cal.com https://plausible.io; connect-src 'self' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com https://cloudflareinsights.com; frame-src 'self' https://app.cal.com https://vercel.live; form-action 'none'; frame-ancestors 'none'; base-uri 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
]

const nextConfig: NextConfig = {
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
        // La página personal «Sobre mí» pasó a página de empresa.
        source: "/sobre-mi",
        destination: "/empresa",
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
