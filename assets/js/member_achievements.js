/* member_achievements.js — Research achievements popup for the Members page.
   One shared native <dialog id="member-achievements">; clicking `.member-card__ach-btn`,
   `.member-card__paper-stats`, or `.alumni-row__paper-stats` clones the member's
   <template id="ach-{id}"> into it. Backdrop click / ESC / close button dismiss with a short exit animation
   (instant when reduced motion is requested); focus returns to the button that opened the dialog. */
(function () {
  "use strict";

  var dialog = document.getElementById("member-achievements");
  if (!dialog || typeof dialog.showModal !== "function") return;

  var container = document.querySelector(".team-container");
  var titleEl = dialog.querySelector('[data-ach="title"]');
  var summaryEl = dialog.querySelector('[data-ach="summary"]');
  var bodyEl = dialog.querySelector('[data-ach="body"]');
  var closeBtn = dialog.querySelector("[data-ach-close]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var opener = null;
  var closing = false;

  function formatHeader(btn, total) {
    var lang = document.documentElement.getAttribute("data-lang") || "ko";
    var nameKo = btn.getAttribute("data-ach-name") || "";
    var nameEn = btn.getAttribute("data-ach-name-en") || nameKo;
    var parts = Array.prototype.map.call(bodyEl.querySelectorAll(".ach-group__title"), function (h) {
      return h.textContent.replace(/\s+/g, " ").trim();
    });

    if (lang === "en") {
      titleEl.textContent = nameEn + " — Research Achievements";
      summaryEl.textContent = "Total " + total + " · " + parts.join(" · ");
      if (closeBtn) closeBtn.setAttribute("aria-label", "Close");
    } else if (lang === "ja") {
      titleEl.textContent = nameEn + " (" + nameKo + ") 研究業績";
      summaryEl.textContent = "計 " + total + "件 · " + parts.join(" · ");
      if (closeBtn) closeBtn.setAttribute("aria-label", "閉じる");
    } else if (lang === "zh") {
      titleEl.textContent = nameEn + " (" + nameKo + ") 科研成果";
      summaryEl.textContent = "共 " + total + "项 · " + parts.join(" · ");
      if (closeBtn) closeBtn.setAttribute("aria-label", "关闭");
    } else {
      titleEl.textContent = nameKo + " 연구 실적";
      summaryEl.textContent = "총 " + total + "건 · " + parts.join(" · ");
      if (closeBtn) closeBtn.setAttribute("aria-label", "닫기");
    }
  }

  function open(btn) {
    var tpl = document.getElementById(btn.getAttribute("data-ach-target"));
    if (!tpl) return;

    var frag = tpl.content.cloneNode(true);
    bodyEl.textContent = "";
    bodyEl.appendChild(frag);
    bodyEl.scrollTop = 0;

    var lang = document.documentElement.getAttribute("data-lang") || "ko";
    if (lang !== "ko" && window.ACE2_I18N && typeof window.ACE2_I18N.refresh === "function") {
      window.ACE2_I18N.refresh();
    }
    formatHeader(btn, tpl.getAttribute("data-total") || "");

    opener = btn;
    closing = false;
    dialog.classList.remove("is-closing");
    document.documentElement.classList.add("ach-lock");
    dialog.showModal();
    bodyEl.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || closing) return;
    if (reduceMotion.matches) {
      dialog.close();
      return;
    }
    closing = true;
    dialog.classList.add("is-closing");
    window.setTimeout(function () {
      dialog.close();
    }, 180);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".member-card__ach-btn, .member-card__paper-stats, .alumni-row__paper-stats");
    if (btn) open(btn);
  });

  dialog.querySelector("[data-ach-close]").addEventListener("click", close);

  // The panel fills the dialog, so a click that lands on the <dialog> itself is a backdrop click.
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) close();
  });

  // Escape: route through the animated close.
  dialog.addEventListener("cancel", function (e) {
    e.preventDefault();
    close();
  });

  dialog.addEventListener("close", function () {
    closing = false;
    dialog.classList.remove("is-closing");
    document.documentElement.classList.remove("ach-lock");
    bodyEl.textContent = "";
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  });

  // Reveal the buttons only now that the dialog is wired up (no-JS visitors never see a dead control).
  if (container) container.classList.add("has-ach");
})();
