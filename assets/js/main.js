/* ============================================================
   Site interactions — all wired to fire GA4 events.
   These give your certification practice a variety of events
   to explore (clicks, outbound links, phone taps, lead form).
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  // Mark the active nav link
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("open");
    });
  }

  // CTA / button clicks  -> event: cta_click
  document.querySelectorAll("[data-cta]").forEach(function (el) {
    el.addEventListener("click", function () {
      window.trackEvent("cta_click", {
        cta_label: el.getAttribute("data-cta"),
        page_location: location.href,
      });
    });
  });

  // Service card views -> event: select_content
  document.querySelectorAll("[data-service]").forEach(function (el) {
    el.addEventListener("click", function () {
      window.trackEvent("select_content", {
        content_type: "service",
        item_id: el.getAttribute("data-service"),
      });
    });
  });

  // Outbound links -> event: outbound_click
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname !== location.hostname) {
      a.addEventListener("click", function () {
        window.trackEvent("outbound_click", { link_url: a.href });
      });
    }
  });

  // Phone clicks -> event: phone_click
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener("click", function () {
      window.trackEvent("phone_click", { phone_number: a.href.replace("tel:", "") });
    });
  });

  // Email clicks -> event: email_click
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener("click", function () {
      window.trackEvent("email_click", { email: a.href.replace("mailto:", "") });
    });
  });

  // Scroll depth -> event: scroll_depth (25/50/75/100%)
  const marks = [25, 50, 75, 100];
  const fired = {};
  window.addEventListener("scroll", function () {
    const scrolled =
      (window.scrollY + window.innerHeight) /
      document.documentElement.scrollHeight;
    const pct = Math.round(scrolled * 100);
    marks.forEach(function (m) {
      if (pct >= m && !fired[m]) {
        fired[m] = true;
        window.trackEvent("scroll_depth", { percent: m });
      }
    });
  });

  // Contact form -> event: generate_lead, then redirect to thank-you page
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(form);
      window.trackEvent("generate_lead", {
        currency: "EUR",
        value: 1,
        service_interest: data.get("service") || "general",
      });
      // Small delay so the event is sent before navigating
      setTimeout(function () {
        location.href = "thank-you.html";
      }, 300);
    });
  }
});
