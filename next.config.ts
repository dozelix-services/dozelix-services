import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  typescript: {
    // perf: flujo 1.md — sin rulesets en privado: solo Vercel salta tsc, local sigue validando
    // Vercel setea VERCEL=1, local pnpm build mantiene typecheck (seguridad sin branch protection)
    ignoreBuildErrors: !!process.env.VERCEL,
  },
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
        source: "/:path*",
        has: [{ type: "host", value: "dozelix.cl" }],
        destination: "https://www.dozelix.cl/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
