/**
 * Analytics events (brief §13). Pushes to `window.dataLayer`, so Google Tag Manager or GA4
 * picks them up once a container is added; until then the events just queue harmlessly.
 * Never put personal details (names, emails, phone numbers) in an event.
 */
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, data: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event, page: window.location.pathname, ...data });
}
