/**
 * Consent-gated analytics.
 *
 * - `consent` is persisted in a first-party cookie and mirrored in useState so
 *   every component (banner, GTM plugin) shares one reactive value.
 * - `track()` always pushes to window.dataLayer. Events pushed before GTM loads
 *   are queued in the array and replayed by GTM once the container boots, so
 *   nothing is lost — but nothing is *sent* until the user accepts.
 */
export type ConsentState = 'granted' | 'denied' | null

type DataLayerEvent = { event: string; [key: string]: unknown }

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export function useConsent() {
  const cookie = useCookie<ConsentState>('lumen-consent', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 180,
    sameSite: 'lax',
  })
  const consent = useState<ConsentState>('consent', () => cookie.value ?? null)
  // Prerendered pages serialize `null` into the payload; the real answer lives
  // in the browser cookie, so re-sync it on the client.
  if (import.meta.client && consent.value === null && cookie.value) consent.value = cookie.value

  function set(value: Exclude<ConsentState, null>) {
    cookie.value = value
    consent.value = value
  }

  return { consent: readonly(consent), accept: () => set('granted'), decline: () => set('denied') }
}

export function useAnalytics() {
  function track(event: string, params: Record<string, unknown> = {}) {
    if (import.meta.server) return
    window.dataLayer = window.dataLayer || []
    const payload: DataLayerEvent = { event, ...params }
    window.dataLayer.push(payload)
    if (import.meta.dev) console.info('[dataLayer]', payload)
  }

  return {
    track,
    trackCta: (label: string, location?: string) => track('cta_click', { label, location }),
  }
}
