/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — main.js
 *  Core site scripts: configuration, product data, rendering,
 *  header/menu/search, WhatsApp & Messenger integration,
 *  lightbox, counters helper, back-to-top.
 *  ------------------------------------------------------------
 *  IMPORTANT: set your real WhatsApp number, Messenger page
 *  name, phone and email below in the CONFIG section.
 * ============================================================
 */
(function () {
  'use strict';

  /* ==========================================================
     01. CONFIGURATION  (edit these before going live)
     ========================================================== */
  var WHATSAPP_NUMBER = '8801XXXXXXXXX';             // e.g. '8801712345678' (country code + number, no '+')
  var MESSENGER_PAGE = 'STWonderfulCollection';      // your Facebook page name for m.me links
  var STORE_NAME = 'ST Wonderful Collection';
  var STORE_PHONE = '+880 1XXX-XXXXXX';
  var STORE_EMAIL = 'contact@stwonderfulcollection.com';

  var MESSENGER_URL = 'https://m.me/' + MESSENGER_PAGE;

  /* ==========================================================
     02. HELPERS
     ========================================================== */
  var I18N = window.STWC_I18N;
  function t(key, vars) { return I18N ? I18N.t(key, vars) : key; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function waLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* ==========================================================
     03. PRODUCT DATA  (single source of truth for all pages)
     ========================================================== */
  /** Shorthand factory — every product inherits sane demo defaults. */
  function makeProduct(cfg) {
    return Object.assign({
      brand: 'ST Luxe',
      material: '',
      size: 'One Size',
      colors: ['#5c3a21', '#1d130a'],
      availability: 'in',
      keywords: [],
      gallery: null
    }, cfg);
  }

  var PRODUCTS = [
    /* ---------- WATCHES (8) ---------- */
    makeProduct({ id: 'watch-1', name: 'Royal Gold Automatic Watch', category: 'Watches', price: '\u09F3 2,450', oldPrice: '\u09F3 3,200', rating: 5,   badges: ['new', 'featured'], image: 'images/products/watches-1.svg', description: 'Premium automatic movement in a luxurious gold-tone case with scratch-resistant glass.', brand: 'Caspian', material: 'Stainless Steel, Sapphire Glass', size: '40mm dial', colors: ['#b8860b', '#2f2113'] }),
    makeProduct({ id: 'watch-2', name: 'Classic Silver Chronograph', category: 'Watches', price: '\u09F3 1,850', oldPrice: '\u09F3 2,400', rating: 4.8, badges: ['featured'], image: 'images/products/watches-2.svg', description: 'Elegant silver chronograph with a sleek stainless-steel bracelet and precise quartz movement.', brand: 'Caspian', material: 'Stainless Steel, Mineral Glass', size: '42mm dial', colors: ['#c0c4cc', '#1d130a'] }),
    makeProduct({ id: 'watch-3', name: 'Casual Leather Strap Watch', category: 'Watches', price: '\u09F3 1,250', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/watches-1.svg', description: 'Minimal everyday watch with a soft genuine-leather strap and a clean dial design.', brand: 'Urban Edge', material: 'Genuine Leather, Brass', size: '38mm dial', colors: ['#6b4226', '#d8c39a'] }),
    makeProduct({ id: 'watch-4', name: 'Midnight Blue Dress Watch', category: 'Watches', price: '\u09F3 2,150', oldPrice: '\u09F3 2,800', rating: 4.7, badges: ['new'], image: 'images/products/watches-2.svg', brand: 'Caspian', material: 'Stainless Steel, Mineral Glass', size: '41mm dial', colors: ['#1b2a4a', '#c0c4cc'] }),
    makeProduct({ id: 'watch-5', name: 'Rose Gold Minimal Watch', category: 'Watches', price: '\u09F3 1,950', oldPrice: null, rating: 4.6, badges: ['featured'], image: 'images/products/watches-1.svg', brand: 'Lumo', material: 'Stainless Steel, Mesh Strap', size: '36mm dial', colors: ['#d4a29c', '#f5efe6'] }),
    makeProduct({ id: 'watch-6', name: 'Titanium Sport Watch', category: 'Watches', price: '\u09F3 2,650', oldPrice: '\u09F3 3,400', rating: 4.8, badges: ['new', 'featured'], image: 'images/products/watches-2.svg', brand: 'Lumo', material: 'Titanium, Rubber Strap', size: '44mm dial', colors: ['#7a8288', '#1d130a'] }),
    makeProduct({ id: 'watch-7', name: 'Classic Black Analog Watch', category: 'Watches', price: '\u09F3 1,450', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/watches-1.svg', brand: 'Urban Edge', material: 'Stainless Steel, Leather', size: '39mm dial', colors: ['#111111', '#5c3a21'] }),
    makeProduct({ id: 'watch-8', name: 'Smart Hybrid Watch', category: 'Watches', price: '\u09F3 3,250', oldPrice: '\u09F3 4,100', rating: 4.9, badges: ['new'], image: 'images/products/watches-2.svg', brand: 'Nova Tech', material: 'Aluminium, Gorilla Glass', size: '43mm dial', colors: ['#22262b', '#c0c4cc'] }),

    /* ---------- BELTS (8) ---------- */
    makeProduct({ id: 'belt-1', name: 'Genuine Leather Belt', category: 'Belts', price: '\u09F3 850', oldPrice: '\u09F3 1,100', rating: 4.9, badges: ['featured'], image: 'images/products/belts-1.svg', description: 'Hand-finished genuine leather belt with a premium automatic buckle for a sharp look.', brand: 'LeatherCraft', material: 'Genuine Leather', size: '36 / 38 / 40 inch', colors: ['#4a2d17', '#111111'] }),
    makeProduct({ id: 'belt-2', name: 'Premium Auto Buckle Belt', category: 'Belts', price: '\u09F3 1,150', oldPrice: null, rating: 4.7, badges: ['new'], image: 'images/products/belts-2.svg', description: 'Durable woven leather belt with an elegant self-locking buckle that never slips.', brand: 'LeatherCraft', material: 'Woven Leather, Zinc Alloy', size: '36 / 38 / 40 inch', colors: ['#2f2113', '#7a3c1d'] }),
    makeProduct({ id: 'belt-3', name: 'Casual Canvas Belt', category: 'Belts', price: '\u09F3 650', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/belts-1.svg', description: 'Lightweight canvas belt in classic tones, perfect for everyday casual wear.', brand: 'StreetLine', material: 'Canvas, Metal Buckle', size: '34 / 36 / 38 inch', colors: ['#6b5a48', '#1d130a'] }),
    makeProduct({ id: 'belt-4', name: 'Reverse Leather Belt', category: 'Belts', price: '\u09F3 950', oldPrice: '\u09F3 1,250', rating: 4.6, badges: [], image: 'images/products/belts-2.svg', brand: 'LeatherCraft', material: 'Full-Grain Leather', size: '36 / 38 / 40 inch', colors: ['#8a5a33', '#d8c39a'] }),
    makeProduct({ id: 'belt-5', name: 'Braided Leather Belt', category: 'Belts', price: '\u09F3 1,050', oldPrice: null, rating: 4.8, badges: ['new', 'featured'], image: 'images/products/belts-1.svg', brand: 'Milan & Co', material: 'Braided Leather', size: '34 / 36 inch', colors: ['#5c3a21', '#2f2113'] }),
    makeProduct({ id: 'belt-6', name: 'Slim Dress Belt', category: 'Belts', price: '\u09F3 780', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/belts-2.svg', brand: 'Milan & Co', material: 'Smooth Leather, Steel Buckle', size: '32 / 34 / 36 inch', colors: ['#111111', '#4a2d17'] }),
    makeProduct({ id: 'belt-7', name: 'Executive Leather Belt', category: 'Belts', price: '\u09F3 1,280', oldPrice: '\u09F3 1,600', rating: 4.7, badges: ['featured'], image: 'images/products/belts-1.svg', brand: 'LeatherCraft', material: 'Premium Leather', size: '36 / 38 / 40 inch', colors: ['#4a2d17', '#111111'] }),
    makeProduct({ id: 'belt-8', name: 'Elastic Belt with Buckle Set', category: 'Belts', price: '\u09F3 690', oldPrice: null, rating: 4.3, badges: [], image: 'images/products/belts-2.svg', brand: 'StreetLine', material: 'Stretch Fabric', size: 'Free Size (90-110cm)', colors: ['#1d130a', '#6b5a48'] }),

    /* ---------- SUNGLASSES (8) ---------- */
    makeProduct({ id: 'sunglass-1', name: 'Aviator Classic Sunglasses', category: 'Sunglasses', price: '\u09F3 950', oldPrice: '\u09F3 1,300', rating: 5, badges: ['new', 'featured'], image: 'images/products/sunglasses-1.svg', description: 'Timeless aviator frames with UV-protected lenses and a comfortable metal fit.', brand: 'Solaris', material: 'Metal Frame, UV400 Lens', size: 'Free Size', colors: ['#1d130a', '#b8860b'] }),
    makeProduct({ id: 'sunglass-2', name: 'Polarized Sports Sunglasses', category: 'Sunglasses', price: '\u09F3 1,050', oldPrice: null, rating: 4.7, badges: ['featured'], image: 'images/products/sunglasses-2.svg', description: 'Polarized lenses that cut glare perfectly, ideal for driving and outdoor sports.', brand: 'Ventura', material: 'Polycarbonate, Rubber Grip', size: 'Free Size', colors: ['#22262b', '#7a3c1d'] }),
    makeProduct({ id: 'sunglass-3', name: 'Retro Round Sunglasses', category: 'Sunglasses', price: '\u09F3 750', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/sunglasses-1.svg', description: 'Vintage round frames that add a bold, artistic touch to any outfit.', brand: 'Solaris', material: 'Metal Frame, UV400 Lens', size: 'Free Size', colors: ['#5c3a21', '#111111'] }),
    makeProduct({ id: 'sunglass-4', name: 'Wayfarer Square Sunglasses', category: 'Sunglasses', price: '\u09F3 890', oldPrice: '\u09F3 1,150', rating: 4.6, badges: [], image: 'images/products/sunglasses-2.svg', brand: 'Ventura', material: 'Acetate Frame', size: 'Free Size', colors: ['#111111', '#6b4226'] }),
    makeProduct({ id: 'sunglass-5', name: 'Cat-Eye Ladies Sunglasses', category: 'Sunglasses', price: '\u09F3 980', oldPrice: null, rating: 4.8, badges: ['new'], image: 'images/products/sunglasses-1.svg', brand: 'Solaris', material: 'Acetate Frame, UV400 Lens', size: 'Free Size', colors: ['#2f2113', '#d4a29c'] }),
    makeProduct({ id: 'sunglass-6', name: 'Oversized Fashion Sunglasses', category: 'Sunglasses', price: '\u09F3 1,120', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/sunglasses-2.svg', brand: 'Bella Vista', material: 'Acetate Frame', size: 'Free Size', colors: ['#5c3a21', '#1b2a4a'] }),
    makeProduct({ id: 'sunglass-7', name: 'Classic Round Metal Sunglasses', category: 'Sunglasses', price: '\u09F3 850', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/sunglasses-1.svg', brand: 'Bella Vista', material: 'Metal Frame, UV400 Lens', size: 'Free Size', colors: ['#b8860b', '#111111'] }),
    makeProduct({ id: 'sunglass-8', name: 'Clip-On Driving Sunglasses', category: 'Sunglasses', price: '\u09F3 780', oldPrice: null, rating: 4.3, badges: [], image: 'images/products/sunglasses-2.svg', brand: 'Ventura', material: 'Polycarbonate, UV400 Lens', size: 'Clip-On (Fits most frames)', colors: ['#22262b', '#1d130a'] }),

    /* ---------- WALLETS (8) ---------- */
    makeProduct({ id: 'wallet-1', name: 'Luxury Leather Wallet', category: 'Wallets', price: '\u09F3 1,350', oldPrice: '\u09F3 1,700', rating: 4.9, badges: ['featured'], image: 'images/products/wallets-1.svg', description: 'Genuine leather wallet with 8 card slots, a cash section and premium stitching.', brand: 'Urban Edge', material: 'Genuine Leather', size: 'Standard', colors: ['#4a2d17', '#111111'] }),
    makeProduct({ id: 'wallet-2', name: 'Compact Card Holder', category: 'Wallets', price: '\u09F3 550', oldPrice: null, rating: 4.5, badges: ['new'], image: 'images/products/wallets-2.svg', description: 'Slim card holder that slips easily into any pocket or small bag.', brand: 'Urban Edge', material: 'PU Leather', size: 'Slim', colors: ['#2f2113', '#6b4226'] }),
    makeProduct({ id: 'wallet-3', name: 'Premium Bifold Wallet', category: 'Wallets', price: '\u09F3 750', oldPrice: null, rating: 4.6, badges: [], image: 'images/products/wallets-1.svg', description: 'Classic bifold wallet with RFID protection and a soft-touch premium finish.', brand: 'LeatherCraft', material: 'PU Leather, RFID Shield', size: 'Standard', colors: ['#1d130a', '#4a2d17'] }),
    makeProduct({ id: 'wallet-4', name: 'Slim Bifold Wallet', category: 'Wallets', price: '\u09F3 690', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/wallets-2.svg', brand: 'Urban Edge', material: 'PU Leather', size: 'Slim', colors: ['#111111', '#5c3a21'] }),
    makeProduct({ id: 'wallet-5', name: 'Money Clip Wallet', category: 'Wallets', price: '\u09F3 890', oldPrice: '\u09F3 1,100', rating: 4.7, badges: ['new', 'featured'], image: 'images/products/wallets-1.svg', brand: 'Milan & Co', material: 'Genuine Leather, Steel Clip', size: 'Standard', colors: ['#4a2d17', '#2f2113'] }),
    makeProduct({ id: 'wallet-6', name: 'Classic Coin Purse', category: 'Wallets', price: '\u09F3 480', oldPrice: null, rating: 4.3, badges: [], image: 'images/products/wallets-2.svg', brand: 'StreetLine', material: 'PU Leather', size: 'Small', colors: ['#6b4226', '#1b2a4a'] }),
    makeProduct({ id: 'wallet-7', name: 'Passport Travel Wallet', category: 'Wallets', price: '\u09F3 1,150', oldPrice: '\u09F3 1,450', rating: 4.8, badges: ['featured'], image: 'images/products/wallets-1.svg', brand: 'LeatherCraft', material: 'Genuine Leather', size: 'Travel (Passport Size)', colors: ['#5c3a21', '#111111'] }),
    makeProduct({ id: 'wallet-8', name: 'RFID Travel Wallet', category: 'Wallets', price: '\u09F3 1,290', oldPrice: null, rating: 4.6, badges: ['new'], image: 'images/products/wallets-2.svg', brand: 'Milan & Co', material: 'PU Leather, RFID Shield', size: 'Standard', colors: ['#1d130a', '#7a3c1d'] }),

    /* ---------- BAGS (8) ---------- */
    makeProduct({ id: 'bag-1', name: 'Premium Leather Handbag', category: 'Bags', price: '\u09F3 3,450', oldPrice: '\u09F3 4,200', rating: 5, badges: ['featured'], image: 'images/products/bags-1.svg', description: 'Elegant handbag crafted from premium leather with gold-tone hardware and lining.', brand: 'Velvet Row', material: 'Premium Leather', size: 'Medium (32x24x12cm)', colors: ['#5c3a21', '#111111'] }),
    makeProduct({ id: 'bag-2', name: 'Casual Everyday Backpack', category: 'Bags', price: '\u09F3 1,950', oldPrice: null, rating: 4.6, badges: [], image: 'images/products/bags-2.svg', description: 'Spacious, stylish backpack with a padded laptop compartment and sturdy zips.', brand: 'TravelPro', material: 'Nylon, Polyester', size: '40L', colors: ['#2f2113', '#6b5a48'] }),
    makeProduct({ id: 'bag-3', name: 'Travel Duffle Bag', category: 'Bags', price: '\u09F3 2,750', oldPrice: null, rating: 4.8, badges: ['new', 'featured'], image: 'images/products/bags-1.svg', description: 'Durable duffle bag with generous capacity for travel, gym and weekend getaways.', brand: 'TravelPro', material: 'Water-Resistant Canvas', size: '60L', colors: ['#1d130a', '#7a3c1d'] }),
    makeProduct({ id: 'bag-4', name: 'Chic Tote Bag', category: 'Bags', price: '\u09F3 2,250', oldPrice: '\u09F3 2,800', rating: 4.7, badges: [], image: 'images/products/bags-2.svg', brand: 'Velvet Row', material: 'Faux Leather', size: 'Large (38x30x14cm)', colors: ['#d4a29c', '#5c3a21'] }),
    makeProduct({ id: 'bag-5', name: 'Elegant Evening Clutch', category: 'Bags', price: '\u09F3 1,780', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/bags-1.svg', brand: 'Bella Vista', material: 'Satin, Crystal Accent', size: 'Small (24x14cm)', colors: ['#111111', '#b8860b'] }),
    makeProduct({ id: 'bag-6', name: 'Crossbody Sling Bag', category: 'Bags', price: '\u09F3 1,450', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/bags-2.svg', brand: 'StreetLine', material: 'Canvas, PU Trim', size: 'Medium', colors: ['#6b5a48', '#1d130a'] }),
    makeProduct({ id: 'bag-7', name: 'Laptop Messenger Bag', category: 'Bags', price: '\u09F3 2,650', oldPrice: '\u09F3 3,300', rating: 4.8, badges: ['featured'], image: 'images/products/bags-1.svg', brand: 'TravelPro', material: 'Water-Resistant Nylon', size: 'Fits 15.6" Laptop', colors: ['#2f2113', '#111111'] }),
    makeProduct({ id: 'bag-8', name: 'Mini Backpack', category: 'Bags', price: '\u09F3 1,150', oldPrice: null, rating: 4.3, badges: ['new'], image: 'images/products/bags-2.svg', brand: 'Velvet Row', material: 'PU Leather', size: 'Compact', colors: ['#d4a29c', '#5c3a21'] }),

    /* ---------- PERFUMES (6) ---------- */
    makeProduct({ id: 'perfume-1', name: 'Signature Eau de Parfum 100ml', category: 'Perfumes', price: '\u09F3 1,650', oldPrice: '\u09F3 2,100', rating: 4.9, badges: ['featured'], image: 'images/products/perfumes-1.svg', description: 'A captivating long-lasting signature fragrance presented in a premium glass bottle.', brand: 'Aroma Royale', material: 'Eau de Parfum', size: '100ml', colors: ['#d4af37', '#5c3a21'] }),
    makeProduct({ id: 'perfume-2', name: 'Fresh Cologne 50ml', category: 'Perfumes', price: '\u09F3 950', oldPrice: null, rating: 4.6, badges: ['new'], image: 'images/products/perfumes-2.svg', description: 'Light, refreshing cologne that keeps you confident and fresh all day long.', brand: 'Aroma Royale', material: 'Eau de Toilette', size: '50ml', colors: ['#7fb7c9', '#f5efe6'] }),
    makeProduct({ id: 'perfume-3', name: 'Luxury Gift Perfume Set', category: 'Perfumes', price: '\u09F3 2,250', oldPrice: null, rating: 4.8, badges: ['featured'], image: 'images/products/perfumes-1.svg', description: 'A curated set of premium fragrances, beautifully boxed — the perfect gift.', brand: 'Aroma Royale', material: 'Eau de Parfum Set', size: '3 x 30ml', colors: ['#b8860b', '#111111'] }),
    makeProduct({ id: 'perfume-4', name: 'Oud Royal Parfum 50ml', category: 'Perfumes', price: '\u09F3 2,850', oldPrice: '\u09F3 3,500', rating: 5, badges: ['new', 'featured'], image: 'images/products/perfumes-2.svg', brand: 'Oud House', material: 'Attar / Parfum Oil', size: '50ml', colors: ['#4a2d17', '#111111'] }),
    makeProduct({ id: 'perfume-5', name: 'Citrus Sport Body Spray 150ml', category: 'Perfumes', price: '\u09F3 780', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/perfumes-1.svg', brand: 'Sportz', material: 'Body Spray', size: '150ml', colors: ['#3f8f3f', '#f5efe6'] }),
    makeProduct({ id: 'perfume-6', name: 'Rose Bloom Femme 75ml', category: 'Perfumes', price: '\u09F3 1,420', oldPrice: '\u09F3 1,800', rating: 4.7, badges: ['new'], image: 'images/products/perfumes-2.svg', brand: 'Bella Vista', material: 'Eau de Parfum', size: '75ml', colors: ['#c1446a', '#f5efe6'] }),

    /* ---------- CAPS (6) ---------- */
    makeProduct({ id: 'cap-1', name: 'Classic Cotton Cap', category: 'Caps', price: '\u09F3 450', oldPrice: null, rating: 4.4, badges: ['featured'], image: 'images/products/caps-1.svg', description: 'Breathable cotton cap with an adjustable strap and a comfortable premium fit.', brand: 'Headway', material: 'Cotton Twill', size: 'Adjustable', colors: ['#1d130a', '#5c3a21'] }),
    makeProduct({ id: 'cap-2', name: 'Premium Snapback Cap', category: 'Caps', price: '\u09F3 650', oldPrice: '\u09F3 800', rating: 4.6, badges: ['new'], image: 'images/products/caps-2.svg', description: 'Structured snapback with stylish embroidery and a durable, shape-keeping fabric.', brand: 'Headway', material: 'Cotton, Polyester', size: 'Adjustable', colors: ['#2f2113', '#7a3c1d'] }),
    makeProduct({ id: 'cap-3', name: 'Embroidered Sports Cap', category: 'Caps', price: '\u09F3 550', oldPrice: null, rating: 4.3, badges: [], image: 'images/products/caps-1.svg', description: 'Sporty cap with breathable mesh panels and elegant embroidery details.', brand: 'ActiveCore', material: 'Mesh, Polyester', size: 'Adjustable', colors: ['#1b2a4a', '#111111'] }),
    makeProduct({ id: 'cap-4', name: 'Denim Trucker Cap', category: 'Caps', price: '\u09F3 580', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/caps-2.svg', brand: 'StreetLine', material: 'Denim, Mesh Back', size: 'Adjustable', colors: ['#3f5c8c', '#1d130a'] }),
    makeProduct({ id: 'cap-5', name: 'Beanie Knitted Cap', category: 'Caps', price: '\u09F3 390', oldPrice: null, rating: 4.2, badges: [], image: 'images/products/caps-1.svg', brand: 'WarmWear', material: 'Acrylic Knit', size: 'One Size', colors: ['#111111', '#5c3a21'] }),
    makeProduct({ id: 'cap-6', name: 'Classic Bucket Hat', category: 'Caps', price: '\u09F3 520', oldPrice: null, rating: 4.5, badges: ['new'], image: 'images/products/caps-2.svg', brand: 'StreetLine', material: 'Cotton Canvas', size: 'One Size', colors: ['#6b5a48', '#d8c39a'] }),

    /* ---------- GIFT ITEMS (6) ---------- */
    makeProduct({ id: 'gift-1', name: 'Premium Gift Hamper', category: 'Gift Items', price: '\u09F3 1,850', oldPrice: '\u09F3 2,300', rating: 5, badges: ['featured'], image: 'images/products/gifts-1.svg', description: 'A beautiful hamper filled with premium goodies for weddings and special occasions.', brand: 'Celebrate', material: 'Assorted, Gift Wrapped', size: 'Large', colors: ['#b8860b', '#5c3a21'] }),
    makeProduct({ id: 'gift-2', name: 'Elegant Gift Box Set', category: 'Gift Items', price: '\u09F3 1,250', oldPrice: null, rating: 4.8, badges: ['new'], image: 'images/products/gifts-2.svg', description: 'A perfectly wrapped gift box set for birthdays, anniversaries and celebrations.', brand: 'Celebrate', material: 'Assorted, Gift Wrapped', size: 'Medium', colors: ['#d4a29c', '#f5efe6'] }),
    makeProduct({ id: 'gift-3', name: 'Celebration Gift Combo', category: 'Gift Items', price: '\u09F3 1,050', oldPrice: null, rating: 4.7, badges: [], image: 'images/products/gifts-1.svg', description: 'A joyful combination of chocolates, flowers and stylish accessories.', brand: 'Celebrate', material: 'Assorted', size: 'Medium', colors: ['#c1446a', '#b8860b'] }),
    makeProduct({ id: 'gift-4', name: 'Personalized Mug Set', category: 'Gift Items', price: '\u09F3 690', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/gifts-2.svg', brand: 'Memento', material: 'Ceramic', size: 'Set of 2', colors: ['#ffffff', '#1d130a'] }),
    makeProduct({ id: 'gift-5', name: 'Scented Candle Gift Set', category: 'Gift Items', price: '\u09F3 850', oldPrice: '\u09F3 1,100', rating: 4.6, badges: ['new', 'featured'], image: 'images/products/gifts-1.svg', brand: 'Memento', material: 'Soy Wax, Glass Jar', size: 'Set of 3', colors: ['#f7dd8a', '#5c3a21'] }),
    makeProduct({ id: 'gift-6', name: 'Photo Frame Combo', category: 'Gift Items', price: '\u09F3 780', oldPrice: null, rating: 4.4, badges: [], image: 'images/products/gifts-2.svg', brand: 'Memento', material: 'Wood, Glass', size: '3 Frames', colors: ['#4a2d17', '#111111'] }),

    /* ---------- ACCESSORIES (6) ---------- */
    makeProduct({ id: 'acc-1', name: 'Stainless Steel Necklace', category: 'Accessories', price: '\u09F3 850', oldPrice: '\u09F3 1,100', rating: 4.9, badges: ['new', 'featured'], image: 'images/products/accessories-1.svg', description: 'Anti-tarnish stainless steel necklace with a polished, premium mirror finish.', brand: 'Luxe Metals', material: 'Stainless Steel', size: '45cm Chain', colors: ['#c0c4cc', '#b8860b'] }),
    makeProduct({ id: 'acc-2', name: 'Designer Bracelet Set', category: 'Accessories', price: '\u09F3 950', oldPrice: null, rating: 4.6, badges: ['featured'], image: 'images/products/accessories-2.svg', description: 'A trendy set of designer bracelets to complete every look, formal or casual.', brand: 'Luxe Metals', material: 'Stainless Steel, Leather', size: 'Set of 3', colors: ['#b8860b', '#1d130a'] }),
    makeProduct({ id: 'acc-3', name: 'Trendy Sunglasses Chain', category: 'Accessories', price: '\u09F3 550', oldPrice: null, rating: 4.5, badges: [], image: 'images/products/accessories-1.svg', description: 'A stylish chain to keep your sunglasses secure and fashion-forward.', brand: 'Bella Vista', material: 'Metal, Beaded', size: 'One Size', colors: ['#b8860b', '#111111'] }),
    makeProduct({ id: 'acc-4', name: 'Men\'s Titanium Ring Set', category: 'Accessories', price: '\u09F3 1,250', oldPrice: '\u09F3 1,600', rating: 4.7, badges: ['new'], image: 'images/products/accessories-2.svg', brand: 'Luxe Metals', material: 'Titanium, Steel', size: 'Free Size (Adjustable)', colors: ['#22262b', '#b8860b'] }),
    makeProduct({ id: 'acc-5', name: 'Classic Cufflink Set', category: 'Accessories', price: '\u09F3 980', oldPrice: null, rating: 4.6, badges: [], image: 'images/products/accessories-1.svg', brand: 'Milan & Co', material: 'Steel, Enamel', size: 'Pair', colors: ['#b8860b', '#111111'] }),
    makeProduct({ id: 'acc-6', name: 'Hair Accessories Set', category: 'Accessories', price: '\u09F3 680', oldPrice: null, rating: 4.4, badges: ['featured'], image: 'images/products/accessories-2.svg', brand: 'Bella Vista', material: 'Alloy, Resin', size: 'Set of 8', colors: ['#d4a29c', '#c1446a'] })
  ];

  var CATEGORIES = ['Watches', 'Belts', 'Sunglasses', 'Wallets', 'Bags', 'Perfumes', 'Caps', 'Gift Items', 'Accessories'];

  var NAV_LINKS = [
    { key: 'nav.home', href: 'index.html' },
    { key: 'nav.products', href: 'products.html' },
    { key: 'nav.categories', href: 'index.html#categories' },
    { key: 'nav.about', href: 'about.html' },
    { key: 'nav.gallery', href: 'gallery.html' },
    { key: 'nav.contact', href: 'contact.html' }
  ];

  /* Shared filter state (used by search.js and filter.js) */
  var state = { search: '', category: 'All' };

  /* ==========================================================
     04. UI BUILDERS
     ========================================================== */
  var STAR_PATH = 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
  var WA_ICON = '<img class="ico" src="icons/whatsapp.svg" alt="" aria-hidden="true">';
  var CART_ICON = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>' +
    '<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';
  var BUY_ICON = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>';

  function starsHtml(rating) {
    var filled = Math.round(rating) || 0;
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += '<span class="star-wrap' + (i <= filled ? ' is-fill' : '') + '">' +
        '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="' + STAR_PATH + '"/></svg></span>';
    }
    return '<span class="stars" role="img" aria-label="' + t('common.rated', { rating: rating.toFixed(1) }) + '">' + out +
      '<span class="stars-num">' + rating.toFixed(1) + '</span></span>';
  }

  function badgesHtml(product) {
    var out = '';
    var badges = product.badges || [];
    if (badges.indexOf('new') > -1) {
      out += '<span class="product-badge badge-new">' + t('common.badgeNew') + '</span>';
    }
    if (badges.indexOf('featured') > -1) {
      out += '<span class="product-badge badge-featured">' + t('common.badgeFeatured') + '</span>';
    }
    return out;
  }

  function translateOr(key, fallback) {
    var value = t(key);
    return value === key ? fallback : value;
  }
  function productName(p) { return translateOr('prod.' + p.id + '.name', p.name); }
  function productDesc(p) {
    var value = t('prod.' + p.id + '.desc');
    if (value !== 'prod.' + p.id + '.desc') return value;
    if (p.description) return p.description;
    return p.name + ' \u2014 a premium pick from ' + (p.brand || STORE_NAME) +
      ' in the ' + categoryName(p.category) + ' collection.';
  }
  function categoryName(cat) { return t('cat.' + cat); }

  function productCard(product, index) {
    var delay = Math.min((index || 0) * 0.06, 0.6).toFixed(2);
    var name = productName(product);
    var old = product.oldPrice ? '<span class="price-old">' + product.oldPrice + '</span>' : '';
    return '' +
      '<article class="product-card" style="animation-delay:' + delay + 's">' +
        '<div class="product-media" data-product-id="' + product.id + '">' +
          badgesHtml(product) +
          '<img src="' + product.image + '" alt="' + name + ' — ' + STORE_NAME + '" loading="lazy" decoding="async" width="640" height="640">' +
          '<button type="button" class="product-media-overlay" data-product-id="' + product.id + '" aria-label="' + t('common.viewProduct') + ': ' + name + '">' +
            '<span class="pm-view-btn">\uD83D\uDC41 <span>' + t('common.viewProduct') + '</span></span>' +
          '</button>' +
        '</div>' +
        '<div class="product-body">' +
          '<div class="product-meta">' +
            '<span class="product-cat">' + categoryName(product.category) + '</span>' +
            starsHtml(product.rating) +
          '</div>' +
          '<h3 class="product-name">' + name + '</h3>' +
          '<p class="product-desc">' + productDesc(product) + '</p>' +
          '<div class="product-price-row">' +
            '<span class="price">' + product.price + '</span>' + old +
          '</div>' +
          '<div class="product-actions">' +
            '<div class="pa-row">' +
              '<button type="button" class="btn btn-cart order-btn" data-add-cart data-id="' + product.id + '">' +
                CART_ICON + '<span>' + t('cart.addToCart') + '</span>' +
              '</button>' +
              '<button type="button" class="btn btn-buy order-btn btn-shine" data-buy-now data-id="' + product.id + '">' +
                BUY_ICON + '<span>' + t('cart.buyNow') + '</span>' +
              '</button>' +
            '</div>' +
            '<button type="button" class="btn btn-wa order-btn" data-whatsapp data-name="' + name + '" data-price="' + product.price + '">' +
              WA_ICON + '<span>' + t('popup.orderNow') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderProducts(list, grid) {
    if (!grid) return;
    grid.innerHTML = list.map(productCard).join('');
    if (window.ST && typeof window.ST.refreshReveals === 'function') window.ST.refreshReveals();
  }

  /** Combined search + category filtering for the products page. */
  function applyFilters() {
    var q = state.search.toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var matchCat = state.category === 'All' || p.category === state.category;
      var hay = (productName(p) + ' ' + productDesc(p) + ' ' + categoryName(p.category) + ' ' +
        p.name + ' ' + (p.description || '') + ' ' + p.category + ' ' +
        (p.brand || '') + ' ' + (p.material || '') + ' ' + (p.size || '') + ' ' +
        (p.keywords || []).join(' ')).toLowerCase();
      var matchSearch = !q || hay.indexOf(q) > -1;
      return matchCat && matchSearch;
    });

    var grid = $('#productsGrid');
    if (grid) {
      grid.classList.remove('grid-swap');
      void grid.offsetWidth; // restart the swap animation on re-render
      renderProducts(list, grid);
      grid.classList.add('grid-swap');
    }

    var count = $('#resultsCount');
    if (count) count.textContent = list.length + ' ' + t('products.count');

    var empty = $('#emptyState');
    if (empty) empty.hidden = list.length > 0;
  }

  /* ==========================================================
     04b. PRODUCT DETAILS MODAL
     ========================================================== */
  var modalOpen = false;
  var modalProductId = null;
  var lastFocused = null;

  var COLOR_NAMES = {
    '#5c3a21': 'Chocolate', '#1d130a': 'Espresso', '#111111': 'Black', '#22262b': 'Gunmetal',
    '#b8860b': 'Gold', '#c0c4cc': 'Silver', '#d4af37': 'Golden', '#2f2113': 'Umber',
    '#6b4226': 'Walnut', '#d8c39a': 'Beige', '#1b2a4a': 'Midnight Blue', '#d4a29c': 'Rose',
    '#f5efe6': 'Ivory', '#7a8288': 'Titanium', '#8a5a33': 'Tan', '#6b5a48': 'Taupe',
    '#7a3c1d': 'Rust', '#4a2d17': 'Saddle', '#3f8f3f': 'Green', '#7fb7c9': 'Sky',
    '#c1446a': 'Rose Pink', '#3f5c8c': 'Denim', '#f7dd8a': 'Butter', '#ffffff': 'White'
  };
  function colorName(hex) { return COLOR_NAMES[hex] || hex; }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function availabilityClass(p) {
    var a = p.availability || 'in';
    if (a === 'low') return { cls: 'low', key: 'popup.lowStock' };
    if (a === 'out') return { cls: 'out', key: 'popup.outStock' };
    return { cls: 'in', key: 'popup.inStock' };
  }

  function modalFeatures(p) {
    var out = [];
    if (p.brand) out.push(t('popup.featureBrand', { brand: p.brand }));
    if (p.material) out.push(t('popup.featureMaterial', { material: p.material }));
    out.push(t('popup.featureWarranty'));
    out.push(t('popup.featureDelivery'));
    if (p.colors && p.colors.length > 1) out.push(t('popup.featureColors'));
    out.push(t('popup.featureWhatsApp'));
    return out;
  }

  function modalGallery(p) {
    var imgs = [p.image];
    if (p.gallery && p.gallery.length) imgs = imgs.concat(p.gallery);
    return imgs;
  }

  function relatedSection(p) {
    var rel = PRODUCTS.filter(function (x) {
      return x.id !== p.id && x.category === p.category;
    }).slice(0, 4);
    if (!rel.length) return '';
    return '' +
      '<div class="pm-related">' +
        '<h3>' + t('popup.related') + '</h3>' +
        '<div class="pm-related-grid">' +
          rel.map(function (r) {
            return '<button type="button" class="pm-rel-card" data-product-id="' + r.id + '">' +
              '<img src="' + r.image + '" alt="' + productName(r) + '" loading="lazy" decoding="async" width="200" height="200">' +
              '<span class="pm-rel-body"><span class="pm-rel-name">' + productName(r) + '</span>' +
              '<span class="pm-rel-price">' + r.price + '</span></span>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function modalCouponHtml() {
    return '' +
      '<div class="pm-coupon">' +
        '<span class="pm-coupon-code">WELCOME10</span>' +
        '<span class="pm-coupon-text">' + t('popup.couponText', { code: 'WELCOME10', value: '10%' }) + '</span>' +
      '</div>';
  }

  function buildProductModalHtml(p) {
    var name = productName(p);
    var avail = availabilityClass(p);
    var old = p.oldPrice ? '<span class="pm-price-old">' + p.oldPrice + '</span>' : '';
    var gallery = modalGallery(p);
    var thumbs = gallery.length > 1
      ? '<div class="pm-thumbs">' + gallery.map(function (g, i) {
          return '<button type="button" class="pm-thumb' + (i === 0 ? ' active' : '') + '" data-pm-img="' + i + '" aria-label="' + name + '">' +
            '<img src="' + g + '" alt="" loading="lazy" decoding="async" width="64" height="64"></button>';
        }).join('') + '</div>'
      : '';

    var specs = [
      { k: t('popup.brand'), v: p.brand },
      { k: t('popup.material'), v: p.material },
      { k: t('popup.size'), v: p.size },
      { k: t('popup.colors'), v: (p.colors || []).map(colorName).join(', ') }
    ].filter(function (s) { return s.v; });

    var features = modalFeatures(p);

    return '' +
      '<div class="pm-grid">' +
        '<div class="pm-media">' +
          '<img id="pmMainImg" src="' + p.image + '" alt="' + name + ' \u2014 ' + STORE_NAME + '" loading="lazy" decoding="async" width="640" height="640">' +
          thumbs +
        '</div>' +
        '<div class="pm-info">' +
          '<span class="pm-cat">' + categoryName(p.category) + '</span>' +
          '<h2 class="pm-title" id="productModalTitle">' + name + '</h2>' +
          '<div class="pm-rating">' + starsHtml(p.rating) + '</div>' +
          '<div class="pm-price-row"><span class="pm-price">' + p.price + '</span>' + old + '</div>' +
          '<span class="pm-avail ' + avail.cls + '">' + t(avail.key) + '</span>' +
          '<p class="pm-desc">' + productDesc(p) + '</p>' +
          (specs.length ? '<dl class="pm-specs">' + specs.map(function (s) {
            return '<li><dt>' + s.k + '</dt><dd>' + s.v + '</dd></li>';
          }).join('') + '</dl>' : '') +
          (p.colors && p.colors.length ? '<div class="pm-colors">' + p.colors.map(function (c) {
            return '<span class="pm-swatch" style="background:' + c + '" title="' + colorName(c) + '"></span>';
          }).join('') + '</div>' : '') +
          '<div class="pm-qty-row">' +
            '<span class="pm-qty-label">' + t('popup.quantityLabel') + '</span>' +
            '<div class="cart-stepper pm-stepper">' +
              '<button type="button" class="cs-btn" data-pm-dec aria-label="' + t('cart.decreaseQty') + '">\u2212</button>' +
              '<span class="cs-qty pm-qty" id="pmQty">1</span>' +
              '<button type="button" class="cs-btn" data-pm-inc aria-label="' + t('cart.increaseQty') + '">+</button>' +
            '</div>' +
          '</div>' +
          modalCouponHtml() +
          '<div class="pm-actions">' +
            '<button type="button" class="btn btn-cart order-btn" data-add-cart data-id="' + p.id + '" data-qty="1">' +
              CART_ICON + '<span>' + t('cart.addToCart') + '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-buy order-btn btn-shine" data-buy-now data-id="' + p.id + '" data-qty="1">' +
              BUY_ICON + '<span>' + t('cart.buyNow') + '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-wa order-btn" data-whatsapp data-name="' + name + '" data-price="' + p.price + '">' +
              WA_ICON + '<span>' + t('popup.orderNow') + '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-details order-btn" data-modal-close>' + t('popup.close') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (features.length ? '<div class="pm-section"><h3>' + t('popup.features') + '</h3><ul class="pm-features">' +
        features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>' : '') +
      relatedSection(p);
  }

  function openProductModal(id) {
    var p = findProduct(id);
    var modal = $('#productModal');
    var content = $('#productModalContent');
    if (!p || !modal || !content) return;
    modalProductId = id;
    lastFocused = document.activeElement;
    content.innerHTML = buildProductModalHtml(p);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = $('.product-modal-close', modal);
    if (closeBtn) closeBtn.focus();
    wireModal(content);
    modalOpen = true;
  }

  function closeProductModal() {
    var modal = $('#productModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalOpen = false;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function wireModal(root) {
    $$('.pm-thumb', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-pm-img'), 10);
        var img = $('#pmMainImg');
        if (!img) return;
        var thumbs = root.querySelectorAll('.pm-thumb');
        var srcs = root.querySelectorAll('.pm-thumb img');
        if (!srcs[i]) return;
        img.src = srcs[i].getAttribute('src');
        for (var t = 0; t < thumbs.length; t++) thumbs[t].classList.toggle('active', t === i);
      });
    });

    /* Quantity stepper → syncs data-qty on the Add-to-Cart / Buy-Now buttons */
    var qty = 1;
    var qtyEl = $('#pmQty', root);
    var decBtn = $('[data-pm-dec]', root);
    var incBtn = $('[data-pm-inc]', root);
    function setQty(n) {
      if (!qtyEl) return;
      qty = Math.min(99, Math.max(1, n));
      qtyEl.textContent = qty;
      $$('[data-qty]', root).forEach(function (b) { b.setAttribute('data-qty', String(qty)); });
    }
    if (decBtn) decBtn.addEventListener('click', function () { setQty(qty - 1); });
    if (incBtn) incBtn.addEventListener('click', function () { setQty(qty + 1); });
  }

  function initProductModal() {
    var modal = $('#productModal');
    if (!modal) return;

    modal.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-modal-close]')) closeProductModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeProductModal();
    });

    /* Cards + related-product buttons (event delegation, cards are re-rendered) */
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-product-id]') : null;
      if (!btn) return;
      e.preventDefault();
      openProductModal(btn.getAttribute('data-product-id'));
    });
  }

  /** Category tile image lookup. */
  function categoryImage(cat) {
    var map = {
      'Watches': 'images/products/watches-1.svg',
      'Belts': 'images/products/belts-1.svg',
      'Sunglasses': 'images/products/sunglasses-1.svg',
      'Wallets': 'images/products/wallets-1.svg',
      'Bags': 'images/products/bags-1.svg',
      'Perfumes': 'images/products/perfumes-1.svg',
      'Caps': 'images/products/caps-1.svg',
      'Gift Items': 'images/products/gifts-1.svg',
      'Accessories': 'images/products/accessories-1.svg'
    };
    return map[cat] || 'images/products/accessories-1.svg';
  }

  /** Render the category tiles on the homepage. */
  function renderCategories() {
    var grid = $('#categoriesGrid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(function (cat, i) {
      var count = PRODUCTS.filter(function (p) { return p.category === cat; }).length;
      return '' +
        '<a class="category-card reveal reveal-zoom" href="products.html?category=' + encodeURIComponent(cat) + '"' +
        ' style="transition-delay:' + (i * 0.05).toFixed(2) + 's">' +
          '<div class="category-media">' +
            '<img src="' + categoryImage(cat) + '" alt="' + categoryName(cat) + ' — ' + STORE_NAME + '" loading="lazy" decoding="async" width="640" height="480">' +
          '</div>' +
          '<div class="category-body">' +
            '<h3 class="category-name">' + categoryName(cat) + '</h3>' +
            '<p class="category-count">' + count + ' ' + t('products.count') + '</p>' +
          '</div>' +
        '</a>';
    }).join('');
    if (window.ST && typeof window.ST.refreshReveals === 'function') window.ST.refreshReveals();
  }

  /** Render Featured + New Arrival collections on the homepage. */
  function renderIndexCollections() {
    var featured = $('#featuredGrid');
    if (featured) {
      var list = PRODUCTS.filter(function (p) {
        return p.badges && p.badges.indexOf('featured') > -1;
      }).slice(0, 8);
      featured.innerHTML = list.map(productCard).join('');
    }

    var fresh = $('#newGrid');
    if (fresh) {
      var freshList = PRODUCTS.filter(function (p) {
        return p.badges && p.badges.indexOf('new') > -1;
      }).slice(0, 6);
      fresh.innerHTML = freshList.map(productCard).join('');
    }
  }

  /* ==========================================================
     05. HEADER / MOBILE MENU / SEARCH OVERLAY / BACK-TO-TOP
     ========================================================== */
  function initChrome() {
    var header = $('#header');
    var toTop = $('#toTop');

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('scrolled', y > 24);
      if (toTop) toTop.classList.toggle('show', y > 480);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ----- mobile menu ----- */
    var navToggle = $('#navToggle');
    var mobileMenu = $('#mobileMenu');
    var menuBackdrop = $('#menuBackdrop');
    var mobileClose = $('#mobileClose');
    var listEl = $('#mobileNavList');

    if (listEl) {
      var current = location.pathname.split('/').pop() || 'index.html';
      listEl.innerHTML = NAV_LINKS.map(function (link) {
        var target = (link.href.split('#')[0].split('/').pop() || 'index.html');
        var active = target === current;
        return '<li><a class="mobile-nav-link' + (active ? ' active' : '') + '" href="' + link.href + '">' + t(link.key) + '</a></li>';
      }).join('');
    }

    function openMenu() {
      if (mobileMenu) { mobileMenu.classList.add('open'); mobileMenu.setAttribute('aria-hidden', 'false'); }
      if (menuBackdrop) menuBackdrop.classList.add('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
    }
    function closeMenu() {
      if (mobileMenu) { mobileMenu.classList.remove('open'); mobileMenu.setAttribute('aria-hidden', 'true'); }
      if (menuBackdrop) menuBackdrop.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }
    if (navToggle) navToggle.addEventListener('click', openMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMenu);
    if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);

    /* ----- search overlay ----- */
    var searchToggle = $('#searchToggle');
    var searchOverlay = $('#searchOverlay');
    var searchClose = $('#searchClose');
    var searchInput = $('#searchInput');

    function openSearch() {
      if (!searchOverlay) return;
      searchOverlay.classList.add('open');
      searchOverlay.setAttribute('aria-hidden', 'false');
      setTimeout(function () { if (searchInput) searchInput.focus(); }, 150);
    }
    function closeSearch() {
      if (!searchOverlay) return;
      searchOverlay.classList.remove('open');
      searchOverlay.setAttribute('aria-hidden', 'true');
    }
    if (searchToggle) searchToggle.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);

    /* Escape closes everything */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMenu();
        closeSearch();
      }
    });
  }

  /* ==========================================================
     06. FAQ ACCORDION
     ========================================================== */
  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('active');
        items.forEach(function (other) {
          other.classList.remove('active');
          var b = other.querySelector('.faq-question');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ==========================================================
     07. WHATSAPP & MESSENGER INTEGRATION
     ========================================================== */
  function genericMessage() {
    return t('wa.generic', { store: STORE_NAME });
  }

  function initChat() {
    /* Order buttons & any element carrying data-whatsapp */
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-whatsapp], [data-whatsapp-generic]') : null;
      if (!btn) return;
      e.preventDefault();
      var msg;
      if (btn.hasAttribute('data-whatsapp-generic')) {
        msg = genericMessage();
      } else {
        var name = btn.getAttribute('data-name') || t('wa.productFallback');
        var price = btn.getAttribute('data-price') || '';
        msg = t('wa.order', { store: STORE_NAME, name: name, price: price });
      }
      window.open(waLink(msg), '_blank', 'noopener');
    });

    /* Keep every static WhatsApp link pointed at the configured number */
    $$('a[href*="wa.me"]').forEach(function (a) {
      a.href = waLink(genericMessage());
    });

    /* Point every Messenger link at the configured page */
    $$('a[data-messenger]').forEach(function (a) {
      a.href = MESSENGER_URL;
    });
  }

  /* ==========================================================
     08. PRELOADER
     ========================================================== */  function initPreloader() {
    var pre = $('#preloader');
    if (!pre) return;
    var start = Date.now();
    function hide() {
      var wait = Math.max(0, 500 - (Date.now() - start));
      setTimeout(function () {
        pre.classList.add('done');
        setTimeout(function () { if (pre.parentNode) pre.parentNode.removeChild(pre); }, 700);
      }, wait);
    }
    if (document.readyState === 'complete') { hide(); }
    else { window.addEventListener('load', hide); }
    setTimeout(hide, 3500); // safety fallback
  }

  /* ==========================================================
     09. GALLERY LIGHTBOX
     ========================================================== */
  function initLightbox() {
    var lightbox = $('#lightbox');
    var items = $$('.gallery-item img');
    if (!lightbox || !items.length) return;

    var imgEl = $('#lightboxImg');
    var capEl = $('#lightboxCaption');
    var index = 0;

    function show(i) {
      index = (i + items.length) % items.length;
      var img = items[index];
      imgEl.src = img.getAttribute('src');
      imgEl.alt = img.getAttribute('alt') || 'Gallery image';
      capEl.textContent = img.getAttribute('data-caption') || '';
    }
    function open(i) {
      show(i);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    items.forEach(function (img, i) {
      img.addEventListener('click', function () { open(i); });
    });

    var closeBtn = $('#lightboxClose');
    var prevBtn = $('#lightboxPrev');
    var nextBtn = $('#lightboxNext');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { show(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(index + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  /* ==========================================================
     10. CONTACT FORM → WhatsApp
     Composes the message and opens WhatsApp so no backend is
     required on shared hosting or GitHub Pages.
     ========================================================== */
  function initContactForm() {
    var form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('#cfName') || {}).value || '';
      var phone = ($('#cfPhone') || {}).value || '';
      var message = ($('#cfMessage') || {}).value || '';
      var msg = t('wa.contact', { store: STORE_NAME, name: name, phone: phone, message: message });
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* ==========================================================
     11. INIT
     ========================================================== */
  function init() {
    /* Expose shared API for search.js / filter.js / animation.js */
    window.ST = {
      PRODUCTS: PRODUCTS,
      CATEGORIES: CATEGORIES,
      WHATSAPP_NUMBER: WHATSAPP_NUMBER,
      MESSENGER_URL: MESSENGER_URL,
      STORE_NAME: STORE_NAME,
      state: state,
      applyFilters: applyFilters,
      renderProducts: renderProducts,
      openProductModal: openProductModal,
      closeProductModal: closeProductModal,
      findProduct: findProduct,
      productName: productName,
      refreshReveals: (window.ST && window.ST.refreshReveals) || function () {}, // replaced by animation.js
      onLangChange: function () {
        renderCategories();
        renderIndexCollections();
        if ($('#productsGrid')) applyFilters();
        if (modalOpen && modalProductId) openProductModal(modalProductId);
        if (window.STWC_I18N && typeof window.STWC_I18N.updateSwitcher === 'function') window.STWC_I18N.updateSwitcher();
      }
    };

    initChrome();
    initChat();
    initFaq();
    initPreloader();
    initLightbox();
    initContactForm();
    initProductModal();

    /* Page-level renders */
    renderCategories();
    renderIndexCollections();

    /* Products page: render the full grid immediately */
    if ($('#productsGrid')) applyFilters();

    /* Footer year */
    var year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
