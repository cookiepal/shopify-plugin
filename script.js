export default function initShopifyApi() {
  /**
   * @param {Object} consentCategories
   * @returns {Object}
   */
  function mapConsentCategories(consentCategories) {
    return {
      analytics: !!consentCategories.analytics,
      marketing: !!consentCategories.advertisement,
      preferences: !!consentCategories.functional,
    };
  }

  /**
   * @param {Event} [event]
   */
  function updateShopifyConsent(event) {
    let consentCategories = {};

    if (typeof window.getCookiepalConsent === 'function') {
      const { categories } = window.getCookiepalConsent();
      consentCategories = categories;
    } else if (window.cookiepal) {
      if (event && event.detail) {
        consentCategories = {
          ...Object.fromEntries(event.detail.accepted.map((category) => [category, true])),
          ...Object.fromEntries(event.detail.rejected.map((category) => [category, false])),
        };
      } else {
        consentCategories = window.cookiepal.categories || {};
      }
    }

    const shopifyConsent = mapConsentCategories(consentCategories);

    if (window.Shopify?.customerPrivacy?.setTrackingConsent) {
      window.Shopify.customerPrivacy.setTrackingConsent(shopifyConsent, () => { });
    }
  }

  function setup() {
    if (window.Shopify?.loadFeatures) {
      window.Shopify.loadFeatures([{ name: 'consent-tracking-api', version: '0.1' }], () => {
        updateShopifyConsent();

        document.addEventListener('cookiepal_consent_update', updateShopifyConsent);
        document.addEventListener('cookiepal_banner_load', updateShopifyConsent);
      });
    }
  }

  if (document.readyState === 'complete') {
    setup();
  } else {
    window.addEventListener('load', setup);
  }
}
