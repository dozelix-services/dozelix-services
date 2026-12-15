// Simple analytics helper - Plausible cookieless-first, fan-out a GA4/Meta.
// Usage: track('cta_cal_click') -> plausible + gtag (si están cargados).
// Los loaders (components/analytics/*) solo existen con consentimiento
// analytics y, para GA4/Clarity/Meta, con su ID en env; si un vendor no
// está activo, su global simplemente no existe y el evento no le llega.

export type AnalyticsEvent =
  | "cta_cal_click"
  | "cta_explorar_servicios"
  | "cta_agendar_asesoria"
  | "conversion-cal-booking"
  | "conversion-gracias-view"
  | "lead_submit"
  | "nav_click"
  | "cookie_accept"
  | "cookie_reject"

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>) {
  const w = window as unknown as {
    plausible?: (e: string, o?: { props?: Record<string, unknown> }) => void
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }

  try {
    w.plausible?.(event, props ? { props } : undefined)
  } catch {}
  try {
    w.gtag?.("event", event, props)
  } catch {}
  // Meta Pixel: el único evento estándar con equivalente directo acá.
  if (event === "lead_submit") {
    try {
      w.fbq?.("track", "Lead")
    } catch {}
  }

  // fallback console in dev
  if (!w.plausible && !w.gtag && process.env.NODE_ENV !== "production") {
    console.info("[analytics]", event, props)
  }
}
