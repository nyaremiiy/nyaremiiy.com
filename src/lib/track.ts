/**
 * Analytics events, provider-agnostic. The site has no analytics yet: until one is added
 * (Google Analytics / GTM via `dataLayer`, Plausible or Umami), these calls do nothing.
 * Never pass personal data (names, phones, messages) — only what was asked for and where.
 *
 * Events: phone_click, telegram_click, form_open, lead_submit, service_view.
 */
export type TrackParams = Record<string, string | number>;

declare global {
  interface Window {
    nyrTrack?: (name: string, params?: TrackParams) => void;
  }
}

export function track(name: string, params: TrackParams = {}) {
  if (typeof window !== "undefined") window.nyrTrack?.(name, params);
}
