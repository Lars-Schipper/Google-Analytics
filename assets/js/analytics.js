/* ============================================================
   Google Analytics 4 — central config
   ------------------------------------------------------------
   STEP 1: Paste your GA4 Measurement ID below (looks like
           G-XXXXXXXXXX). You'll find it in GA4 under:
           Admin → Data streams → (your stream) → Measurement ID
   STEP 2: Save & redeploy. That's it — every page already
           loads this file, so you only edit it in ONE place.
   ============================================================ */

const GA_MEASUREMENT_ID = "G-HJM75X73PN"; // <-- your GA4 Measurement ID

/* ------------------------------------------------------------
   Below this line you normally don't need to change anything.
   ------------------------------------------------------------ */

(function () {
  const isConfigured =
    GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

  // Standard gtag bootstrap
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());

  if (isConfigured) {
    // Load the GA4 library
    const s = document.createElement("script");
    s.async = true;
    s.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(s);

    gtag("config", GA_MEASUREMENT_ID, {
      // send_page_view defaults to true — GA4 logs a page_view automatically
      debug_mode: true, // shows up in GA4 DebugView while you practice
    });
    console.info("[GA4] Configured with", GA_MEASUREMENT_ID);
  } else {
    console.warn(
      "[GA4] No Measurement ID set yet. Open assets/js/analytics.js and " +
        "replace G-XXXXXXXXXX with your real ID. Events are being logged " +
        "to the console below so you can still see them fire."
    );
    // Show a small on-page reminder banner (only while unconfigured)
    document.addEventListener("DOMContentLoaded", function () {
      const bar = document.createElement("div");
      bar.className = "ga-reminder";
      bar.innerHTML =
        "⚙️ <strong>GA4 not connected yet.</strong> Add your Measurement ID in " +
        "<code>assets/js/analytics.js</code>. Events are printing to the browser console meanwhile.";
      document.body.appendChild(bar);
    });
  }

  /* --------------------------------------------------------
     trackEvent() — one helper used across the whole site.
     Sends to GA4 when configured; always logs to console so
     you can watch events fire during the certification course.
     -------------------------------------------------------- */
  window.trackEvent = function (name, params) {
    params = params || {};
    if (isConfigured) {
      window.gtag("event", name, params);
    }
    console.log("[GA4 event]", name, params);
  };
})();
