// Simple analytics helper - Plausible cookieless-first
// Usage: track('cta_cal_click') -> plausible or dataLayer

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
  try {
    const w = window as unknown as {
      plausible?: (e: string, o?: { props?: Record<string, unknown> }) => void
      gtag?: (...args: unknown[]) => void
      dataLayer?: unknown[]
    }
    if (w.plausible) {
      w.plausible(event, props ? { props } : undefined)
      return
    }
    if (w.gtag) {
      w.gtag("event", event, props)
      return
    }
    // fallback console in dev
    if (process.env.NODE_ENV !== "production") {
      console.info("[analytics]", event, props)
    }
  } catch {}
}
