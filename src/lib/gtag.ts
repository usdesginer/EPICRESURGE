export const GOOGLE_ADS_CONVERSION_ID = 'AW-18636288561';
export const LEAD_CONVERSION_SEND_TO = 'AW-18636288561/0IQGCPHGx80dELHkvLZF';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires the Google Ads lead form submission conversion event.
 */
export function trackLeadConversion(): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }

  window.gtag('event', 'conversion', {
    send_to: LEAD_CONVERSION_SEND_TO,
    value: 1.0,
    currency: 'DKK',
  });
}
