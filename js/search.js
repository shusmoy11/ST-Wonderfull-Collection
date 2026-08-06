/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — search.js
 *  Live product search with instant filtering + smooth UI.
 *  Loaded on products.html. Reads the ?search= URL parameter
 *  so the header search overlay can deep-link here.
 *  Runs after DOMContentLoaded so window.ST is ready (main.js
 *  creates it inside its own DOMContentLoaded handler).
 * ============================================================
 */
(function () {
  'use strict';

  function boot() {
    var input = document.getElementById('productSearch');
    var st = window.ST;

    /* Only runs on the products page */
    if (!input || !st) return;

    /* Pick up ?search=... from the URL (header overlay navigation) */
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('search');
    if (initial) {
      input.value = initial;
      st.state.search = initial.trim().toLowerCase();
    }

    /* Render initial filtered set (also applies category param) */
    st.applyFilters();

    /* Live search — re-filter on every keystroke */
    input.addEventListener('input', function () {
      st.state.search = this.value.trim().toLowerCase();
      st.applyFilters();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
