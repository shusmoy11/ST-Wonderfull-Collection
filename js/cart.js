/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — cart.js
 *  Complete shopping cart: state + localStorage persistence,
 *  live header badge, slide-in drawer, dedicated cart page.
 *  ------------------------------------------------------------
 *  • Load AFTER main.js (uses window.ST.PRODUCTS / window.ST)
 *  • Persists to localStorage under key "stwc_cart"
 *  • Exposes window.ST_CART for checkout.js / cart page
 *  • "Buy Now" → checkout.html?buy=<id> (single-item checkout)
 * ============================================================
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'stwc_cart';

  var I18N = window.STWC_I18N;
  function t(key, vars) { return I18N ? I18N.t(key, vars) : key; }

  var CART_ICON = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>' +
    '<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';

  /* ==========================================================
     01. STATE (localStorage-backed)
     ========================================================== */
  var items = load();
  var listeners = [];

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (it) {
        return it && typeof it.id === 'string' && typeof it.qty === 'number' && it.qty > 0;
      });
    } catch (e) { return []; }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) {}
  }

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](items); } catch (e) {}
    }
    updateBadge();
    renderDrawer();
    renderCartPage();
  }

  function indexOf(id) {
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return i;
    return -1;
  }
  function qtyOf(id) { var i = indexOf(id); return i === -1 ? 0 : items[i].qty; }

  /* ==========================================================
     02. PRODUCT HELPERS (from window.ST.PRODUCTS)
     ========================================================== */
  function getProduct(id) {
    var prods = (window.ST && window.ST.PRODUCTS) || [];
    for (var i = 0; i < prods.length; i++) if (prods[i].id === id) return prods[i];
    return null;
  }

  function priceValue(p) {
    var n = parseFloat(String(p && p.price).replace(/[^\d.]/g, ''));
    return isNaN(n) ? 0 : n;
  }

  function productName(p) {
    if (!p) return '';
    var key = 'prod.' + p.id + '.name';
    var v = t(key);
    return v === key ? p.name : v;
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString('en-US');
  }
  function fmt(n) {
    return '\u09F3 ' + fmtNum(n);
  }

  /* ==========================================================
     03. CART API
     ========================================================== */
  function getItems() {
    return items.map(function (it) {
      return { id: it.id, qty: it.qty, product: getProduct(it.id) };
    }).filter(function (it) { return !!it.product; });
  }
  function count() {
    return items.reduce(function (a, b) { return a + b.qty; }, 0);
  }
  function subtotal() {
    return getItems().reduce(function (sum, it) {
      return sum + priceValue(it.product) * it.qty;
    }, 0);
  }

  function add(id, qty) {
    if (!getProduct(id)) return;
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var i = indexOf(id);
    if (i === -1) items.push({ id: id, qty: qty });
    else items[i].qty = Math.min(99, items[i].qty + qty);
    save(); emit();
  }
  function setQty(id, qty) {
    var i = indexOf(id);
    if (i === -1) return;
    qty = parseInt(qty, 10);
    if (isNaN(qty) || qty <= 0) { items.splice(i, 1); }
    else { items[i].qty = Math.min(99, qty); }
    save(); emit();
  }
  function remove(id) {
    var i = indexOf(id);
    if (i > -1) { items.splice(i, 1); save(); emit(); }
  }
  function clear() {
    if (!items.length) return;
    items = []; save(); emit();
  }
  function subscribe(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  /* ==========================================================
     04. HEADER CART BUTTON + BADGE
     ========================================================== */
  function injectHeaderButton() {
    var actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.cart-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-btn cart-btn';
    btn.id = 'cartToggle';
    btn.setAttribute('aria-label', t('cart.open'));
    btn.innerHTML = CART_ICON + '<span class="cart-badge" id="cartCount"></span>';
    btn.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); });
    var wa = actions.querySelector('.btn-header-wa');
    if (wa) actions.insertBefore(btn, wa);
    else actions.appendChild(btn);
  }

  function updateBadge() {
    var badge = document.getElementById('cartCount');
    if (!badge) return;
    var n = count();
    badge.textContent = n > 99 ? '99+' : String(n);
    badge.classList.toggle('has', n > 0);
    if (n > 0) {
      badge.classList.remove('pop');
      void badge.offsetWidth;
      badge.classList.add('pop');
    }
  }

  /* ==========================================================
     05. CART DRAWER
     ========================================================== */
  function drawerHtml() {
    return '' +
      '<div class="cart-drawer-head">' +
        '<h3 class="cart-drawer-title">' + t('cart.yourCart') + '</h3>' +
        '<button type="button" class="cart-close" data-cart-close aria-label="' + t('cart.close') + '">&times;</button>' +
      '</div>' +
      '<div class="cart-drawer-body" id="cartDrawerBody"></div>' +
      '<div class="cart-drawer-foot">' +
        '<div class="cart-drawer-totals">' +
          '<span>' + t('cart.subtotal') + '</span>' +
          '<strong id="cartDrawerSubtotal">' + fmt(0) + '</strong>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-block" data-cart-checkout>' + t('cart.checkout') + '</button>' +
        '<button type="button" class="btn btn-outline-dark btn-block" data-cart-page>' + t('cart.viewCart') + '</button>' +
      '</div>';
  }

  function injectDrawer() {
    if (document.getElementById('cartDrawer')) return;
    var bd = document.createElement('div');
    bd.className = 'cart-backdrop';
    bd.id = 'cartBackdrop';
    bd.addEventListener('click', closeDrawer);

    var drawer = document.createElement('aside');
    drawer.id = 'cartDrawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = drawerHtml();
    drawer.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-cart-close]')) {
        e.preventDefault();
        closeDrawer();
      }
    });

    document.body.appendChild(bd);
    document.body.appendChild(drawer);
  }

  function openDrawer() {
    var drawer = document.getElementById('cartDrawer');
    var bd = document.getElementById('cartBackdrop');
    if (!drawer) return;
    renderDrawer();
    drawer.classList.add('open');
    if (bd) bd.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    var drawer = document.getElementById('cartDrawer');
    var bd = document.getElementById('cartBackdrop');
    if (!drawer) return;
    drawer.classList.remove('open');
    if (bd) bd.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
  }

  function itemHtml(it) {
    var p = it.product;
    var name = productName(p);
    var unit = fmt(priceValue(p));
    var line = fmt(priceValue(p) * it.qty);
    return '' +
      '<div class="cart-item" data-cart-item="' + p.id + '">' +
        '<img class="cart-item-img" src="' + p.image + '" alt="' + name + '" loading="lazy" decoding="async" width="72" height="72">' +
        '<div class="cart-item-info">' +
          '<h4 class="cart-item-name">' + name + '</h4>' +
          '<span class="cart-item-price">' + unit + '</span>' +
          '<div class="cart-stepper">' +
            '<button type="button" class="cs-btn" data-cq-dec="' + p.id + '" aria-label="' + t('cart.decreaseQty') + '">\u2212</button>' +
            '<span class="cs-qty">' + it.qty + '</span>' +
            '<button type="button" class="cs-btn" data-cq-inc="' + p.id + '" aria-label="' + t('cart.increaseQty') + '">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item-right">' +
          '<button type="button" class="cart-remove" data-cart-remove="' + p.id + '" aria-label="' + t('cart.remove') + '" title="' + t('cart.remove') + '">&times;</button>' +
          '<strong class="cart-item-total">' + line + '</strong>' +
        '</div>' +
      '</div>';
  }

  function emptyDrawerHtml() {
    return '<div class="cart-empty">' +
      '<div class="cart-empty-ico">' + CART_ICON + '</div>' +
      '<h4>' + t('cart.emptyTitle') + '</h4>' +
      '<p>' + t('cart.emptySub') + '</p>' +
      '<a class="btn btn-primary btn-sm" href="products.html">' + t('cart.explore') + '</a>' +
    '</div>';
  }

  function renderDrawer() {
    var body = document.getElementById('cartDrawerBody');
    if (!body) return;
    var list = getItems();
    body.innerHTML = list.length ? list.map(itemHtml).join('') : emptyDrawerHtml();
    var sub = document.getElementById('cartDrawerSubtotal');
    if (sub) sub.textContent = fmt(subtotal());
  }

  /* ==========================================================
     06. CART PAGE (cart.html)
     ========================================================== */
  function renderCartPage() {
    var wrap = document.getElementById('cartPage');
    if (!wrap) return;
    var list = getItems();
    if (!list.length) {
      wrap.innerHTML = '' +
        '<div class="cart-page-empty">' +
          '<div class="cart-empty-ico">' + CART_ICON + '</div>' +
          '<h2>' + t('cart.emptyTitle') + '</h2>' +
          '<p>' + t('cart.emptySub') + '</p>' +
          '<a class="btn btn-primary btn-lg" href="products.html">' + t('cart.explore') + '</a>' +
        '</div>';
      return;
    }
    wrap.innerHTML =
      '<div class="cart-page-layout">' +
        '<div class="cart-page-items">' +
          '<div class="cart-page-head">' +
            '<h2>' + t('cart.title') + ' <span class="cart-count-tag">' + list.map(function (i) { return i.qty; }).reduce(function (a, b) { return a + b; }, 0) + '</span></h2>' +
            '<button type="button" class="cart-clear-btn" data-cart-clear>' + t('cart.clear') + '</button>' +
          '</div>' +
          '<div class="cart-page-list">' + list.map(cartPageRowHtml).join('') + '</div>' +
        '</div>' +
        '<aside class="cart-summary">' +
          '<h3>' + t('checkout.summary') + '</h3>' +
          '<div class="cs-row"><span>' + t('cart.subtotal') + '</span><strong data-cp-sub>' + fmt(subtotal()) + '</strong></div>' +
          '<div class="cs-row"><span>' + t('checkout.delivery') + '</span><strong>' + fmt(60) + '</strong></div>' +
          '<div class="cs-row cs-total"><span>' + t('cart.total') + '</span><strong data-cp-total>' + fmt(subtotal() + 60) + '</strong></div>' +
          '<button type="button" class="btn btn-primary btn-block" data-cart-checkout>' + t('cart.checkout') + '</button>' +
          '<a class="btn btn-outline-dark btn-block" href="products.html">' + t('cart.continueShopping') + '</a>' +
          '<p class="cs-note">' + t('checkout.demo') + '</p>' +
        '</aside>' +
      '</div>';
  }

  function cartPageRowHtml(it) {
    var p = it.product;
    var name = productName(p);
    return '' +
      '<div class="cart-page-row" data-cart-item="' + p.id + '">' +
        '<img src="' + p.image + '" alt="' + name + '" loading="lazy" decoding="async" width="92" height="92">' +
        '<div class="cpr-info">' +
          '<h4>' + name + '</h4>' +
          '<span class="cpr-cat">' + t('cat.' + p.category) + '</span>' +
          '<span class="cpr-price">' + fmt(priceValue(p)) + ' \u00D7 ' + it.qty + '</span>' +
        '</div>' +
        '<div class="cart-stepper">' +
          '<button type="button" class="cs-btn" data-cq-dec="' + p.id + '" aria-label="' + t('cart.decreaseQty') + '">\u2212</button>' +
          '<span class="cs-qty">' + it.qty + '</span>' +
          '<button type="button" class="cs-btn" data-cq-inc="' + p.id + '" aria-label="' + t('cart.increaseQty') + '">+</button>' +
        '</div>' +
        '<strong class="cpr-total">' + fmt(priceValue(p) * it.qty) + '</strong>' +
        '<button type="button" class="cart-remove" data-cart-remove="' + p.id + '" aria-label="' + t('cart.remove') + '" title="' + t('cart.remove') + '">&times;</button>' +
      '</div>';
  }

  /* ==========================================================
     07. TOAST
     ========================================================== */
  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'cart-toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
    }, 2200);
  }

  /* ==========================================================
     08. EVENT DELEGATION
     ========================================================== */
  function gotoCheckout() {
    closeDrawer();
    window.location.href = 'checkout.html';
  }

  function onDocClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var buy = target.closest('[data-buy-now]');
    if (buy) {
      e.preventDefault();
      var id = buy.getAttribute('data-id');
      var qty = parseInt(buy.getAttribute('data-qty'), 10) || 1;
      if (id && getProduct(id)) {
        window.location.href = 'checkout.html?buy=' + encodeURIComponent(id) + (qty > 1 ? '&qty=' + qty : '');
      }
      return;
    }

    var add = target.closest('[data-add-cart]');
    if (add) {
      e.preventDefault();
      var aid = add.getAttribute('data-id');
      var aqty = parseInt(add.getAttribute('data-qty'), 10) || 1;
      if (aid && getProduct(aid)) { window.ST_CART.add(aid, aqty); toast(t('cart.added')); }
      return;
    }

    var inc = target.closest('[data-cq-inc]');
    if (inc) { setQty(inc.getAttribute('data-cq-inc'), qtyOf(inc.getAttribute('data-cq-inc')) + 1); return; }
    var dec = target.closest('[data-cq-dec]');
    if (dec) { setQty(dec.getAttribute('data-cq-dec'), qtyOf(dec.getAttribute('data-cq-dec')) - 1); return; }

    var rm = target.closest('[data-cart-remove]');
    if (rm) { remove(rm.getAttribute('data-cart-remove')); return; }

    var clr = target.closest('[data-cart-clear]');
    if (clr) { e.preventDefault(); clear(); toast(t('cart.cleared')); return; }

    var tg = target.closest('[data-cart-toggle]');
    if (tg) { e.preventDefault(); openDrawer(); return; }

    var co = target.closest('[data-cart-checkout]');
    if (co) { e.preventDefault(); gotoCheckout(); return; }

    var pg = target.closest('[data-cart-page]');
    if (pg) { e.preventDefault(); closeDrawer(); window.location.href = 'cart.html'; return; }
  }

  /* ==========================================================
     09. INIT
     ========================================================== */
  function boot() {
    injectHeaderButton();
    injectDrawer();
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
    document.addEventListener('stwc:langchange', function () {
      var btn = document.getElementById('cartToggle');
      if (btn) btn.setAttribute('aria-label', t('cart.open'));
      var drawer = document.getElementById('cartDrawer');
      if (drawer) drawer.innerHTML = drawerHtml(); /* refresh translated labels */
      emit();
    });
    emit();
  }

  window.ST_CART = {
    getItems: getItems,
    count: count,
    subtotal: subtotal,
    add: add,
    setQty: setQty,
    remove: remove,
    clear: clear,
    subscribe: subscribe,
    getProduct: getProduct,
    priceValue: priceValue,
    productName: productName,
    fmt: fmt,
    fmtNum: fmtNum,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
