# CookiePal Shopify Consent Bridge

A zero-config JavaScript bridge that integrates CookiePal consent states with Shopify’s Customer Privacy API for GDPR, CCPA, and LGPD workflows. Simply paste your CookiePal snippet into `theme.liquid`—no additional setup required.


## Features

- 🔄 **Automatic consent sync**: pushes CookiePal consent changes into Shopify’s Customer Privacy API  
- ⚙️ Maps CookiePal categories (`analytics`, `advertisement`, `functional`) to Shopify’s consent flags (`analytics`, `marketing`, `preferences`)  
- 🌎 Supports GDPR and LGPD through the same consent-category sync path, with optional CCPA `sale_of_data` sync when CookiePal provides that category
- 🚀 Initializes on page load or immediately if the page is already loaded  
- 🔌 No build steps or extra files—just your CookiePal snippet


## Requirements

- Shopify Online Store 2.0 theme  
- CookiePal banner script loaded on your storefront  
- CookiePal configured for the privacy workflows you need, such as GDPR, CCPA, and LGPD


## How It Works

1. **Banner Injection**
   The snippet you paste loads the CookiePal banner and consent API from our CDN.

2. **Consent Bridge**
   Behind the scenes, CookiePal’s `script.js` automatically registers and invokes [initShopifyApi](./script.js), which:

   * Ensures Shopify’s Customer Privacy API is available (`consent-tracking-api`).
   * Reads existing consent from `window.getCookiepalConsent()` or legacy `window.cookiepal.categories`.
   * Maps CookiePal categories to Shopify flags for GDPR and LGPD:

     ```js
     {
       analytics: !!consentCategories.analytics,
       marketing:  !!consentCategories.advertisement,
       preferences: !!consentCategories.functional
     }
     ```
   * Includes Shopify’s separate `sale_of_data` flag only when CookiePal provides a dedicated `sale_of_data` consent value, which can be used for CCPA data sale/sharing opt-out workflows. It is not inferred from `advertisement` consent.
   * Calls:

     ```js
     window.Shopify.customerPrivacy.setTrackingConsent(mappedConsent, callback);
     ```
   * Listens for `cookiepal_consent_update` and `cookiepal_banner_load` events and pushes live updates.

3. **Zero Maintenance**
   Whenever a user accepts or rejects categories in the banner, their choices are immediately synced into Shopify’s Customer Privacy API—no extra theme edits or custom scripts needed.


## Demo Video

A walkthrough video of the plugin functionality: [CookiePal Banner Demo](https://www.youtube.com/watch?v=Jjd3SSp6NvM)
