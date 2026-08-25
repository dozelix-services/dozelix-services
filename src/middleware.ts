import { NextResponse, type NextRequest } from "next/server"

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com; script-src-elem 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://app.cal.com; font-src 'self' data:; img-src 'self' data: https://app.cal.com https://plausible.io; connect-src 'self' https://app.cal.com https://vercel.live https://plausible.io https://static.cloudflareinsights.com https://cloudflareinsights.com; frame-src 'self' https://app.cal.com https://vercel.live; form-action 'none'; frame-ancestors 'none'; base-uri 'self'",
  },
]

export function middleware(_request: NextRequest) {
  const response = NextResponse.next()

  for (const { key, value } of securityHeaders) {
    response.headers.set(key, value)
  }

  return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon|apple-touch|android-chrome).*)"],
}
