'use client';

export type AnalyticsEventName =
  | 'contact_click'
  | 'project_form_start'
  | 'project_form_submit'
  | 'service_page_view'
  | 'case_study_view'
  | 'calendar_booking'
  | 'qualified_lead'
  | 'proposal_sent';

export interface AttributionContext {
  landing_page: string;
  current_page: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
}

const ATTRIBUTION_STORAGE_KEY = 'prosmack_attribution_v1';

export function captureAttribution(): AttributionContext {
  if (typeof window === 'undefined') {
    return {
      landing_page: '/',
      current_page: '/',
      referrer: '',
      utm_source: '',
      utm_medium: '',
      utm_campaign: '',
      utm_term: '',
      utm_content: '',
    };
  }

  const url = new URL(window.location.href);
  const currentPath = `${url.pathname}${url.search}`;
  let stored: Partial<AttributionContext> = {};

  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<AttributionContext>;
    }
  } catch {
    stored = {};
  }

  const context: AttributionContext = {
    landing_page: stored.landing_page || currentPath,
    current_page: currentPath,
    referrer: stored.referrer || document.referrer || '',
    utm_source: url.searchParams.get('utm_source') || stored.utm_source || '',
    utm_medium: url.searchParams.get('utm_medium') || stored.utm_medium || '',
    utm_campaign: url.searchParams.get('utm_campaign') || stored.utm_campaign || '',
    utm_term: url.searchParams.get('utm_term') || stored.utm_term || '',
    utm_content: url.searchParams.get('utm_content') || stored.utm_content || '',
  };

  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(context));
  } catch {
    // Ignore storage restriction errors in private browsing modes
  }

  return context;
}

export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;

  const attribution = captureAttribution();
  const payload = {
    event,
    ...params,
    landing_page: attribution.landing_page,
    page_path: window.location.pathname,
    utm_source: attribution.utm_source || undefined,
    utm_campaign: attribution.utm_campaign || undefined,
    timestamp: new Date().toISOString(),
  };

  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(payload);
  }

  if (typeof win.gtag === 'function') {
    win.gtag('event', event, payload);
  }
}
