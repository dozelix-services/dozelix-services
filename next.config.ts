import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@base-ui/react"],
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
