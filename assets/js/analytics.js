/* ============================================================
   Event helper for GA4.
   ------------------------------------------------------------
   The Google tag itself (gtag.js) is loaded by the literal
   <!-- Google tag --> snippet in the <head> of every page —
   that's the version GA4's "check installation" reliably
   detects. This file just adds a single trackEvent() helper
   used across the site, plus DebugView while you practice.
   ============================================================ */

(function () {
  // Turn on DebugView so your activity shows in GA4 instantly while practicing.
  // (Remove this line later if you don't want debug traffic.)
  if (window.gtag) {
    window.gtag("set", "debug_mode", true);
  }

  /* trackEvent() — one helper used across the whole site.
     Sends to GA4 and also logs to the console so you can watch
     events fire during the certification course. */
  window.trackEvent = function (name, params) {
    params = params || {};
    if (window.gtag) {
      window.gtag("event", name, params);
    }
    console.log("[GA4 event]", name, params);
  };
})();
