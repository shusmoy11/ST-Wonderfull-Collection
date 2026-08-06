/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — animation.js
 *  Scroll-reveal (IntersectionObserver) + animated counters.
 *  Respects prefers-reduced-motion and degrades gracefully.
 * ============================================================
 */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasIO() { return 'IntersectionObserver' in window; }

  /* ---------- SCROLL REVEAL ---------- */
  function observeReveals() {
    var items = document.querySelectorAll('.reveal:not(.in-view)');
    if (!items.length) return;

    if (prefersReduced || !hasIO()) {
      items.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- ANIMATED COUNTERS ---------- */
  function observeCounters() {
    var counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    function render(el, value, decimals) {
      el.textContent = value.toFixed(decimals) + (el.getAttribute('data-suffix') || '');
    }

    if (prefersReduced || !hasIO()) {
      counters.forEach(function (el) {
        var target = parseFloat(el.getAttribute('data-count')) || 0;
        var dec = (target % 1 !== 0) ? 1 : 0;
        render(el, target, dec);
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);

        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count')) || 0;
        var decimals = (target % 1 !== 0) ? 1 : 0;
        var duration = 1700;
        var start = null;

        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
          render(el, target * eased, decimals);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------- INIT ---------- */
  observeReveals();
  observeCounters();

  /* Safety net: re-scan after dynamic renders (main.js injects category
     cards) and on any scroll/resize so a reveal never stays hidden. */
  var refreshTimer = null;
  function scheduleRefresh() {
    if (refreshTimer) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(observeReveals, 100);
  }
  window.addEventListener('scroll', scheduleRefresh, { passive: true });
  window.addEventListener('resize', scheduleRefresh, { passive: true });
  window.addEventListener('load', observeReveals);

  /* Let other modules (main.js) re-scan after dynamic renders */
  window.ST = window.ST || {};
  window.ST.refreshReveals = observeReveals;
})();
