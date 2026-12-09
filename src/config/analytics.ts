export const googleTagId = "GTM-T82N642P";
export const analyticsMeasurementId = "G-QNCNFY1QBB";
export const analyticsDisableKey = `ga-disable-${analyticsMeasurementId}` as const;

// This executes before the external script, including before React hydrates.
export const googleTagConsentScript = `
window[${JSON.stringify(analyticsDisableKey)}] = true;
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied'
});
gtag('set', {
  send_page_view: false,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  page_location: window.location.origin + window.location.pathname,
  page_referrer: ''
});`;

export const googleTagInitScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;
