/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — filter.js
 *  Category filter chips with animated switching.
 *  Reads the ?category= URL parameter (used by category tiles
 *  and the footer category links).
 *  Runs after DOMContentLoaded so window.ST is ready (main.js
 *  creates it inside its own DOMContentLoaded handler).
 * ============================================================
 */
(function () {
  'use strict';

  function boot() {
    var chips = document.querySelectorAll('.chip[data-filter]');
    var st = window.ST;

    /* Only runs on the products page */
    if (!chips.length || !st) return;

    var params = new URLSearchParams(window.location.search);
    var initial = params.get('category');

    function activate(chip) {
      chips.forEach(function (c) {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      st.state.category = chip.getAttribute('data-filter');
      st.applyFilters();
    }

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.classList.contains('active') ? 'true' : 'false');
      chip.addEventListener('click', function () { activate(chip); });
    });

    /* Apply the category from the URL, if present */
    if (initial) {
      var target = document.querySelector('.chip[data-filter="' + initial + '"]');
      if (target) activate(target);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
