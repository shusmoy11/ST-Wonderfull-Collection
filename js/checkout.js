/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — checkout.js
 *  Checkout page (checkout.html) + order confirmation
 *  (order-success.html). Demo payment selection UI with a
 *  clean seam for live payment gateway APIs.
 *  ------------------------------------------------------------
 *  • Load AFTER cart.js (uses window.ST_CART)
 *  • checkout.html?buy=<id> → single-item "Buy Now" checkout
 *  • Places a demo order into localStorage ("stwc_order"),
 *    clears the cart and redirects to order-success.html
 * ============================================================
 */
(function () {
  'use strict';

  var I18N = window.STWC_I18N;
  var CART = window.ST_CART;
  function t(key, vars) { return I18N ? I18N.t(key, vars) : key; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ==========================================================
     01. CHECKOUT CONFIGURATION
     ----------------------------------------------------------
     PAYMENT METHODS — "gateway" tells you which live API each
     option maps to. Set `enabled: true` when a gateway goes
     live and update processPayment() below accordingly.
     ========================================================== */
  var PAYMENT_METHODS = {
    visa:       { id: 'visa',       label: 'Visa',         type: 'card',   gateway: 'sslcommerz', enabled: false },
    mastercard: { id: 'mastercard', label: 'MasterCard',   type: 'card',   gateway: 'sslcommerz', enabled: false },
    bkash:      { id: 'bkash',      label: 'bKash',        type: 'mobile', gateway: 'bkash',      enabled: false },
    nagad:      { id: 'nagad',      label: 'Nagad',        type: 'mobile', gateway: 'nagad',      enabled: false },
    rocket:     { id: 'rocket',     label: 'DBBL Rocket',  type: 'mobile', gateway: 'rocket',     enabled: false }
  };

  /* Delivery charges (BDT) — flat-rate demo values */
  var DELIVERY_FEES = { inside: 60, outside: 120 };
  var DELIVERY_DAYS = 3; /* estimated delivery window (days from order) */

  /* Demo promo codes */
  var PROMOS = {
    WELCOME10: { kind: 'percent',  value: 10 },
    FREESHIP:  { kind: 'delivery', value: 0 }
  };

  /* ==========================================================
     02. STATE
     ========================================================== */
  var orderItems = [];   /* [{ product, qty }] — resolved for this checkout */
  var selectedPayment = null;
  var appliedPromo = null;
  var deliveryZone = 'inside';

  /* ==========================================================
     03. HELPERS
     ========================================================== */
  function lang() { return I18N && I18N.getLang ? I18N.getLang() : 'en'; }

  function totals() {
    var sub = orderItems.reduce(function (s, it) { return s + CART.priceValue(it.product) * it.qty; }, 0);
    var delivery = appliedPromo && appliedPromo.kind === 'delivery' ? 0 : DELIVERY_FEES[deliveryZone];
    var discount = appliedPromo && appliedPromo.kind === 'percent'
      ? Math.round(sub * appliedPromo.value / 100) : 0;
    return { sub: sub, delivery: delivery, discount: discount, total: sub - discount + delivery };
  }

  function orderId() {
    var d = new Date();
    var ymd = String(d.getFullYear()).slice(2) +
      String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    return 'SWC-' + ymd + '-' + (1000 + Math.floor(Math.random() * 9000));
  }

  /**
   * PROCESS PAYMENT  (DEMO)
   * ------------------------------------------------------------
   * Replace this function with your live gateway integration:
   *  • Card (Visa / MasterCard) → SSLCommerz, Shurjopay, AmanPay, 2Checkout...
   *  • bKash → bKash Payment Gateway (Tokenized Checkout / SSLCommerz bKash)
   *  • Nagad → Nagad Merchant API / SSLCommerz Nagad
   *  • Rocket → DBBL Rocket Merchant API / SSLCommerz Rocket
   * Keep the signature; call onSuccess(order, paymentId) ONLY after
   * the gateway returns a successful transaction.
   */
  function processPayment(order, paymentId, onSuccess) {
    /* DEMO: simulate a short processing delay, then succeed. */
    window.setTimeout(function () {
      onSuccess(order, 'DEMO-' + Math.floor(Math.random() * 1e6));
    }, 1400);
  }

  /* ==========================================================
     04. CHECKOUT PAGE
     ========================================================== */
  function initCheckout() {
    var root = $('#checkoutPage');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var buyId = params.get('buy');
    if (buyId) {
      var p = CART.getProduct(buyId);
      if (p) orderItems = [{ product: p, qty: Math.max(1, parseInt(params.get('qty'), 10) || 1) }];
    } else {
      orderItems = CART.getItems();
    }

    if (!orderItems.length) {
      root.innerHTML =
        '<div class="cart-page-empty co-empty">' +
          '<div class="cart-empty-ico">' + cartIco() + '</div>' +
          '<h2>' + t('err.emptyCart') + '</h2>' +
          '<a class="btn btn-primary btn-lg" href="products.html">' + t('cart.explore') + '</a>' +
        '</div>';
      return;
    }

    root.innerHTML = checkoutHtml();
    renderSummary();
    renderPaymentMethods();
    bindCheckout();
    CART.subscribe(function () {
      if (orderItems.length && !buyId) {
        orderItems = CART.getItems();
        if (orderItems.length) renderSummary();
      }
    });
  }

  function cartIco() {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>' +
      '<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';
  }

  function checkoutHtml() {
    return '' +
      '<form class="checkout-grid" id="checkoutForm" novalidate>' +
        '<div class="co-left">' +
          '<section class="co-card">' +
            '<h2 class="co-card-title">' + t('checkout.info') + '</h2>' +
            '<div class="co-fields">' +
              '<div class="field field-full">' +
                '<label for="coName">' + t('checkout.fullName') + ' <em>*</em></label>' +
                '<input type="text" id="coName" name="name" autocomplete="name" placeholder="' + t('checkout.fullNamePh') + '">' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="coPhone">' + t('checkout.mobile') + ' <em>*</em></label>' +
                '<input type="tel" id="coPhone" name="phone" inputmode="numeric" autocomplete="tel" placeholder="' + t('checkout.mobilePh') + '">' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="coEmail">' + t('checkout.email') + '</label>' +
                '<input type="email" id="coEmail" name="email" autocomplete="email" placeholder="' + t('checkout.emailPh') + '">' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field field-full">' +
                '<label for="coAddress">' + t('checkout.address') + ' <em>*</em></label>' +
                '<textarea id="coAddress" name="address" rows="2" autocomplete="street-address" placeholder="' + t('checkout.addressPh') + '"></textarea>' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="coDistrict">' + t('checkout.district') + ' <em>*</em></label>' +
                '<input type="text" id="coDistrict" name="district" autocomplete="address-level2" placeholder="' + t('checkout.districtPh') + '">' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="coPostal">' + t('checkout.postal') + ' <em>*</em></label>' +
                '<input type="text" id="coPostal" name="postal" inputmode="numeric" autocomplete="postal-code" placeholder="' + t('checkout.postalPh') + '">' +
                '<span class="field-err"></span>' +
              '</div>' +
              '<div class="field field-full">' +
                '<label for="coNotes">' + t('checkout.notes') + '</label>' +
                '<textarea id="coNotes" name="notes" rows="2" placeholder="' + t('checkout.notesPh') + '"></textarea>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="co-card">' +
            '<h2 class="co-card-title">' + t('checkout.payment') + '</h2>' +
            '<p class="co-card-sub">' + t('checkout.paymentSub') + '</p>' +
            '<div class="pay-grid" id="payMethods"></div>' +
            '<p class="co-promo-msg err" id="payErr"></p>' +
            '<p class="pay-demo-note">' + t('checkout.demo') + '</p>' +
          '</section>' +

          '<button type="submit" class="btn btn-buy btn-lg btn-block" id="placeOrderBtn">' +
            '<span class="btn-label">' + t('checkout.placeOrder') + '</span>' +
            '<span class="btn-spinner" aria-hidden="true"></span>' +
          '</button>' +
          '<p class="co-secure">' + t('checkout.secure') + '</p>' +
        '</div>' +

        '<aside class="co-right">' +
          '<section class="co-card co-summary">' +
            '<h2 class="co-card-title">' + t('checkout.summary') + '</h2>' +
            '<div class="co-items" id="coItems"></div>' +
            '<div class="co-delivery">' +
              '<label class="co-zone' + (deliveryZone === 'inside' ? ' active' : '') + '">' +
                '<input type="radio" name="coZone" value="inside" ' + (deliveryZone === 'inside' ? 'checked' : '') + '>' +
                '<span class="co-zone-name">' + t('checkout.deliveryInside') + '</span>' +
                '<span class="co-zone-fee">' + CART.fmt(DELIVERY_FEES.inside) + '</span>' +
              '</label>' +
              '<label class="co-zone' + (deliveryZone === 'outside' ? ' active' : '') + '">' +
                '<input type="radio" name="coZone" value="outside" ' + (deliveryZone === 'outside' ? 'checked' : '') + '>' +
                '<span class="co-zone-name">' + t('checkout.deliveryOutside') + '</span>' +
                '<span class="co-zone-fee">' + CART.fmt(DELIVERY_FEES.outside) + '</span>' +
              '</label>' +
            '</div>' +
            '<div class="co-promo">' +
              '<input type="text" id="coPromo" placeholder="' + t('checkout.promoPh') + '" aria-label="' + t('checkout.promo') + '">' +
              '<button type="button" class="btn btn-outline-dark btn-sm" id="coPromoBtn">' + t('checkout.apply') + '</button>' +
            '</div>' +
            '<p class="co-promo-msg" id="coPromoMsg"></p>' +
            '<div class="co-total-lines">' +
              '<div class="cs-row"><span>' + t('cart.subtotal') + '</span><strong data-co-sub></strong></div>' +
              '<div class="cs-row co-discount" id="coDiscountRow" hidden><span>' + t('checkout.discount') + '</span><strong data-co-disc></strong></div>' +
              '<div class="cs-row"><span>' + t('checkout.delivery') + '</span><strong data-co-del></strong></div>' +
              '<div class="cs-row cs-total"><span>' + t('cart.total') + '</span><strong data-co-total></strong></div>' +
            '</div>' +
          '</section>' +
        '</aside>' +
      '</form>';
  }

  function renderSummary() {
    var sub = $('#coItems');
    if (!sub) return;
    sub.innerHTML = orderItems.map(function (it) {
      var p = it.product;
      return '<div class="co-item">' +
        '<img src="' + p.image + '" alt="' + CART.productName(p) + '" loading="lazy" decoding="async" width="56" height="56">' +
        '<div class="co-item-info">' +
          '<h4>' + CART.productName(p) + '</h4>' +
          '<span>' + CART.fmt(CART.priceValue(p)) + ' \u00D7 ' + it.qty + '</span>' +
        '</div>' +
        '<strong>' + CART.fmt(CART.priceValue(p) * it.qty) + '</strong>' +
      '</div>';
    }).join('');

    var t = totals();
    setText('[data-co-sub]', CART.fmt(t.sub));
    setText('[data-co-del]', CART.fmt(t.delivery));
    setText('[data-co-total]', CART.fmt(t.total));
    var discRow = $('#coDiscountRow');
    if (appliedPromo && appliedPromo.kind === 'percent') {
      if (discRow) discRow.hidden = false;
      setText('[data-co-disc]', '\u2212 ' + CART.fmt(t.discount));
    } else if (discRow) {
      discRow.hidden = true;
    }
  }

  function setText(sel, val) {
    var el = $(sel);
    if (el) el.textContent = val;
  }

  /* ---- payment methods ---- */
  function renderPaymentMethods() {
    var grid = $('#payMethods');
    if (!grid) return;
    grid.innerHTML = Object.keys(PAYMENT_METHODS).map(function (id) {
      var m = PAYMENT_METHODS[id];
      return '<label class="pay-card" data-pay="' + id + '">' +
        '<input type="radio" name="payMethod" value="' + id + '"' +
          (selectedPayment === id ? ' checked' : '') + '>' +
        '<span class="pay-brand pay-brand-' + id + '" aria-hidden="true">' + brandHtml(id) + '</span>' +
        '<span class="pay-name">' + m.label + '</span>' +
        '<span class="pay-check">\u2713</span>' +
      '</label>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var card = e.target.closest ? e.target.closest('.pay-card') : null;
      if (!card) return;
      var id = card.getAttribute('data-pay');
      selectPayment(id);
    });
  }

  function brandHtml(id) {
    switch (id) {
      case 'visa': return '<span class="visa-word">VISA</span>';
      case 'mastercard': return '<span class="mc-dot mc-red"></span><span class="mc-dot mc-orange"></span>';
      case 'bkash': return '<span class="bkash-word">bKash</span>';
      case 'nagad': return '<span class="nagad-word">\u09A8\u0997\u09A6<small>nagad</small></span>';
      case 'rocket': return '<span class="rocket-word">Rocket</span>';
      default: return '';
    }
  }

  function selectPayment(id) {
    selectedPayment = id;
    $$('.pay-card').forEach(function (card) {
      var on = card.getAttribute('data-pay') === id;
      card.classList.toggle('selected', on);
      var input = card.querySelector('input');
      if (input) input.checked = on;
    });
  }

  /* ---- promo ---- */
  function applyPromo() {
    var input = $('#coPromo');
    var msg = $('#coPromoMsg');
    var code = (input && input.value ? input.value : '').trim().toUpperCase();
    if (!code) { if (msg) msg.textContent = ''; return; }
    var promo = PROMOS[code];
    if (!promo) {
      if (msg) { msg.textContent = t('checkout.promoInvalid'); msg.className = 'co-promo-msg err'; }
      return;
    }
    appliedPromo = promo;
    if (msg) { msg.textContent = t('checkout.promoApplied', { code: code }); msg.className = 'co-promo-msg ok'; }
    renderSummary();
  }

  /* ---- form validation ---- */
  function validators() {
    return [
      { el: $('#coName'),    test: function (v) { return v.trim().length > 1; },            err: t('err.name') },
      { el: $('#coPhone'),   test: function (v) { return /^(?:\+?880|0)?1[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '')); }, err: t('err.phone') },
      { el: $('#coEmail'),   test: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, err: t('err.email') },
      { el: $('#coAddress'), test: function (v) { return v.trim().length > 4; },            err: t('err.address') },
      { el: $('#coDistrict'),test: function (v) { return v.trim().length > 1; },            err: t('err.district') },
      { el: $('#coPostal'),  test: function (v) { return /^\d{4}$/.test(v.trim()); },       err: t('err.postal') }
    ];
  }

  function validate() {
    var firstBad = null;
    validators().forEach(function (f) {
      var wrap = f.el.closest('.field');
      var ok = f.test(f.el.value || '');
      f.el.classList.toggle('invalid', !ok);
      var errEl = wrap ? wrap.querySelector('.field-err') : null;
      if (errEl) errEl.textContent = ok ? '' : f.err;
      if (!ok && !firstBad) firstBad = f.el;
    });
    if (!selectedPayment) {
      var msg = $('#payErr');
      if (msg) msg.textContent = t('err.payment');
    }
    return !firstBad && !!selectedPayment;
  }

  function bindCheckout() {
    var form = $('#checkoutForm');
    if (!form) return;

    /* clear per-field errors while typing */
    form.addEventListener('input', function (e) {
      var el = e.target;
      if (el && el.closest && el.closest('.field')) {
        el.classList.remove('invalid');
        var err = el.closest('.field').querySelector('.field-err');
        if (err) err.textContent = '';
      }
    });

    /* delivery zone */
    form.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'coZone') {
        deliveryZone = e.target.value;
        $$('.co-zone').forEach(function (z) {
          z.classList.toggle('active', z.querySelector('input').checked);
        });
        renderSummary();
      }
    });

    /* promo */
    var promoBtn = $('#coPromoBtn');
    if (promoBtn) promoBtn.addEventListener('click', applyPromo);
    var promoInput = $('#coPromo');
    if (promoInput) {
      promoInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
    }

    /* submit */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.classList.contains('is-loading')) return;
      if (!validate()) return;
      placeOrder();
    });
  }

  /* ==========================================================
     05. PLACE ORDER (demo)
     ========================================================== */
  function placeOrder() {
    var form = $('#checkoutForm');
    var btn = $('#placeOrderBtn');
    var t0 = totals();

    var order = {
      id: orderId(),
      createdAt: Date.now(),
      items: orderItems.map(function (it) {
        return { id: it.product.id, name: CART.productName(it.product), price: it.product.price, qty: it.qty };
      }),
      customer: {
        name: $('#coName').value.trim(),
        phone: $('#coPhone').value.trim(),
        email: $('#coEmail').value.trim(),
        address: $('#coAddress').value.trim(),
        district: $('#coDistrict').value.trim(),
        postal: $('#coPostal').value.trim(),
        notes: $('#coNotes').value.trim()
      },
      deliveryZone: deliveryZone,
      payment: selectedPayment,
      money: { sub: t0.sub, discount: t0.discount, delivery: t0.delivery, total: t0.total }
    };

    if (form) form.classList.add('is-loading');
    if (btn) btn.setAttribute('aria-busy', 'true');

    processPayment(order, selectedPayment, function (placed, paymentRef) {
      placed.paymentRef = paymentRef;
      try { localStorage.setItem('stwc_order', JSON.stringify(placed)); } catch (e) {}
      CART.clear();
      window.location.href = 'order-success.html';
    });
  }

  /* ==========================================================
     06. ORDER SUCCESS PAGE
     ========================================================== */
  function initSuccess() {
    var root = $('#orderSuccessPage');
    if (!root) return;

    var order = null;
    try { order = JSON.parse(localStorage.getItem('stwc_order') || 'null'); } catch (e) { order = null; }

    if (!order) {
      root.innerHTML =
        '<div class="success-card">' +
          '<div class="success-check">!</div>' +
          '<h1>' + t('order.noOrder') + '</h1>' +
          '<a class="btn btn-primary btn-lg" href="products.html">' + t('order.continue') + '</a>' +
        '</div>';
      return;
    }

    var pay = PAYMENT_METHODS[order.payment];
    var est = new Date(order.createdAt + DELIVERY_DAYS * 86400000);
    var estTxt = est.toLocaleDateString(lang() === 'bn' ? 'bn-BD' : 'en-US', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    });

    root.innerHTML =
      '<div class="success-card">' +
        '<div class="success-check">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
        '</div>' +
        '<span class="success-chip">' + t('order.paidDemo') + '</span>' +
        '<h1>' + t('order.successTitle') + '</h1>' +
        '<p class="success-sub">' + t('order.successSub') + '</p>' +
        '<div class="success-grid">' +
          '<div class="success-field"><span>' + t('order.id') + '</span><strong>' + order.id + '</strong></div>' +
          '<div class="success-field"><span>' + t('order.customer') + '</span><strong>' + order.customer.name + '</strong></div>' +
          '<div class="success-field"><span>' + t('order.payment') + '</span><strong>' + (pay ? pay.label : order.payment) + '</strong></div>' +
          '<div class="success-field"><span>' + t('order.total') + '</span><strong>' + CART.fmt(order.money.total) + '</strong></div>' +
          '<div class="success-field"><span>' + t('order.estDelivery') + '</span><strong>' + estTxt + '</strong></div>' +
        '</div>' +
        '<p class="success-pending">' + t('order.pending') + '</p>' +
        '<div class="success-actions">' +
          '<a class="btn btn-primary btn-lg" href="products.html">' + t('order.continue') + '</a>' +
          '<a class="btn btn-outline-dark btn-lg" href="index.html">' + t('order.backHome') + '</a>' +
        '</div>' +
      '</div>';
  }

  /* ==========================================================
     07. INIT
     ========================================================== */
  function boot() {
    if (document.getElementById('checkoutPage')) initCheckout();
    if (document.getElementById('orderSuccessPage')) initSuccess();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
