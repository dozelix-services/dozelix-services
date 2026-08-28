export type Consent = {
  necessary: true
  analytics: boolean
  decided: boolean
}

export const STORAGE_KEY = "dozelix:consent"

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Consent
  } catch {
    return null
  }
}

export function writeConsent(c: Consent): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c))
  window.dispatchEvent(new CustomEvent("dozelix:consent", { detail: c }))
}
