/* ace2_events.js — Privacy-respecting GA4 micro-conversion & interaction telemetry for ACE² Lab.
 * Emits GA4-only custom events (never inflates GoatCounter public TOTAL.json visitor counter).
 * Respects `#toggle-goatcounter` (`localStorage.skipgc === 't'`), `ga-disable-*`, localhost, and webdriver.
 */
(function () {
  "use strict";

  var GA_ID = "G-MJZYYMW8PH";

  function isExcluded() {
    try {
      if (window["ga-disable-" + GA_ID] === true) return true;
      if (navigator.webdriver) return true;
      if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(window.location.hostname) || window.location.protocol === "file:") {
        return true;
      }
      if (window.localStorage && window.localStorage.getItem("skipgc") === "t") return true;
    } catch (e) {
      /* ignore storage errors */
    }
    return false;
  }

  function track(eventName, params) {
    if (!eventName || isExcluded()) return;
    if (typeof window.gtag !== "function") return;
    var payload = {
      page_path: window.location.pathname || "/",
      transport_type: "beacon",
    };
    if (params && typeof params === "object") {
      Object.keys(params).forEach(function (k) {
        if (params[k] !== undefined && params[k] !== null && params[k] !== "") {
          payload[k] = params[k];
        }
      });
    }
    try {
      window.gtag("event", eventName, payload);
    } catch (e) {
      /* fail silently */
    }
  }

  function detectLinkLocation(anchor) {
    if (anchor.closest("footer, .site-footer")) return "footer";
    if (anchor.closest(".ed-hero-banner")) return "hero";
    if (anchor.closest("#member-achievements")) return "member_modal";
    if (anchor.closest(".pi-showcase-card, .pi-profile")) return "pi_profile";
    if (anchor.closest(".member-card, .alumni-row")) return "member_card";
    if (anchor.closest("#contact, .ed-recruit-banner")) return "contact";
    return "page";
  }

  var ACADEMIC_PAPER_HOSTS = [
    "doi.org",
    "sciencedirect.com",
    "onlinelibrary.wiley.com",
    "pubs.acs.org",
    "pubs.rsc.org",
    "link.springer.com",
    "nature.com",
    "mdpi.com",
    "iopscience.iop.org",
    "sciopen.com",
    "tandfonline.com",
    "kci.go.kr",
    "dbpia.co.kr",
    "arxiv.org",
  ];

  function matchesHost(host, list) {
    for (var i = 0; i < list.length; i++) {
      if (host === list[i] || host.slice(-list[i].length - 1) === "." + list[i]) return true;
    }
    return false;
  }

  function detectProfilePlatform(host) {
    if (host.indexOf("scholar.google.") !== -1) return "google_scholar";
    if (host === "orcid.org" || host.slice(-10) === ".orcid.org") return "orcid";
    if (host.indexOf("researchgate.net") !== -1) return "researchgate";
    if (host === "github.com" || host.slice(-11) === ".github.com") return "github";
    return "";
  }

  document.addEventListener(
    "click",
    function (ev) {
      var anchor = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!anchor) return;
      var href = (anchor.getAttribute("href") || "").trim();
      if (!href) return;

      // 1. Contact email click (graduate recruitment / collaboration lead signal)
      if (/^mailto:/i.test(href)) {
        var email = href
          .replace(/^mailto:/i, "")
          .split("?")[0]
          .trim()
          .toLowerCase();
        track("contact_email_click", {
          email_target: email,
          link_location: detectLinkLocation(anchor),
        });
        return;
      }

      // 2. Recruitment CTA / contact jump
      if (href === "#contact" || href === "/#contact" || anchor.classList.contains("ed-recruit-cta")) {
        track("recruitment_cta_click", {
          link_target: href,
          link_location: detectLinkLocation(anchor),
        });
        return;
      }

      // 3. External links (DOI / papers, academic profiles, DOBBY intranet)
      if (/^https?:\/\//i.test(href)) {
        var url;
        try {
          url = new URL(href);
        } catch (e) {
          return;
        }
        var host = url.hostname.toLowerCase();
        if (host === window.location.hostname.toLowerCase()) return;

        if (href.indexOf("ace2-lab-intranet") !== -1) {
          track("intranet_dobby_click", { link_domain: host });
          return;
        }

        var platform = detectProfilePlatform(host);
        if (platform) {
          track("academic_profile_click", {
            platform: platform,
            link_url: href.slice(0, 180),
            link_location: detectLinkLocation(anchor),
          });
          return;
        }

        var inPubContext = !!anchor.closest(".publications, .ed-entry, #member-achievements, .ed-pillar__figure-caption, .pub-cover-card");
        if (matchesHost(host, ACADEMIC_PAPER_HOSTS) || inPubContext) {
          track("paper_doi_click", {
            link_domain: host,
            link_url: href.slice(0, 180),
            link_location: detectLinkLocation(anchor),
          });
        }
      }
    },
    { passive: true }
  );

  // 4. Custom interaction events dispatched by ace2_tabs.js, pub_pi_filter.js, ace2_i18n.js
  document.addEventListener("ace2:tab-switch", function (ev) {
    var d = (ev && ev.detail) || {};
    if (d.tab_hash) {
      track("tab_switch", { tab_hash: d.tab_hash });
    }
  });

  document.addEventListener("ace2:pub-filter", function (ev) {
    var d = (ev && ev.detail) || {};
    if (d.filter_group && d.filter_value) {
      track("pub_filter_change", {
        filter_group: d.filter_group,
        filter_value: d.filter_value,
      });
    }
  });

  document.addEventListener("ace2:lang-switch", function (ev) {
    var d = (ev && ev.detail) || {};
    if (d.target_lang) {
      track("lang_switch", {
        target_lang: d.target_lang,
        prev_lang: d.prev_lang || "ko",
      });
    }
  });

  window.ACE2_EVENTS = { track: track };
})();
