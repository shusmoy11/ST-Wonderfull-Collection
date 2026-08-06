/**
 * ============================================================
 *  ST WONDERFUL COLLECTION — i18n.js
 *  Multilingual support: English (en) + Bangla (bn).
 *  ------------------------------------------------------------
 *  • Instant client-side switching (no reload, no Google Translate)
 *  • Selection persisted in localStorage ("stwc_lang")
 *  • data-i18n / data-i18n-html / data-i18n-placeholder attributes
 *    drive static text; window.STWC_I18N.t() drives JS-generated text
 *  • To add a language later: add { code, label, flag } to LANGUAGES
 *    and a new dictionary object to TRANSLATIONS, then register the
 *    language button in the switcher dropdown markup.
 *
 *  IMPORTANT: load this file BEFORE main.js.
 * ============================================================
 */
(function (window) {
  'use strict';

  var STORAGE_KEY = 'stwc_lang';

  var LANGUAGES = [
    { code: 'en', label: 'English', flag: '\uD83C\uDDFA\uD83C\uDDF8' },
    { code: 'bn', label: '\u09AC\u09BE\u0982\u09B2\u09BE', flag: '\uD83C\uDDE7\uD83C\uDDE9' }
  ];

  /* ==========================================================
     01. TRANSLATIONS
     en = base dictionary, bn = Bangla translation.
     A missing key falls back to en, then to the key itself.
     ========================================================== */
  var TRANSLATIONS = {
    en: {
      /* Navigation & common UI */
      'nav.home': 'Home',
      'nav.products': 'Products',
      'nav.categories': 'Categories',
      'nav.about': 'About',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',

      'common.all': 'All',
      'common.search': 'Search',
      'common.popular': 'Popular:',
      'common.searchPlaceholder': 'Search watches, belts, sunglasses, perfumes...',
      'common.searchAria': 'Search products',
      'common.orderNow': 'Order Now',
      'common.orderWa': 'Order on WhatsApp',
      'common.browseAll': 'Browse All Products',
      'common.backHome': 'Back to Home',
      'common.contactUs': 'Contact Us',
      'common.chatWa': 'Chat on WhatsApp',
      'common.chatMsgr': 'Chat on Messenger',
      'common.closeMenu': 'Close menu',
      'common.closeSearch': 'Close search',
      'common.openMenu': 'Open menu',
      'common.toTop': 'Back to top',
      'common.badgeNew': 'New Arrival',
      'common.badgeFeatured': 'Featured',
      'common.rated': 'Rated {rating} out of 5',
      'common.viewProduct': 'View Product',
      'common.chatNow': 'Chat Now',

      /* Hero (index) */
      'hero.eyebrow': 'Premium Fashion Accessories',
      'hero.title': 'Elevate Your Style with <span class="gradient-text">Timeless Accessories</span>',
      'hero.sub': 'Discover premium quality watches, belts, sunglasses, wallets, bags, perfumes, caps & gift items — handpicked to make every moment wonderful. Order directly on WhatsApp or Messenger.',
      'hero.explore': 'Explore Collection',
      'hero.ptQuality': 'Premium Quality',
      'hero.ptPrice': 'Affordable Price',
      'hero.ptLatest': 'Latest Collection',

      /* Categories */
      'cat.eyebrow': 'Shop by Category',
      'cat.title': 'Explore Our <span class="gradient-text">Curated Collection</span>',
      'cat.sub': 'From everyday essentials to premium gifts — find the perfect accessory for every occasion.',
      'cat.Watches': 'Watches',
      'cat.Belts': 'Belts',
      'cat.Sunglasses': 'Sunglasses',
      'cat.Wallets': 'Wallets',
      'cat.Bags': 'Bags',
      'cat.Perfumes': 'Perfumes',
      'cat.Caps': 'Caps',
      'cat.Gift Items': 'Gift Items',
      'cat.Accessories': 'Accessories',
      'category.count': '{n} Products',

      /* Featured / New arrivals */
      'feat.eyebrow': 'Featured',
      'feat.title': 'The <span class="gradient-text">Featured Collection</span>',
      'feat.sub': 'Our best-selling, most-loved pieces — chosen for exceptional quality and style.',
      'feat.viewAll': 'View All Products',
      'new.eyebrow': 'Just In',
      'new.title': 'New <span class="gradient-text">Arrivals</span>',
      'new.sub': 'Fresh styles added to the collection — be the first to wear them.',

      /* Stats */
      'stats.customers': 'Happy Customers',
      'stats.products': 'Premium Products',
      'stats.categories': 'Product Categories',
      'stats.rating': 'Customer Rating',

      /* Why choose us */
      'why.eyebrow': 'Why Choose Us',
      'why.title': 'A Shopping Experience You Can <span class="gradient-text">Trust</span>',
      'why.sub': 'Quality products, honest prices and friendly service — that\'s our promise.',
      'why.q.title': 'Premium Quality',
      'why.q.text': 'Every product is carefully selected for durability, finish and style.',
      'why.p.title': 'Affordable Price',
      'why.p.text': 'Luxury looks and honest pricing — premium accessories without the premium price tag.',
      'why.l.title': 'Latest Collection',
      'why.l.text': 'We constantly refresh our shelves with the newest trends and designs.',
      'why.t.title': 'Trusted Shop',
      'why.t.text': 'A well-known local shop at Kakoli Complex Road with a loyal customer base.',
      'why.f.title': 'Friendly Support',
      'why.f.text': 'Fast, personal assistance on WhatsApp and Messenger — we reply quickly.',

      /* Gallery */
      'gal.eyebrow': 'Gallery',
      'gal.title': 'Moments From Our <span class="gradient-text">Collection</span>',
      'gal.sub': 'A glimpse of the styles and craftsmanship you\'ll find in our shop.',
      'gal.aria': 'Open gallery',
      'gal.1': 'Timeless Luxury Watches',
      'gal.2': 'Luxury Perfumes',
      'gal.3': 'Designer Bags',
      'gal.4': 'Fine Accessories',
      'gal.5': 'Celebration Gifts',
      'gal.6': 'Classic Sunglasses',
      'gal.7': 'Classic Chronographs',
      'gal.8': 'Genuine Leather Belts',
      'gal.9': 'Trendy Sunglasses',
      'gal.10': 'Genuine Leather Wallets',
      'gal.11': 'Luxury Perfumes',
      'gal.12': 'Elegant Gift Sets',
      'gal.close': 'Close preview',
      'gal.prev': 'Previous image',
      'gal.next': 'Next image',
      'gal.dialog': 'Image preview',
      'gallery.cta.title': 'Love What You See?',
      'gallery.cta.sub': 'Order the exact style you like — simply send us a message and we\'ll take care of the rest.',
      'gallery.cta.browse': 'Browse Products',

      /* Testimonials */
      'testi.eyebrow': 'Testimonials',
      'testi.title': 'What Our <span class="gradient-text">Customers Say</span>',
      'testi.sub': 'Real feedback from happy customers across Sherpur and beyond.',
      'testi.1': '"Bought a premium watch and a belt — the quality is outstanding. Ordering on WhatsApp was so easy and delivery was quick."',
      'testi.2': '"The perfume collection is amazing. I ordered a signature scent and got so many compliments. Highly recommended shop!"',
      'testi.3': '"Bought a gift hamper for my sister\'s wedding — beautifully packed and delivered on time. Great service and friendly team."',
      'testi.4': '"The sunglasses are stylish and the quality feels premium. Prices are very reasonable. Will definitely shop again."',
      'testi.5': '"Great selection of wallets and bags. I ordered on Messenger and got a quick response with photos of more options."',
      'testi.6': '"I\'ve bought caps and accessories several times. Always genuine quality and the staff are really helpful and polite."',

      /* FAQ */
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Frequently Asked <span class="gradient-text">Questions</span>',
      'faq.sub': 'Everything you need to know about ordering from ST Wonderful Collection.',
      'faq.1.q': 'How can I place an order?',
      'faq.1.a': 'Simply tap the "Order on WhatsApp" button on any product, or chat with us on Messenger. Your pre-filled order message will open instantly — just send it and we\'ll confirm the details.',
      'faq.2.q': 'Do you deliver outside Sherpur?',
      'faq.2.a': 'Yes. We deliver across Bangladesh. Message us on WhatsApp or Messenger with your area and we\'ll let you know the delivery time and charge.',
      'faq.3.q': 'Are the products original and premium quality?',
      'faq.3.a': 'Absolutely. Every product at ST Wonderful Collection is carefully sourced and quality-checked. We focus on premium quality at affordable prices, and we stand behind what we sell.',
      'faq.4.q': 'Can I return or exchange a product?',
      'faq.4.a': 'Yes — if a product arrives damaged or not as described, contact us within 48 hours on WhatsApp or Messenger and we\'ll arrange a replacement or exchange.',
      'faq.5.q': 'What payment methods do you accept?',
      'faq.5.a': 'We accept cash on delivery, bKash and Nagad. Our team will share the payment details when confirming your order.',
      'faq.6.q': 'Do you take bulk or gift orders?',
      'faq.6.a': 'Yes! We handle bulk purchases, corporate gifts and custom gift hampers. Send us a message and we\'ll create a special package for you.',

      /* CTA */
      'cta.title': 'Ready to Elevate Your Style?',
      'cta.sub': 'Browse our collection and order your favourites in just one tap — directly on WhatsApp or Messenger.',
      'cta.explore': 'Explore Products',
      'cta.ask.title': 'Can\'t Decide? Ask Us!',
      'cta.ask.sub': 'Send us a photo of the style you love and we\'ll help you find the perfect match.',

      /* Contact (index + contact page) */
      'contact.eyebrow': 'Contact Us',
      'contact.title': 'Visit Our <span class="gradient-text">Store</span>',
      'contact.sub': 'Drop by at Kakoli Complex Road, Sherpur, or reach us anytime through WhatsApp and Messenger.',
      'contact.loc': 'Store Location',
      'contact.loc.d': 'ST Wonderful Collection,<br>Kakoli Complex Road, Sherpur, Bangladesh',
      'contact.phone': 'Phone',
      'contact.email': 'Email',
      'contact.hours': 'Business Hours',
      'contact.hours.d': 'Saturday – Thursday: 9:00 AM – 9:00 PM<br>Friday: 2:00 PM – 9:00 PM',
      'contact.chat': 'Chat With Us',
      'contact.chat.d': 'No forms needed — message us directly and we\'ll reply fast.',
      'contact.startWa': 'Start WhatsApp Chat',
      'contact.startMsgr': 'Start Messenger Chat',
      'contact.respond': 'We typically respond within a few minutes during business hours.',

      /* Footer */
      'footer.about': 'Premium quality watches, belts, sunglasses, wallets, bags, perfumes, caps and gift items — at affordable prices in the heart of Sherpur.',
      'footer.quick': 'Quick Links',
      'footer.categories': 'Categories',
      'footer.contact': 'Contact',
      'footer.address': 'Kakoli Complex Road, Sherpur, Bangladesh',
      'footer.hours': 'Sat – Thu: 9:00 AM – 9:00 PM · Fri: 2:00 PM – 9:00 PM',
      'footer.rights': '© <span id="year">{year}</span> <a href="index.html">ST Wonderful Collection</a>. All rights reserved.',
      'footer.made': 'Made with care in Sherpur, Bangladesh',

      /* Products page */
      'page.products.title': 'All <span class="gradient-text">Products</span>',
      'page.products.sub': 'Search the full collection or filter by category — then order your favourites in one tap on WhatsApp.',
      'products.searchPlaceholder': 'Search by name, category or keyword...',
      'products.filterAria': 'Filter products by category',
      'products.showing': 'Showing',
      'products.count': 'products',
      'products.empty.title': 'No products found',
      'products.empty.sub': 'Try a different search term or category.',
      'products.empty.clear': 'Clear Filters',

      /* Gallery page */
      'page.gallery.title': 'Our <span class="gradient-text">Gallery</span>',
      'page.gallery.sub': 'A visual journey through the styles, products and moments that define our store.',

      /* About page */
      'page.about.title': 'About <span class="gradient-text">Our Store</span>',
      'page.about.sub': 'Premium quality fashion accessories, honest prices and friendly service — proudly serving Sherpur since day one.',
      'about.story.eyebrow': 'Our Story',
      'about.story.title': 'Where Premium Quality Meets <span class="gradient-text">Affordable Style</span>',
      'about.story.p1': 'ST Wonderful Collection is a fashion accessories store located on Kakoli Complex Road, Sherpur, Bangladesh. We specialise in premium quality <strong>watches, belts, sunglasses, wallets, bags, perfumes, caps and gift items</strong> — carefully selected to suit every taste and budget.',
      'about.story.p2': 'Our mission is simple: to help every customer look and feel wonderful, without spending beyond their means. Every product in our collection is handpicked, quality-checked and priced honestly.',
      'about.f1': 'Premium Quality Products',
      'about.f2': 'Honest, Affordable Prices',
      'about.f3': 'Latest Trendy Collection',
      'about.f4': 'Easy WhatsApp & Messenger Orders',
      'about.values.eyebrow': 'Our Values',
      'about.values.title': 'What Drives <span class="gradient-text">Everything We Do</span>',
      'about.v1.title': 'Quality First',
      'about.v1.text': 'We never compromise on quality — every item is inspected before it reaches the shelf.',
      'about.v2.title': 'Honest Pricing',
      'about.v2.text': 'Fair prices on premium products — luxury looks without the luxury price tag.',
      'about.v3.title': 'Customer First',
      'about.v3.text': 'Your satisfaction is our priority — we go the extra mile for every single customer.',
      'about.v4.title': 'Always Fresh',
      'about.v4.text': 'We constantly update our collection with the latest styles and trends.',
      'about.why.title': 'Trusted by Customers <span class="gradient-text">Across the Region</span>',
      'about.why.1.title': 'Premium Quality',
      'about.why.1.text': 'Carefully selected, quality-checked products built to last.',
      'about.why.2.title': 'Affordable Price',
      'about.why.2.text': 'Luxury-quality accessories at prices everyone can enjoy.',
      'about.why.3.title': 'Trusted Shop',
      'about.why.3.text': 'A well-known local name at Kakoli Complex Road, Sherpur.',
      'about.why.4.title': 'Friendly Support',
      'about.why.4.text': 'Fast, personal help on WhatsApp and Messenger — every day.',
      'about.why.5.title': 'Easy Ordering',
      'about.why.5.text': 'Order in one tap on WhatsApp or Messenger — no sign-up needed.',
      'about.cta.title': 'Visit Us in Sherpur',
      'about.cta.sub': 'Come see the collection in person at Kakoli Complex Road — or order online in one tap.',
      'about.cta.directions': 'Get Directions',
      'about.story.cta': 'Explore the Collection',

      /* Contact page */
      'page.contact.title': 'Contact <span class="gradient-text">Us</span>',
      'page.contact.sub': 'Questions, orders or special requests? We\'re always happy to help — reach us any way you like.',
      'contactCard.wa.t': 'WhatsApp',
      'contactCard.wa.d': 'Fastest way to order — send us a message anytime.',
      'contactCard.msgr.t': 'Messenger',
      'contactCard.msgr.d': 'Message us on Facebook Messenger for instant support.',
      'contactCard.call.t': 'Call Us',
      'contactCard.call.d': 'Talk to us directly during store hours.',
      'contact.form.eyebrow': 'Send a Message',
      'contact.form.title': 'Order or Ask <span class="gradient-text">Anything</span>',
      'contact.form.intro': 'Fill in the form below — it opens WhatsApp with your message ready to send.',
      'contact.form.name': 'Your Name',
      'contact.form.name.ph': 'e.g. Rahim Uddin',
      'contact.form.phone': 'Phone / WhatsApp',
      'contact.form.phone.ph': 'e.g. 017XXXXXXXX',
      'contact.form.subject': 'Subject',
      'contact.form.subject.ph': 'e.g. Order a wrist watch',
      'contact.form.message': 'Message',
      'contact.form.message.ph': 'Tell us what you need — product, quantity, budget...',
      'contact.form.submit': 'Send via WhatsApp',
      'contact.form.note': 'Prefer Messenger? <a href="https://m.me/STWonderfulCollection" data-messenger target="_blank" rel="noopener">Message us there instead</a>.',
      'contact.info.visit': 'Visit the Store',
      'contact.info.address': 'Kakoli Complex Road,<br>Sherpur, Bangladesh',
      'contact.info.hours': 'Sat – Thu: 9:00 AM – 9:00 PM<br>Friday: 2:00 PM – 9:00 PM',
      'contact.info.follow': 'Follow Us',

      /* 404 page */
      'page.404.title': 'Looks like this page went <span class="gradient-text">missing</span>',
      'page.404.text': 'The page you\'re looking for doesn\'t exist or has moved. Let\'s get you back to something wonderful.',

      /* WhatsApp message templates */
      'wa.generic': 'Hello {store},\n\nI would like to know more about your premium fashion accessories. Please share more details.',
      'wa.order': 'Hello {store},\n\nI want to order this product:\n\nProduct Name: {name}\nPrice: {price}\n\nPlease provide more details.',
      'wa.contact': 'Hello {store},\n\nName: {name}\nPhone: {phone}\n\nMessage: {message}',
      'wa.productFallback': 'this product',

      /* Product names & descriptions (by product id) */
      'prod.watch-1.name': 'Royal Gold Automatic Watch',
      'prod.watch-1.desc': 'Premium automatic movement in a luxurious gold-tone case with scratch-resistant glass.',
      'prod.watch-2.name': 'Classic Silver Chronograph',
      'prod.watch-2.desc': 'Elegant silver chronograph with a sleek stainless-steel bracelet and precise quartz movement.',
      'prod.watch-3.name': 'Casual Leather Strap Watch',
      'prod.watch-3.desc': 'Minimal everyday watch with a soft genuine-leather strap and a clean dial design.',
      'prod.belt-1.name': 'Genuine Leather Belt',
      'prod.belt-1.desc': 'Hand-finished genuine leather belt with a premium automatic buckle for a sharp look.',
      'prod.belt-2.name': 'Premium Auto Buckle Belt',
      'prod.belt-2.desc': 'Durable woven leather belt with an elegant self-locking buckle that never slips.',
      'prod.belt-3.name': 'Casual Canvas Belt',
      'prod.belt-3.desc': 'Lightweight canvas belt in classic tones, perfect for everyday casual wear.',
      'prod.sunglass-1.name': 'Aviator Classic Sunglasses',
      'prod.sunglass-1.desc': 'Timeless aviator frames with UV-protected lenses and a comfortable metal fit.',
      'prod.sunglass-2.name': 'Polarized Sports Sunglasses',
      'prod.sunglass-2.desc': 'Polarized lenses that cut glare perfectly, ideal for driving and outdoor sports.',
      'prod.sunglass-3.name': 'Retro Round Sunglasses',
      'prod.sunglass-3.desc': 'Vintage round frames that add a bold, artistic touch to any outfit.',
      'prod.wallet-1.name': 'Luxury Leather Wallet',
      'prod.wallet-1.desc': 'Genuine leather wallet with 8 card slots, a cash section and premium stitching.',
      'prod.wallet-2.name': 'Compact Card Holder',
      'prod.wallet-2.desc': 'Slim card holder that slips easily into any pocket or small bag.',
      'prod.wallet-3.name': 'Premium Bifold Wallet',
      'prod.wallet-3.desc': 'Classic bifold wallet with RFID protection and a soft-touch premium finish.',
      'prod.bag-1.name': 'Premium Leather Handbag',
      'prod.bag-1.desc': 'Elegant handbag crafted from premium leather with gold-tone hardware and lining.',
      'prod.bag-2.name': 'Casual Everyday Backpack',
      'prod.bag-2.desc': 'Spacious, stylish backpack with a padded laptop compartment and sturdy zips.',
      'prod.bag-3.name': 'Travel Duffle Bag',
      'prod.bag-3.desc': 'Durable duffle bag with generous capacity for travel, gym and weekend getaways.',
      'prod.perfume-1.name': 'Signature Eau de Parfum 100ml',
      'prod.perfume-1.desc': 'A captivating long-lasting signature fragrance presented in a premium glass bottle.',
      'prod.perfume-2.name': 'Fresh Cologne 50ml',
      'prod.perfume-2.desc': 'Light, refreshing cologne that keeps you confident and fresh all day long.',
      'prod.perfume-3.name': 'Luxury Gift Perfume Set',
      'prod.perfume-3.desc': 'A curated set of premium fragrances, beautifully boxed — the perfect gift.',
      'prod.cap-1.name': 'Classic Cotton Cap',
      'prod.cap-1.desc': 'Breathable cotton cap with an adjustable strap and a comfortable premium fit.',
      'prod.cap-2.name': 'Premium Snapback Cap',
      'prod.cap-2.desc': 'Structured snapback with stylish embroidery and a durable, shape-keeping fabric.',
      'prod.cap-3.name': 'Embroidered Sports Cap',
      'prod.cap-3.desc': 'Sporty cap with breathable mesh panels and elegant embroidery details.',
      'prod.gift-1.name': 'Premium Gift Hamper',
      'prod.gift-1.desc': 'A beautiful hamper filled with premium goodies for weddings and special occasions.',
      'prod.gift-2.name': 'Elegant Gift Box Set',
      'prod.gift-2.desc': 'A perfectly wrapped gift box set for birthdays, anniversaries and celebrations.',
      'prod.gift-3.name': 'Celebration Gift Combo',
      'prod.gift-3.desc': 'A joyful combination of chocolates, flowers and stylish accessories.',
      'prod.acc-1.name': 'Stainless Steel Necklace',
      'prod.acc-1.desc': 'Anti-tarnish stainless steel necklace with a polished, premium mirror finish.',
      'prod.acc-2.name': 'Designer Bracelet Set',
      'prod.acc-2.desc': 'A trendy set of designer bracelets to complete every look, formal or casual.',
      'prod.acc-3.name': 'Trendy Sunglasses Chain',
      'prod.acc-3.desc': 'A stylish chain to keep your sunglasses secure and fashion-forward.',

      /* Product Details popup */
      'popup.details': 'Product Details',
      'popup.close': 'Close',
      'popup.orderNow': 'Order on WhatsApp',
      'popup.brand': 'Brand',
      'popup.material': 'Material',
      'popup.size': 'Size',
      'popup.colors': 'Colors',
      'popup.availability': 'Availability',
      'popup.inStock': 'In Stock',
      'popup.lowStock': 'Limited Stock',
      'popup.outStock': 'Out of Stock',
      'popup.features': 'Key Features',
      'popup.specs': 'Specifications',
      'popup.gallery': 'Gallery',
      'popup.related': 'You May Also Like',
      'popup.featureBrand': 'Premium {brand} craftsmanship',
      'popup.featureMaterial': 'High-quality {material} construction',
      'popup.featureWarranty': 'Quality-checked with warranty support',
      'popup.featureDelivery': 'Secure packaging with fast delivery',
      'popup.featureColors': 'Available in multiple colours',
      'popup.featureWhatsApp': 'Order in one tap via WhatsApp',
      'popup.quantity': 'Quantity: 1',
      'popup.quantityLabel': 'Quantity',
      'popup.rating': 'Rating',
      'popup.couponTitle': 'Available Coupon',
      'popup.couponText': 'Use code {code} at checkout to save {value}.',

      /* Shopping cart */
      'cart.title': 'Shopping Cart',
      'cart.yourCart': 'Your Cart',
      'cart.open': 'Open shopping cart',
      'cart.close': 'Close cart',
      'cart.emptyTitle': 'Your cart is empty',
      'cart.emptySub': 'Looks like you haven\'t added anything yet. Explore the collection and find something you\'ll love.',
      'cart.explore': 'Explore Products',
      'cart.addToCart': 'Add to Cart',
      'cart.buyNow': 'Buy Now',
      'cart.subtotal': 'Subtotal',
      'cart.total': 'Total',
      'cart.checkout': 'Proceed to Checkout',
      'cart.viewCart': 'View Cart',
      'cart.clear': 'Clear Cart',
      'cart.remove': 'Remove',
      'cart.decreaseQty': 'Decrease quantity',
      'cart.increaseQty': 'Increase quantity',
      'cart.added': 'Added to cart',
      'cart.cleared': 'Cart cleared',
      'cart.continueShopping': 'Continue Shopping',
      'cart.pageSub': 'Review your selections, adjust quantities and check out in a few taps.',

      /* Checkout */
      'checkout.info': 'Customer Information',
      'checkout.fullName': 'Full Name',
      'checkout.fullNamePh': 'e.g. Md. Rakib Hasan',
      'checkout.mobile': 'Mobile Number',
      'checkout.mobilePh': 'e.g. 01712345678',
      'checkout.email': 'Email Address (optional)',
      'checkout.emailPh': 'you@example.com',
      'checkout.address': 'Complete Address',
      'checkout.addressPh': 'House, Road, Area, City',
      'checkout.district': 'District',
      'checkout.districtPh': 'e.g. Sherpur',
      'checkout.postal': 'Postal Code',
      'checkout.postalPh': 'e.g. 2100',
      'checkout.notes': 'Order Notes (optional)',
      'checkout.notesPh': 'Anything you want to tell us about this order...',
      'checkout.summary': 'Order Summary',
      'checkout.delivery': 'Delivery Charge',
      'checkout.deliveryInside': 'Inside Dhaka',
      'checkout.deliveryOutside': 'Outside Dhaka',
      'checkout.discount': 'Discount',
      'checkout.promo': 'Promo Code',
      'checkout.promoPh': 'Enter promo code',
      'checkout.apply': 'Apply',
      'checkout.promoApplied': 'Promo "{code}" applied',
      'checkout.promoInvalid': 'Invalid promo code',
      'checkout.payment': 'Payment Method',
      'checkout.paymentSub': 'Select how you would like to pay',
      'checkout.placeOrder': 'Place Order',
      'checkout.secure': 'Secure & trusted checkout',
      'checkout.demo': 'Demo checkout — no real payment is processed.',
      'checkout.pageTitle': 'Secure Checkout',
      'checkout.pageSub': 'Almost done! Enter your delivery details and choose a payment method.',

      /* Checkout errors */
      'err.name': 'Please enter your full name',
      'err.phone': 'Enter a valid mobile number (e.g. 01712345678)',
      'err.email': 'Enter a valid email address',
      'err.address': 'Please enter your complete address',
      'err.district': 'Please enter your district',
      'err.postal': 'Enter a valid 4-digit postal code',
      'err.payment': 'Please select a payment method',
      'err.emptyCart': 'Your cart is empty. Add some products first.',

      /* Order success */
      'order.successTitle': 'Order Placed Successfully!',
      'order.successSub': 'Thank you for shopping with ST Wonderful Collection. Your order has been received and is being prepared.',
      'order.paidDemo': 'Demo Payment Confirmed',
      'order.id': 'Order ID',
      'order.customer': 'Customer Name',
      'order.payment': 'Payment Method',
      'order.total': 'Total Amount',
      'order.estDelivery': 'Estimated Delivery',
      'order.pending': 'Our team will contact you shortly to confirm your order details.',
      'order.continue': 'Continue Shopping',
      'order.noOrder': 'No recent order found.',
      'order.backHome': 'Back to Home',
      'order.pageTitle': 'Order Confirmed',
      'order.pageSub': 'Your order has been placed successfully — a confirmation is on its way.'
    },

    bn: {
      'nav.home': '\u09B9\u09CB\u09AE',
      'nav.products': '\u09AA\u09A3\u09CD\u09AF\u09B8\u09AE\u09C2\u09B9',
      'nav.categories': '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF',
      'nav.about': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
      'nav.gallery': '\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF',
      'nav.contact': '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997',

      'common.all': '\u09B8\u09AC',
      'common.search': '\u0985\u09A8\u09C1\u09B8\u09A8\u09CD\u09A7\u09BE\u09A8',
      'common.popular': '\u099C\u09A8\u09AA\u09CD\u09B0\u09BF\u09AF\u09BC:',
      'common.searchPlaceholder': '\u0998\u09A1\u09BC\u09BF, \u09AC\u09C7\u09B2\u09CD\u099F, \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8, \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE \u0996\u09C1\u0981\u099C\u09C1\u09A8...',
      'common.searchAria': '\u09AA\u09A3\u09CD\u09AF \u0985\u09A8\u09C1\u09B8\u09A8\u09CD\u09A7\u09BE\u09A8',
      'common.orderNow': '\u098F\u0996\u09A8\u0987 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8',
      'common.orderWa': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8',
      'common.browseAll': '\u09B8\u09AC \u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',
      'common.backHome': '\u09B9\u09CB\u09AE\u09C7 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
      'common.contactUs': '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8',
      'common.chatWa': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u099A\u09CD\u09AF\u09BE\u099F \u0995\u09B0\u09C1\u09A8',
      'common.chatMsgr': '\u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u099A\u09CD\u09AF\u09BE\u099F \u0995\u09B0\u09C1\u09A8',
      'common.closeMenu': '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
      'common.closeSearch': '\u0985\u09A8\u09C1\u09B8\u09A8\u09CD\u09A7\u09BE\u09A8 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
      'common.openMenu': '\u09AE\u09C7\u09A8\u09C1 \u0996\u09C1\u09B2\u09C1\u09A8',
      'common.toTop': '\u0989\u09AA\u09B0\u09C7 \u09AF\u09BE\u09A8',
      'common.badgeNew': '\u09A8\u09A4\u09C1\u09A8 \u098F\u09B8\u09C7\u099B\u09C7',
      'common.badgeFeatured': '\u09AB\u09BF\u099A\u09BE\u09B0\u09CD\u09A1',
      'common.rated': '{rating} \u09B0\u09C7\u099F\u09BF\u0982 (\u09EB-\u098F\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7)',
      'common.viewProduct': '\u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',
      'common.chatNow': '\u098F\u0996\u09A8\u0987 \u099A\u09CD\u09AF\u09BE\u099F \u0995\u09B0\u09C1\u09A8',

      'hero.eyebrow': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C',
      'hero.title': '\u0995\u09BE\u09B2\u099C\u09AF\u09BC\u09C0 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C\u09C7 <span class="gradient-text">\u0989\u09A8\u09CD\u09A8\u09A4 \u0995\u09B0\u09C1\u09A8 \u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2</span>',
      'hero.sub': '\u0986\u09AC\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 \u0998\u09A1\u09BC\u09BF, \u09AC\u09C7\u09B2\u09CD\u099F, \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8, \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F, \u09AC\u09CD\u09AF\u09BE\u0997, \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE, \u0995\u09CD\u09AF\u09BE\u09AA \u0993 \u0989\u09AA\u09B9\u09BE\u09B0 \u09B8\u09BE\u09AE\u0997\u09CD\u09B0\u09C0 — \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AE\u09C1\u09B9\u09C2\u09B0\u09CD\u09A4\u0995\u09C7 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u0995\u09B0\u09A4\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4\u0964 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8\u0964',
      'hero.explore': '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u09B2\u0997 \u09A6\u09C7\u0996\u09C1\u09A8',
      'hero.ptQuality': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8',
      'hero.ptPrice': '\u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF',
      'hero.ptLatest': '\u09A8\u09A4\u09C1\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8',

      'cat.eyebrow': '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u0985\u09A8\u09C1\u09AF\u09BC\u09BE\u09AF\u09BC\u09BF \u0995\u09BF\u09A8\u09C1\u09A8',
      'cat.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u0995\u09BF\u0989\u09B0\u09C7\u099F\u09C7\u09A1 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8</span> \u09A6\u09C7\u0996\u09C1\u09A8',
      'cat.sub': '\u09A6\u09C8\u09A8\u09A8\u09CD\u09A6\u09BF\u09A8 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0989\u09AA\u09B9\u09BE\u09B0 — \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C\u0964',
      'cat.Watches': '\u0998\u09A1\u09BC\u09BF',
      'cat.Belts': '\u09AC\u09C7\u09B2\u09CD\u099F',
      'cat.Sunglasses': '\u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'cat.Wallets': '\u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F',
      'cat.Bags': '\u09AC\u09CD\u09AF\u09BE\u0997',
      'cat.Perfumes': '\u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE',
      'cat.Caps': '\u0995\u09CD\u09AF\u09BE\u09AA',
      'cat.Gift Items': '\u0989\u09AA\u09B9\u09BE\u09B0 \u09B8\u09BE\u09AE\u0997\u09CD\u09B0\u09C0',
      'cat.Accessories': '\u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C',
      'category.count': '{n}\u099F\u09BF \u09AA\u09A3\u09CD\u09AF',

      'feat.eyebrow': '\u09AB\u09BF\u099A\u09BE\u09B0\u09CD\u09A1',
      'feat.title': '<span class="gradient-text">\u09AB\u09BF\u099A\u09BE\u09B0\u09CD\u09A1 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8</span>',
      'feat.sub': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09B0\u09CD\u09AC\u09BE\u09A7\u09BF\u0995 \u09AC\u09BF\u0995\u09CD\u09B0\u09BF\u09A4 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AF\u09BC \u09AA\u09A3\u09CD\u09AF — \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AE\u09BE\u09A8 \u0993 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4\u0964',
      'feat.viewAll': '\u09B8\u09AC \u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',
      'new.eyebrow': '\u09A8\u09A4\u09C1\u09A8 \u098F\u09B8\u09C7\u099B\u09C7',
      'new.title': '\u09A8\u09A4\u09C1\u09A8 <span class="gradient-text">\u0986\u0997\u09AE\u09A8</span>',
      'new.sub': '\u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u09C7 \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09B8\u09CD\u099F\u09BE\u0987\u09B2 — \u09B8\u09AC\u09BE\u09B0 \u0986\u0997\u09C7 \u09AA\u09B0\u09C1\u09A8\u0964',

      'stats.customers': '\u09B8\u09A8\u09CD\u09A4\u09C1\u09B7\u09CD\u099F \u0997\u09CD\u09B0\u09BE\u09B9\u0995',
      'stats.products': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AA\u09A3\u09CD\u09AF',
      'stats.categories': '\u09AA\u09A3\u09CD\u09AF \u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF',
      'stats.rating': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995 \u09B0\u09C7\u099F\u09BF\u0982',

      'why.eyebrow': '\u0995\u09C7\u09A8 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09AC\u09C7\u099B\u09C7 \u09A8\u09C7\u09AC\u09C7\u09A8',
      'why.title': '\u09AC\u09BF\u09B6\u09CD\u09AC\u09BE\u09B8\u09AF\u09CB\u0997\u09CD\u09AF <span class="gradient-text">\u09B6\u09AA\u09BF\u0982 \u0985\u09AD\u09BF\u099C\u09CD\u099E\u09A4\u09BE</span>',
      'why.sub': '\u09AE\u09BE\u09A8\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09AA\u09A3\u09CD\u09AF, \u09B8\u09A4\u09CD \u09AE\u09C2\u09B2\u09CD\u09AF \u0993 \u09AC\u09A8\u09CD\u09A7\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09C7\u09AC\u09BE — \u098F\u099F\u09BF\u0987 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B6\u09CD\u09B0\u09C1\u09A4\u09BF\u0964',
      'why.q.title': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8',
      'why.q.text': '\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AA\u09A3\u09CD\u09AF \u099F\u09C7\u0995\u09B8\u0987 \u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09BF\u09A4\u09BE, \u09AB\u09BF\u09A8\u09BF\u09B6 \u0993 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09A4\u09B0\u09CD\u0995\u09A4\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4\u0964',
      'why.p.title': '\u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF',
      'why.p.text': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09B2\u09C1\u0995 \u0993 \u09B8\u09A4\u09CD \u09AE\u09C2\u09B2\u09CD\u09AF — \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09C2\u09B2\u09CD\u09AF\u09C7\u09B0 \u09AC\u09CB\u099D\u09BE \u099B\u09BE\u09A1\u09BC\u09BE\u0987 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C\u0964',
      'why.l.title': '\u09A8\u09A4\u09C1\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8',
      'why.l.text': '\u0986\u09AE\u09B0\u09BE \u09A8\u09BF\u09AF\u09BC\u09AE\u09BF\u09A4 \u09B8\u09B0\u09CD\u09AC\u09B6\u09C7\u09B7 \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1 \u0993 \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09C7 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B6\u09C7\u09B2\u09AB \u09B8\u09BE\u099C\u09BF\u0964',
      'why.t.title': '\u09AC\u09BF\u09B6\u09CD\u09AC\u09B8\u09CD\u09A4 \u09A6\u09CB\u0995\u09BE\u09A8',
      'why.t.text': '\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1\u09C7 \u09B8\u09C1\u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09B8\u09CD\u09A5\u09BE\u09A8\u09C0\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8 — \u0986\u09A8\u09C1\u0997\u09A4\u09CD\u09AF\u0995\u09BE\u09B0\u09C0 \u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09A6\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7\u0964',
      'why.f.title': '\u09AC\u09A8\u09CD\u09A7\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F',
      'why.f.text': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AC\u09CD\u09AF\u0995\u09CD\u09A4\u09BF\u0997\u09A4 \u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE — \u0986\u09AE\u09B0\u09BE \u09A6\u09CD\u09B0\u09C1\u09A4 \u0989\u09A4\u09CD\u09A4\u09B0 \u09A6\u09BF\u0987\u0964',

      'gal.eyebrow': '\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF',
      'gal.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u09C7\u09B0</span> \u09AE\u09C1\u09B9\u09C2\u09B0\u09CD\u09A4',
      'gal.sub': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u09AA\u09BE\u09AC\u09C7\u09A8 \u09AF\u09C7\u09B8\u09AC \u09B8\u09CD\u099F\u09BE\u0987\u09B2 \u0993 \u0995\u09BE\u09B0\u09C1\u09B6\u09BF\u09B2\u09CD\u09AA, \u09A4\u09BE\u09B0 \u098F\u0995 \u099D\u09B2\u0995\u0964',
      'gal.aria': '\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF \u0996\u09C1\u09B2\u09C1\u09A8',
      'gal.1': '\u0995\u09BE\u09B2\u099C\u09AF\u09BC\u09C0 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0998\u09A1\u09BC\u09BF',
      'gal.2': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE',
      'gal.3': '\u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0997',
      'gal.4': '\u09AB\u09BE\u0987\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C',
      'gal.5': '\u0989\u09A6\u09AF\u09BC\u09BE\u09AA\u09A8\u09C7\u09B0 \u0989\u09AA\u09B9\u09BE\u09B0',
      'gal.6': '\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'gal.7': '\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB',
      'gal.8': '\u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AC\u09C7\u09B2\u09CD\u099F',
      'gal.9': '\u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'gal.10': '\u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F',
      'gal.11': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE',
      'gal.12': '\u098F\u09B2\u09BF\u0997\u09C7\u09A8\u09CD\u099F \u0997\u09BF\u09AB\u099F \u09B8\u09C7\u099F',
      'gal.close': '\u09AA\u09CD\u09B0\u09BF\u09AD\u09BF\u0989 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
      'gal.prev': '\u0986\u0997\u09C7\u09B0 \u099B\u09AC\u09BF',
      'gal.next': '\u09AA\u09B0\u09C7\u09B0 \u099B\u09AC\u09BF',
      'gal.dialog': '\u099B\u09AC\u09BF\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AD\u09BF\u0989',
      'gallery.cta.title': '\u09AF\u09BE \u09A6\u09C7\u0996\u099B\u09C7\u09A8 \u09AA\u099B\u09A8\u09CD\u09A6 \u09B9\u09DF\u09C7\u099B\u09C7?',
      'gallery.cta.sub': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u099F\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8 \u2014 \u09B6\u09C1\u09A7\u09C1 \u098F\u0995\u099F\u09BF \u09AE\u09C7\u09B8\u09C7\u099C \u09AA\u09BE\u09A0\u09BE\u09A8, \u09AC\u09BE\u0995\u09BF\u099F\u09BE \u0986\u09AE\u09B0\u09BE \u09A6\u09C7\u0996\u09AC\u0964',
      'gallery.cta.browse': '\u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',

      'testi.eyebrow': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995 \u09B0\u09BF\u09AD\u09BF\u0989',
      'testi.title': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09B0\u09BE \u09AF\u09BE <span class="gradient-text">\u09AC\u09B2\u099B\u09C7\u09A8</span>',
      'testi.sub': '\u09B6\u09C7\u09B0\u09AA\u09C1\u09B0 \u0993 \u0986\u09B6\u09AA\u09BE\u09B6\u09C7\u09B0 \u09B8\u09A8\u09CD\u09A4\u09C1\u09B7\u09CD\u099F \u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09A6\u09C7\u09B0 \u09AC\u09BE\u09B8\u09CD\u09A4\u09AC \u0985\u09AD\u09BF\u099C\u09CD\u099E\u09A4\u09BE\u0964',
      'testi.1': '"\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0998\u09A1\u09BC\u09BF \u0993 \u09AC\u09C7\u09B2\u09CD\u099F \u0995\u09BF\u09A8\u09C7\u099B\u09BF — \u09AE\u09BE\u09A8 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u0964 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09BE \u0996\u09C1\u09AC \u09B8\u09B9\u099C \u099B\u09BF\u09B2 \u098F\u09AC\u0982 \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF\u0993 \u09A6\u09CD\u09B0\u09C1\u09A4\u0964"',
      'testi.2': '"\u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u09A6\u09BE\u09B0\u09C1\u09A3\u0964 \u09B8\u09BF\u0997\u09A8\u09C7\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u0985\u09A8\u09C7\u0995 \u09AA\u09CD\u09B0\u09B6\u0982\u09B8\u09BE \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF\u0964 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B8\u09C1\u09AA\u09BE\u09B0\u09BF\u09B6 \u0995\u09B0\u099B\u09BF!"',
      'testi.3': '"\u0986\u09AE\u09BE\u09B0 \u09AC\u09CB\u09A8\u09C7\u09B0 \u09AC\u09BF\u09AF\u09BC\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0997\u09BF\u09AB\u099F \u09B9\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09BE\u09B0 \u0995\u09BF\u09A8\u09C7\u099B\u09BF\u09B2\u09BE\u09AE — \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u09AA\u09CD\u09AF\u09BE\u0995\u09BF\u0982 \u0993 \u09B8\u09AE\u09AF\u09BC\u09AE\u09A4\u09CB \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF\u0964 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u09C7\u09AC\u09BE \u0993 \u09AC\u09A8\u09CD\u09A7\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u099F\u09BF\u09AE\u0964"',
      'testi.4': '"\u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8\u0997\u09C1\u09B2\u09CB \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u098F\u09AC\u0982 \u09AE\u09BE\u09A8 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09A8\u09C7 \u09B9\u09DF\u0964 \u09A6\u09BE\u09AE \u0996\u09C1\u09AC\u0987 \u09AF\u09C1\u0995\u09CD\u09A4\u09BF\u09B8\u0982\u0997\u09A4\u0964 \u0986\u09AC\u09BE\u09B0\u0993 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE \u0995\u09B0\u09AC\u09CB\u0964"',
      'testi.5': '"\u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F \u0993 \u09AC\u09CD\u09AF\u09BE\u0997\u09C7\u09B0 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u0964 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09A6\u09CD\u09B0\u09C1\u09A4 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF \u098F\u09AC\u0982 \u0986\u09B0\u0993 \u0985\u09AA\u09B6\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09A6\u09C7\u0996\u09BF\u09AF\u09BC\u09C7\u099B\u09C7\u09A8\u0964"',
      'testi.6': '"\u09AC\u09C7\u09B6 \u0995\u09AF\u09BC\u09C7\u0995\u09AC\u09BE\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0993 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C \u0995\u09BF\u09A8\u09C7\u099B\u09BF\u0964 \u09B8\u09B0\u09CD\u09AC\u09A6\u09BE \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09AE\u09BE\u09A8 \u098F\u09AC\u0982 \u09B8\u09CD\u099F\u09BE\u09AB\u09B0\u09BE \u09B8\u09A4\u09CD\u09AF\u09BF\u0987 \u09B8\u09B9\u09BE\u09AF\u09BC\u0995 \u0993 \u09AD\u09A6\u09CD\u09B0\u0964"',

      'faq.eyebrow': '\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09CB\u09A4\u09CD\u09A4\u09B0',
      'faq.title': '\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 <span class="gradient-text">\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09BE\u09AC\u09B2\u09C0</span>',
      'faq.sub': '\u098F\u09B8\u099F\u09BF \u0993\u09AF\u09BC\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09AB\u09C1\u09B2 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u09A5\u09C7\u0995\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7 \u099C\u09BE\u09A8\u09BE\u09B0 \u09B8\u09AC\u0995\u09BF\u099B\u09C1\u0964',
      'faq.1.q': '\u0995\u09BF\u09AD\u09BE\u09AC\u09C7 \u0986\u09AE\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09BF?',
      'faq.1.a': '\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AA\u09A3\u09CD\u09AF\u09C7 "\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8" \u09AC\u09CB\u09A4\u09BE\u09AE\u09C7 \u099F\u09CD\u09AF\u09BE\u09AA \u0995\u09B0\u09C1\u09A8, \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u099A\u09CD\u09AF\u09BE\u099F \u0995\u09B0\u09C1\u09A8\u0964 \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF-\u09AB\u09BF\u09B2\u09CD\u09A1 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09AE\u09C7\u09B8\u09C7\u099C \u09A4\u09BE\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09B8\u09AE\u09AF\u09BC\u09C7 \u0996\u09C1\u09B2\u09AC\u09C7 — \u09B6\u09C1\u09A7\u09C1 \u09AA\u09BE\u09A0\u09BE\u09A8 \u09A6\u09BF\u09A8, \u0986\u09AE\u09B0\u09BE \u09AC\u09BF\u09B8\u09CD\u09A4\u09BE\u09B0\u09BF\u09A4 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09AC\u09CB\u0964',
      'faq.2.q': '\u0986\u09AA\u09A8\u09BE\u09B0\u09BE \u0995\u09BF \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF \u09A6\u09C7\u09A8?',
      'faq.2.a': '\u09B9\u09CD\u09AF\u09BE\u0981\u0964 \u0986\u09AE\u09B0\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF \u09A6\u09BF\u0987\u0964 \u0986\u09AA\u09A8\u09BE\u09B0 \u098F\u09B2\u09BE\u0995\u09BE \u099C\u09BE\u09A8\u09BF\u09AF\u09BC\u09C7 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09AE\u09C7\u09B8\u09C7\u099C \u09A6\u09BF\u09A8 — \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF \u09B8\u09AE\u09AF\u09BC \u0993 \u099A\u09BE\u09B0\u09CD\u099C \u099C\u09BE\u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09CB\u0964',
      'faq.3.q': '\u09AA\u09A3\u09CD\u09AF\u0997\u09C1\u09B2\u09CB \u0995\u09BF \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0?',
      'faq.3.a': '\u0985\u09AC\u09B6\u09CD\u09AF\u0987\u0964 \u098F\u09B8\u099F\u09BF \u0993\u09AF\u09BC\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09AB\u09C1\u09B2 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AA\u09A3\u09CD\u09AF \u09B8\u09A4\u09B0\u09CD\u0995\u09A4\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9 \u0993 \u09AE\u09BE\u09A8-\u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09BE \u09B9\u09DF\u0964 \u0986\u09AE\u09B0\u09BE \u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7 \u09AC\u09BF\u09B6\u09CD\u09AC\u09BE\u09B8 \u0995\u09B0\u09BF \u098F\u09AC\u0982 \u09AF\u09BE \u09AC\u09BF\u0995\u09CD\u09B0\u09BF \u0995\u09B0\u09BF \u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09A5\u09BE\u0995\u09BF\u0964',
      'faq.4.q': '\u09AA\u09A3\u09CD\u09AF \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09AC\u09BE \u098F\u0995\u09CD\u09B8\u099A\u09C7\u0982\u099C \u0995\u09B0\u09BE \u09AF\u09BE\u09AC\u09C7?',
      'faq.4.a': '\u09B9\u09CD\u09AF\u09BE\u0981 — \u09AA\u09A3\u09CD\u09AF \u0995\u09CD\u09B7\u09A4\u09BF\u0997\u09CD\u09B0\u09B8\u09CD\u09A4 \u09AC\u09BE \u09AC\u09B0\u09CD\u09A3\u09A8\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AE\u09BF\u09B2 \u09A8\u09BE \u09B9\u09B2\u09C7 ৪\u09B8\u09BE\u09A6\u09CD\u09A7\u09BF\u0982 \u098F\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8; \u0986\u09AE\u09B0\u09BE \u09B0\u09BF\u09AA\u09CD\u09B2\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F \u09AC\u09BE \u098F\u0995\u09CD\u09B8\u099A\u09C7\u0982\u099C\u09C7\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0995\u09B0\u09AC\u09CB\u0964',
      'faq.5.q': '\u0986\u09AA\u09A8\u09BE\u09B0\u09BE \u0995\u09CB\u09A8 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF \u0997\u09CD\u09B0\u09B9\u09A3 \u0995\u09B0\u09C7\u09A8?',
      'faq.5.a': '\u0986\u09AE\u09B0\u09BE \u0995\u09CD\u09AF\u09BE\u09B6 \u0985\u09A8 \u09A1\u09C7\u09B2\u09BF\u09AD\u09B0\u09BF, \u09AC\u09BF\u0995\u09BE\u09B6 \u0993 \u09A8\u0997\u09A6 \u0997\u09CD\u09B0\u09B9\u09A3 \u0995\u09B0\u09BF\u0964 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u099F\u09BF\u09AE \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F\u09C7\u09B0 \u09AC\u09BF\u09B8\u09CD\u09A4\u09BE\u09B0\u09BF\u09A4 \u099C\u09BE\u09A8\u09BE\u09AC\u09C7\u0964',
      'faq.6.q': '\u0986\u09AA\u09A8\u09BE\u09B0\u09BE \u0995\u09BF \u09AC\u09BE\u09B2\u09CD\u0995 \u09AC\u09BE \u0989\u09AA\u09B9\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09A8\u09C7\u09A8?',
      'faq.6.a': '\u09B9\u09CD\u09AF\u09BE\u0981! \u0986\u09AE\u09B0\u09BE \u09AC\u09BE\u09B2\u09CD\u0995 \u0995\u09CD\u09B0\u09AF\u09BC, \u0995\u09B0\u09CD\u09AA\u09CB\u09B0\u09C7\u099F \u0997\u09BF\u09AB\u099F \u0993 \u0995\u09BE\u09B8\u09CD\u099F\u09AE \u0997\u09BF\u09AB\u099F \u09B9\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BF\u0964 \u09AE\u09C7\u09B8\u09C7\u099C \u09AA\u09BE\u09A0\u09BE\u09A8 — \u0986\u09AE\u09B0\u09BE \u0986\u09AA\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BF \u09AC\u09BF\u09B6\u09C7\u09B7 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C7 \u09A6\u09C7\u09AC\u09CB\u0964',

      'cta.title': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2 \u0989\u09A8\u09CD\u09A8\u09A4 \u0995\u09B0\u09A4\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4?',
      'cta.sub': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u09A6\u09C7\u0996\u09C1\u09A8 \u098F\u09AC\u0982 \u09B6\u09C1\u09A7\u09C1 \u098F\u0995\u099F\u09BF \u099F\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AA\u09CD\u09B0\u09BF\u09AF\u09BC \u09AA\u09A3\u09CD\u09AF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8 — \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7\u0964',
      'cta.explore': '\u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',
      'cta.ask.title': '\u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u099B\u09C7\u09A8 \u09A8\u09BE? \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u099C\u09BF\u099C\u09CD\u099E\u09BE\u09B8\u09BE \u0995\u09B0\u09C1\u09A8!',
      'cta.ask.sub': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09C7\u09B0 \u099B\u09AC\u09BF \u09AA\u09BE\u09A0\u09BE\u09A8, \u0986\u09AE\u09B0\u09BE \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09AE\u09CD\u09AF\u09BE\u099A \u0996\u09C1\u0981\u099C\u09C7 \u09A6\u09BF\u09A4\u09C7 \u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE \u0995\u09B0\u09AC\u09CB\u0964',

      'contact.eyebrow': '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8',
      'contact.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u09A6\u09CB\u0995\u09BE\u09A8</span> \u09A6\u09C7\u0996\u09C1\u09A8',
      'contact.sub': '\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1, \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7 \u099A\u09B2\u09C7 \u0986\u09B8\u09C1\u09A8, \u0985\u09A5\u09AC\u09BE \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09B8\u09AE\u09AF\u09BC \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964',
      'contact.loc': '\u09A6\u09CB\u0995\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
      'contact.loc.d': '\u098F\u09B8\u099F\u09BF \u0993\u09AF\u09BC\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09AB\u09C1\u09B2 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8,<br>\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1, \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0, \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6',
      'contact.phone': '\u09AB\u09CB\u09A8',
      'contact.email': '\u0987\u09AE\u09C7\u0987\u09B2',
      'contact.hours': '\u0996\u09CB\u09B2\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC',
      'contact.hours.d': '\u09B6\u09A8\u09BF\u09AC\u09BE\u09B0 \u2013 \u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF\u09AC\u09BE\u09B0: \u09B8\u0995\u09BE\u09B2 ৯\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE<br>\u09B6\u09C1\u0995\u09CD\u09B0\u09AC\u09BE\u09B0: \u09AC\u09BF\u0995\u09BE\u09B2 ২\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE',
      'contact.chat': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u099A\u09CD\u09AF\u09BE\u099F \u0995\u09B0\u09C1\u09A8',
      'contact.chat.d': '\u0995\u09CB\u09A8\u09CB \u09AB\u09B0\u09CD\u09AE\u09C7\u09B0 \u09A6\u09B0\u0995\u09BE\u09B0 \u09A8\u09C7\u0987 — \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09AE\u09C7\u09B8\u09C7\u099C \u0995\u09B0\u09C1\u09A8, \u0986\u09AE\u09B0\u09BE \u09A6\u09CD\u09B0\u09C1\u09A4 \u0989\u09A4\u09CD\u09A4\u09B0 \u09A6\u09C7\u09AC\u09CB\u0964',
      'contact.startWa': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u099A\u09CD\u09AF\u09BE\u099F \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09C1\u09A8',
      'contact.startMsgr': '\u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0 \u099A\u09CD\u09AF\u09BE\u099F \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09C1\u09A8',
      'contact.respond': '\u0996\u09CB\u09B2\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u0986\u09AE\u09B0\u09BE \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u0995\u09AF\u09BC\u09C7\u0995 \u09AE\u09BF\u09A8\u09BF\u099F\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0989\u09A4\u09CD\u09A4\u09B0 \u09A6\u09BF\u0987\u0964',

      'footer.about': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 \u0998\u09A1\u09BC\u09BF, \u09AC\u09C7\u09B2\u09CD\u099F, \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8, \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F, \u09AC\u09CD\u09AF\u09BE\u0997, \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE, \u0995\u09CD\u09AF\u09BE\u09AA \u0993 \u0989\u09AA\u09B9\u09BE\u09B0 \u09B8\u09BE\u09AE\u0997\u09CD\u09B0\u09C0 — \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7\u09B0 \u09B9\u09C3\u09A6\u09DF\u09C7 \u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF\u09C7\u0964',
      'footer.quick': '\u0995\u09C1\u0987\u0995 \u09B2\u09BF\u0982\u0995',
      'footer.categories': '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF',
      'footer.contact': '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997',
      'footer.address': '\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1, \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0, \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6',
      'footer.hours': '\u09B6\u09A8\u09BF\u2013\u09AC\u09C3\u09B9\u0983: \u09B8\u0995\u09BE\u09B2 ৯\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE \u00B7 \u09B6\u09C1\u0995\u09CD\u09B0: \u09AC\u09BF\u0995\u09BE\u09B2 ২\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE',
      'footer.rights': '\u00A9 <span id="year">{year}</span> <a href="index.html">ST Wonderful Collection</a>\u0964 \u09B8\u09B0\u09CD\u09AC\u09B8\u09CD\u09AC\u09A4\u09CD\u09AC \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4\u0964',
      'footer.made': '\u09B6\u09C7\u09B0\u09AA\u09C1\u09B0, \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6\u09C7 \u09AD\u09BE\u09B2\u09CB\u09AC\u09BE\u09B8\u09BE \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A4\u09C8\u09B0\u09BF',

      'page.products.title': '\u09B8\u0995\u09B2 <span class="gradient-text">\u09AA\u09A3\u09CD\u09AF</span>',
      'page.products.sub': '\u09AA\u09C1\u09B0\u09CB \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u0996\u09C1\u0981\u099C\u09C1\u09A8 \u09AC\u09BE \u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u0985\u09A8\u09C1\u09AF\u09BC\u09BE\u09AF\u09BC\u09BF \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8 — \u09A4\u09BE\u09B0\u09AA\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AF\u09BC \u09AA\u09A3\u09CD\u09AF \u098F\u0995 \u099F\u09CD\u09AF\u09BE\u09AA\u09C7 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8\u0964',
      'products.searchPlaceholder': '\u09A8\u09BE\u09AE, \u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u09AC\u09BE \u0995\u09C0\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0996\u09C1\u0981\u099C\u09C1\u09A8...',
      'products.filterAria': '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u0985\u09A8\u09C1\u09AF\u09BC\u09BE\u09AF\u09BC\u09BF \u09AA\u09A3\u09CD\u09AF \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8',
      'products.showing': '\u09A6\u09C7\u0996\u09BE\u09A8\u09CB \u09B9\u099A\u09CD\u099B\u09C7',
      'products.count': '\u099F\u09BF \u09AA\u09A3\u09CD\u09AF',
      'products.empty.title': '\u0995\u09CB\u09A8\u09CB \u09AA\u09A3\u09CD\u09AF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF',
      'products.empty.sub': '\u0985\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BF \u09B8\u09BE\u09B0\u09CD\u099A \u099F\u09BE\u09B0\u09CD\u09AE \u09AC\u09BE \u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8\u0964',
      'products.empty.clear': '\u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0 \u09AE\u09C1\u099B\u09C1\u09A8',

      'page.gallery.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF</span>',
      'page.gallery.sub': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8\u09C7\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2, \u09AA\u09A3\u09CD\u09AF \u0993 \u09AE\u09C1\u09B9\u09C2\u09B0\u09CD\u09A4\u09C7\u09B0 \u09AD\u09BF\u099C\u09CD\u09AF\u09C1\u09DF\u09BE\u09B2 \u09AF\u09BE\u09A4\u09CD\u09B0\u09BE\u0964',

      'page.about.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u09A6\u09CB\u0995\u09BE\u09A8</span> \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
      'page.about.sub': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C, \u09B8\u09A4\u09CD \u09AE\u09C2\u09B2\u09CD\u09AF \u0993 \u09AC\u09A8\u09CD\u09A7\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09C7\u09AC\u09BE — \u09AA\u09CD\u09B0\u09A5\u09AE \u09A6\u09BF\u09A8 \u09A5\u09C7\u0995\u09C7\u0987 \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7 \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u0964',
      'about.story.eyebrow': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0997\u09B2\u09CD\u09AA',
      'about.story.title': '\u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 <span class="gradient-text">\u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2</span>',
      'about.story.p1': '\u098F\u09B8\u099F\u09BF \u0993\u09AF\u09BC\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09AB\u09C1\u09B2 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7\u09B0 \u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1\u09C7 \u0985\u09AC\u09B8\u09CD\u09A5\u09BF\u09A4 \u098F\u0995\u099F\u09BF \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C \u09A6\u09CB\u0995\u09BE\u09A8\u0964 \u0986\u09AE\u09B0\u09BE \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 <strong>\u0998\u09A1\u09BC\u09BF, \u09AC\u09C7\u09B2\u09CD\u099F, \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8, \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F, \u09AC\u09CD\u09AF\u09BE\u0997, \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE, \u0995\u09CD\u09AF\u09BE\u09AA \u0993 \u0989\u09AA\u09B9\u09BE\u09B0 \u09B8\u09BE\u09AE\u0997\u09CD\u09B0\u09C0</strong> \u09AC\u09BF\u09B6\u09C7\u09B7 \u09AD\u09BE\u09AC\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8 \u0995\u09B0\u09BF — \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09B0\u09C1\u099A\u09BF \u0993 \u09AC\u09BE\u099C\u09C7\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF\u0964',
      'about.story.p2': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B2\u0995\u09CD\u09B7\u09CD\u09AF \u09B8\u09B9\u099C: \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0997\u09CD\u09B0\u09BE\u09B9\u0995\u0995\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF\u09A4\u09BF \u0996\u09B0\u099A \u099B\u09BE\u09A1\u09BC\u09BE\u0987 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u0993 \u09A6\u09C1\u09B0\u09CD\u09A6\u09BE\u09A8\u09CD\u09A4 \u0985\u09A8\u09C1\u09AD\u09AC \u0995\u09B0\u09BE\u09A4\u09C7 \u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE \u0995\u09B0\u09BE\u0964 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AA\u09A3\u09CD\u09AF \u09B9\u09BE\u09A4\u09C7 \u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE, \u09AE\u09BE\u09A8-\u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09BE \u098F\u09AC\u0982 \u09B8\u09A4\u09CD \u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AC\u09BF\u0995\u09CD\u09B0\u09BF \u0995\u09B0\u09BE \u09B9\u09DF\u0964',
      'about.f1': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8\u09C7\u09B0 \u09AA\u09A3\u09CD\u09AF',
      'about.f2': '\u09B8\u09A4\u09CD \u0993 \u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF',
      'about.f3': '\u09A8\u09A4\u09C1\u09A8 \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8',
      'about.f4': '\u09B8\u09B9\u099C \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0',
      'about.values.eyebrow': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09AE\u09C2\u09B2\u09CD\u09AF\u09AC\u09CB\u09A7',
      'about.values.title': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 <span class="gradient-text">\u09B8\u09AC\u0995\u09BF\u099B\u09C1 \u099A\u09BE\u09B2\u09BF\u09A4</span> \u09AF\u09BE \u09A6\u09BF\u09AF\u09BC\u09C7',
      'about.v1.title': '\u09AE\u09BE\u09A8\u0987 \u09AA\u09CD\u09B0\u09A5\u09AE',
      'about.v1.text': '\u09AE\u09BE\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u0995\u0996\u09A8\u09CB \u0986\u09AA\u09B8 \u0995\u09B0\u09BF \u09A8\u09BE — \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AA\u09A3\u09CD\u09AF \u09B6\u09C7\u09B2\u09AB\u09C7 \u09A4\u09CB\u09B2\u09BE\u09B0 \u0986\u0997\u09C7 \u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09BE \u09B9\u09DF\u0964',
      'about.v2.title': '\u09B8\u09A4\u09CD \u09AE\u09C2\u09B2\u09CD\u09AF',
      'about.v2.text': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AA\u09A3\u09CD\u09AF\u09C7 \u09A8\u09CD\u09AF\u09BE\u09AF\u09BC \u09A6\u09BE\u09AE — \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09AA\u09CD\u09B0\u09BE\u0987\u09B8 \u099F\u09CD\u09AF\u09BE\u0997 \u099B\u09BE\u09A1\u09BC\u09BE\u0987 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09B2\u09C1\u0995\u0964',
      'about.v3.title': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995\u0987 \u09AA\u09CD\u09B0\u09A5\u09AE',
      'about.v3.text': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09A8\u09CD\u09A4\u09C1\u09B7\u09CD\u099F\u09BF\u0987 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0985\u0997\u09CD\u09B0\u09BE\u09A7\u09BF\u0995\u09BE\u09B0 — \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09AE\u09B0\u09BE \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09BF\u0964',
      'about.v4.title': '\u09B8\u09AC\u09B8\u09AE\u09AF\u09BC \u09A8\u09A4\u09C1\u09A8',
      'about.v4.text': '\u09A8\u09BF\u09AF\u09BC\u09AE\u09BF\u09A4 \u09B8\u09B0\u09CD\u09AC\u09B6\u09C7\u09B7 \u09B8\u09CD\u099F\u09BE\u0987\u09B2 \u0993 \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09C7 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BF\u0964',
      'about.why.title': '\u0986\u099E\u09CD\u099A\u09B2\u09BF\u0995 <span class="gradient-text">\u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09A6\u09C7\u09B0 \u0986\u09B8\u09CD\u09A5\u09BE</span>',
      'about.why.1.title': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09A8',
      'about.why.1.text': '\u09B8\u09A4\u09B0\u09CD\u0995\u09A4\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4, \u09AE\u09BE\u09A8-\u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09BE \u099F\u09C7\u0995\u09B8\u0987 \u09AA\u09A3\u09CD\u09AF\u0964',
      'about.why.2.title': '\u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC\u09C0 \u09AE\u09C2\u09B2\u09CD\u09AF',
      'about.why.2.text': '\u09B8\u09AC\u09BE\u09B0 \u0995\u09BE\u099B\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u09A8\u09CB \u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09AE\u09BE\u09A8\u09C7\u09B0 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C\u0964',
      'about.why.3.title': '\u09AC\u09BF\u09B6\u09CD\u09AC\u09B8\u09CD\u09A4 \u09A6\u09CB\u0995\u09BE\u09A8',
      'about.why.3.text': '\u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7\u09B0 \u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1\u09C7 \u09B8\u09C1\u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A8\u09BE\u09AE\u0964',
      'about.why.4.title': '\u09AC\u09A8\u09CD\u09A7\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F',
      'about.why.4.text': '\u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AC\u09CD\u09AF\u0995\u09CD\u09A4\u09BF\u0997\u09A4 \u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE\u0964',
      'about.why.5.title': '\u09B8\u09B9\u099C \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09BF\u0982',
      'about.why.5.text': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u098F\u0995 \u099F\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 — \u0995\u09CB\u09A8\u09CB \u09B8\u09BE\u0987\u09A8-\u0986\u09AA \u09A8\u09C7\u0987\u0964',
      'about.cta.title': '\u09B6\u09C7\u09B0\u09AA\u09C1\u09B0\u09C7 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8',
      'about.cta.sub': '\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1\u09C7 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u099F\u09BF \u099A\u09CB\u0996\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8 — \u0985\u09A5\u09AC\u09BE \u098F\u0995 \u099F\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09A8\u09B2\u09BE\u0987\u09A8\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8\u0964',
      'about.cta.directions': '\u09A6\u09BF\u0995\u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8',
      'about.story.cta': '\u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8',

      'page.contact.title': '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 <span class="gradient-text">\u0995\u09B0\u09C1\u09A8</span>',
      'page.contact.sub': '\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8, \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09AC\u09BE \u09AC\u09BF\u09B6\u09C7\u09B7 \u0985\u09A8\u09C1\u09B0\u09CB\u09A7? \u0986\u09AE\u09B0\u09BE \u09B8\u09AC\u09B8\u09AE\u09AF\u09BC \u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE\u09AF\u09BC \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 — \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09AE\u09BE\u09A7\u09CD\u09AF\u09AE\u09C7\u0987 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964',
      'contactCard.wa.t': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA',
      'contactCard.wa.d': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7\u09B0 \u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AE\u09BE\u09A7\u09CD\u09AF\u09AE — \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09B8\u09AE\u09AF\u09BC \u09AE\u09C7\u09B8\u09C7\u099C \u09AA\u09BE\u09A0\u09BE\u09A8\u0964',
      'contactCard.msgr.t': '\u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0',
      'contactCard.msgr.d': '\u09A4\u09BE\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0\u09C7 \u09AE\u09C7\u09B8\u09C7\u099C \u09A6\u09BF\u09A8\u0964',
      'contactCard.call.t': '\u0995\u09B2 \u0995\u09B0\u09C1\u09A8',
      'contactCard.call.d': '\u09A6\u09CB\u0995\u09BE\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8\u0964',
      'contact.form.eyebrow': '\u09AE\u09C7\u09B8\u09C7\u099C \u09AA\u09BE\u09A0\u09BE\u09A8',
      'contact.form.title': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8 \u09AC\u09BE <span class="gradient-text">\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0995\u09BF\u099B\u09C1 \u099C\u09BF\u099C\u09CD\u099E\u09BE\u09B8\u09BE</span> \u0995\u09B0\u09C1\u09A8',
      'contact.form.intro': '\u09A8\u09BF\u099A\u09C7\u09B0 \u09AB\u09B0\u09CD\u09AE\u099F\u09BF \u09AA\u09C2\u09B0\u09A3 \u0995\u09B0\u09C1\u09A8 — \u0986\u09AA\u09A8\u09BE\u09B0 \u09AE\u09C7\u09B8\u09C7\u099C\u09B8\u09B9 \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA \u0996\u09C1\u09B2\u09AC\u09C7\u0964',
      'contact.form.name': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09BE\u09AE',
      'contact.form.name.ph': '\u09AF\u09C7\u09AE\u09A8: \u09B0\u09B9\u09BF\u09AE \u0989\u09A6\u09CD\u09A6\u09BF\u09A8',
      'contact.form.phone': '\u09AB\u09CB\u09A8 / \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA',
      'contact.form.phone.ph': '\u09AF\u09C7\u09AE\u09A8: ০\u09CD\u09AF\u09BE\u09AB\u09CB\u09A8 / \u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA',
      'contact.form.subject': '\u09AC\u09BF\u09B7\u09AF\u09BC',
      'contact.form.subject.ph': '\u09AF\u09C7\u09AE\u09A8: \u098F\u0995\u099F\u09BF \u09B9\u09BE\u09A4\u0998\u09A1\u09BC\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0',
      'contact.form.message': '\u09AE\u09C7\u09B8\u09C7\u099C',
      'contact.form.message.ph': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u099C\u09BE\u09A8\u09BE\u09A8 — \u09AA\u09A3\u09CD\u09AF, \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3, \u09AC\u09BE\u099C\u09C7\u099F...',
      'contact.form.submit': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AA\u09BE\u09A0\u09BE\u09A8',
      'contact.form.note': '\u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8? <a href="https://m.me/STWonderfulCollection" data-messenger target="_blank" rel="noopener">\u09B8\u09C7\u0996\u09BE\u09A8\u09C7 \u09AE\u09C7\u09B8\u09C7\u099C \u0995\u09B0\u09C1\u09A8</a>\u0964',
      'contact.info.visit': '\u09A6\u09CB\u0995\u09BE\u09A8\u09C7 \u0986\u09B8\u09C1\u09A8',
      'contact.info.address': '\u0995\u09BE\u0995\u09B2\u09BF \u0995\u09AE\u09CD\u09AA\u09CD\u09B2\u09C7\u0995\u09CD\u09B8 \u09B0\u09CB\u09A1,<br>\u09B6\u09C7\u09B0\u09AA\u09C1\u09B0, \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6',
      'contact.info.hours': '\u09B6\u09A8\u09BF\u2013\u09AC\u09C3\u09B9\u0983: \u09B8\u0995\u09BE\u09B2 ৯\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE<br>\u09B6\u09C1\u0995\u09CD\u09B0\u09AC\u09BE\u09B0: \u09AC\u09BF\u0995\u09BE\u09B2 ২\u099F\u09BE \u2013 \u09B0\u09BE\u09A4 ৯\u099F\u09BE',
      'contact.info.follow': '\u09AB\u09B2\u09CB \u0995\u09B0\u09C1\u09A8',

      'page.404.title': '\u09AE\u09A8\u09C7 \u09B9\u099A\u09CD\u099B\u09C7 \u09AA\u09C7\u099C\u099F\u09BF <span class="gradient-text">\u09B9\u09BE\u09B0\u09BF\u09AF\u09BC\u09C7 \u0997\u09C7\u099B\u09C7</span>',
      'page.404.text': '\u0986\u09AA\u09A8\u09BF \u09AF\u09C7 \u09AA\u09C7\u099C\u099F\u09BF \u0996\u09C1\u0981\u099C\u099B\u09C7\u09A8 \u09A4\u09BE \u09A8\u09C7\u0987 \u09AC\u09BE \u09B8\u09CD\u09A5\u09BE\u09A8\u09BE\u09A8\u09CD\u09A4\u09B0\u09BF\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7\u0964 \u099A\u09B2\u09C1\u09A8, \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0995\u09BF\u099B\u09C1\u09A4\u09C7 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0987\u0964',

      'wa.generic': '\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB {store},\n\n\u0986\u09AE\u09BF \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7 \u0986\u09B0\u0993 \u099C\u09BE\u09A8\u09A4\u09C7 \u099A\u09BE\u0987\u0964 \u09AC\u09BF\u09B8\u09CD\u09A4\u09BE\u09B0\u09BF\u09A4 \u099C\u09BE\u09A8\u09BE\u09B2\u09C7 \u09AD\u09BE\u09B2\u09CB \u09B9\u09A4\u09CB\u0964',
      'wa.order': '\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB {store},\n\n\u0986\u09AE\u09BF \u098F\u0987 \u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09A4\u09C7 \u099A\u09BE\u0987:\n\n\u09AA\u09A3\u09CD\u09AF\u09C7\u09B0 \u09A8\u09BE\u09AE: {name}\n\u09AE\u09C2\u09B2\u09CD\u09AF: {price}\n\n\u0986\u09B0\u0993 \u09AC\u09BF\u09B8\u09CD\u09A4\u09BE\u09B0\u09BF\u09A4 \u099C\u09BE\u09A8\u09BE\u09B2\u09C7 \u09AD\u09BE\u09B2\u09CB \u09B9\u09A4\u09CB\u0964',
      'wa.contact': '\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB {store},\n\n\u09A8\u09BE\u09AE: {name}\n\u09AB\u09CB\u09A8: {phone}\n\n\u09AE\u09C7\u09B8\u09C7\u099C: {message}',
      'wa.productFallback': '\u098F\u0987 \u09AA\u09A3\u09CD\u09AF\u099F\u09BF',

      'prod.watch-1.name': '\u09B0\u09AF\u09BC\u09BE\u09B2 \u0997\u09CB\u09B2\u09CD\u09A1 \u0985\u099F\u09CB\u09AE\u09C7\u099F\u09BF\u0995 \u0998\u09A1\u09BC\u09BF',
      'prod.watch-1.desc': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0997\u09CB\u09B2\u09CD\u09A1-\u099F\u09CB\u09A8 \u0995\u09C7\u09B8 \u098F\u09AC\u0982 \u09B8\u09CD\u0995\u09CD\u09B0\u09CD\u09AF\u09BE\u099A-\u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u0997\u09CD\u09B2\u09BE\u09B8\u09B8\u09B9 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0985\u099F\u09CB\u09AE\u09C7\u099F\u09BF\u0995 \u09AE\u09C7\u0995\u09BE\u09A8\u09BF\u099C\u09AE\u0964',
      'prod.watch-2.name': '\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09BF\u09B2\u09AD\u09BE\u09B0 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB',
      'prod.watch-2.desc': '\u09AE\u09B8\u09C3\u09A3 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8-\u09B8\u09CD\u099F\u09BF\u09B2 \u09AC\u09CD\u09B0\u09C7\u09B8\u09B2\u09C7\u099F \u098F\u09AC\u0982 \u09A8\u09BF\u09B0\u09CD\u09AD\u09C1\u09B2 \u0995\u09CB\u09DF\u09BE\u09B0\u09CD\u099F\u099C \u09AE\u09C7\u0995\u09BE\u09A8\u09BF\u099C\u09AE\u09B8\u09B9 \u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u09B8\u09BF\u09B2\u09AD\u09BE\u09B0 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB\u0964',
      'prod.watch-3.name': '\u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0998\u09A1\u09BC\u09BF',
      'prod.watch-3.desc': '\u09A8\u09B0\u09AE \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0993 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u09A1\u09BE\u09AF\u09BC\u09BE\u09B2 \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09B8\u09B9 \u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2 \u09A6\u09C8\u09A8\u09A8\u09CD\u09A6\u09BF\u09A8 \u0998\u09A1\u09BC\u09BF\u0964',
      'prod.belt-1.name': '\u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AC\u09C7\u09B2\u09CD\u099F',
      'prod.belt-1.desc': '\u099D\u0995\u099D\u0995\u09C7 \u09B2\u09C1\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0985\u099F\u09CB \u09AC\u09BE\u0995\u09B2\u09B8\u09B9 \u09B9\u09BE\u09A4\u09C7-\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AC\u09C7\u09B2\u09CD\u099F\u0964',
      'prod.belt-2.name': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0985\u099F\u09CB \u09AC\u09BE\u0995\u09B2 \u09AC\u09C7\u09B2\u09CD\u099F',
      'prod.belt-2.desc': '\u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u09B8\u09C7\u09B2\u09AB-\u09B2\u0995\u09BF\u0982 \u09AC\u09BE\u0995\u09B2\u09B8\u09B9 \u099F\u09C7\u0995\u09B8\u0987 \u0993\u09AD\u09C7\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AC\u09C7\u09B2\u09CD\u099F — \u0995\u0996\u09A8\u09CB \u09A2\u09BF\u09B2\u09BE \u09B9\u09DF \u09A8\u09BE\u0964',
      'prod.belt-3.name': '\u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u0995\u09CD\u09AF\u09BE\u09A8\u09AD\u09BE\u09B8 \u09AC\u09C7\u09B2\u09CD\u099F',
      'prod.belt-3.desc': '\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u099F\u09CB\u09A8\u09C7 \u09B9\u09BE\u09B2\u0995\u09BE \u0995\u09CD\u09AF\u09BE\u09A8\u09AD\u09BE\u09B8 \u09AC\u09C7\u09B2\u09CD\u099F — \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09AA\u09CB\u09B6\u09BE\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964',
      'prod.sunglass-1.name': '\u0985\u09CD\u09AF\u09BE\u09AD\u09BF\u09AF\u09BC\u09C7\u099F\u09BE\u09B0 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'prod.sunglass-1.desc': '\u0987\u0989\u09AD\u09BF-\u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u09B2\u09C7\u09A8\u09CD\u099C \u098F\u09AC\u0982 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09AE\u09C7\u099F\u09BE\u09B2 \u09AB\u09BF\u099F\u09B8\u09B9 \u0995\u09BE\u09B2\u099C\u09AF\u09BC\u09C0 \u0985\u09CD\u09AF\u09BE\u09AD\u09BF\u09AF\u09BC\u09C7\u099F\u09BE\u09B0 \u09AB\u09CD\u09B0\u09C7\u09AE\u0964',
      'prod.sunglass-2.name': '\u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09CD\u09A1 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'prod.sunglass-2.desc': '\u0985\u09A8\u09CD\u09A7 \u0995\u09B0\u09BE \u099D\u09B2\u0995 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3\u09B0\u09C2\u09AA \u0995\u09BE\u099F\u09BE\u09B0 \u09B8\u09BE\u09AE\u09B0\u09CD\u09A5\u09CD\u09AF\u09AC\u09BE\u09A8 \u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09CD\u09A1 \u09B2\u09C7\u09A8\u09CD\u099C — \u09A1\u09CD\u09B0\u09BE\u0987\u09AD\u09BF\u0982 \u0993 \u0986\u0989\u099F\u09A1\u09CB\u09B0 \u0996\u09C7\u09B2\u09BE\u09A7\u09C1\u09B2\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964',
      'prod.sunglass-3.name': '\u09B0\u09C7\u099F\u09CD\u09B0\u09CB \u09B0\u09BE\u0989\u09A8\u09CD\u09A1 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8',
      'prod.sunglass-3.desc': '\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AA\u09CB\u09B6\u09BE\u0995\u09C7 \u09B6\u09BF\u09B2\u09CD\u09AA\u09AE\u09AF\u09BC \u0993 \u09B8\u09BE\u09B9\u09B8\u09BF\u0995 \u09B8\u09CD\u09AA\u09B0\u09CD\u09B6 \u09AF\u09CB\u0997 \u0995\u09B0\u09BE \u09AD\u09BF\u09A8\u099F\u09C7\u099C \u09B0\u09BE\u0989\u09A8\u09CD\u09A1 \u09AB\u09CD\u09B0\u09C7\u09AE\u0964',
      'prod.wallet-1.name': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09B2\u09C7\u09A6\u09BE\u09B0 \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F',
      'prod.wallet-1.desc': '\u09AC\u099F\u09BF \u0995\u09BE\u09B0\u09CD\u09A1 \u09B8\u09CD\u09B2\u099F, \u0995\u09CD\u09AF\u09BE\u09B6 \u09B8\u09C7\u0995\u09B6\u09A8 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B8\u09C7\u09B2\u09BE\u0987\u09B8\u09B9 \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F\u0964',
      'prod.wallet-2.name': '\u0995\u09AE\u09CD\u09AA\u09CD\u09AF\u09BE\u0995\u09CD\u099F \u0995\u09BE\u09B0\u09CD\u09A1 \u09B9\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0',
      'prod.wallet-2.desc': '\u09B8\u09B9\u099C\u09C7\u0987 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AA\u0995\u09C7\u099F \u09AC\u09BE \u099B\u09CB\u099F \u09AC\u09CD\u09AF\u09BE\u0997\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u09DF \u098F\u09AE\u09A8 \u09B8\u09CD\u09B2\u09BF\u09AE \u0995\u09BE\u09B0\u09CD\u09A1 \u09B9\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0\u0964',
      'prod.wallet-3.name': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AC\u09BE\u0987\u09AB\u09CB\u09B2\u09CD\u09A1 \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F',
      'prod.wallet-3.desc': '\u0986\u09B0\u098F\u09AB\u0986\u0987\u09A1\u09BF \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u09B0\u09AE \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AB\u09BF\u09A8\u09BF\u09B6\u09B8\u09B9 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AC\u09BE\u0987\u09AB\u09CB\u09B2\u09CD\u09A1 \u0993\u09AF\u09BC\u09BE\u09B2\u09C7\u099F\u0964',
      'prod.bag-1.name': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09AC\u09CD\u09AF\u09BE\u0997',
      'prod.bag-1.desc': '\u0997\u09CB\u09B2\u09CD\u09A1-\u099F\u09CB\u09A8 \u09B9\u09BE\u09B0\u09CD\u09A1\u0993\u09AF\u09BC\u09BE\u09B0 \u0993 \u0986\u09B8\u09CD\u09A4\u09B0\u09A3\u09B8\u09B9 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B2\u09C7\u09A6\u09BE\u09B0\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09AC\u09CD\u09AF\u09BE\u0997\u0964',
      'prod.bag-2.name': '\u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09A1\u09C7\u0987\u09B2\u09BF \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995',
      'prod.bag-2.desc': '\u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09A1 \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0995\u09AE\u09CD\u09AA\u09BE\u09B0\u09CD\u099F\u09AE\u09C7\u09A8\u09CD\u099F \u0993 \u09AE\u099C\u09AC\u09C1\u09A4 \u099C\u09BF\u09AA\u09B8\u09B9 \u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4, \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995\u0964',
      'prod.bag-3.name': '\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AD\u09C7\u09B2 \u09A1\u09BE\u09AB\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997',
      'prod.bag-3.desc': '\u09AD\u09CD\u09B0\u09AE\u09A3, \u099C\u09BF\u09AE \u0993 \u09B8\u09BE\u09AA\u09CD\u09A4\u09BE\u09B9\u09BF\u0995 \u09AD\u09CD\u09B0\u09AE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AF\u09A5\u09C7\u09B7\u09CD\u099F \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09B8\u09B9 \u099F\u09C7\u0995\u09B8\u0987 \u09A1\u09BE\u09AB\u09B2 \u09AC\u09CD\u09AF\u09BE\u0997\u0964',
      'prod.perfume-1.name': '\u09B8\u09BF\u0997\u09A8\u09C7\u099A\u09BE\u09B0 \u0987 \u09A1\u09C7 \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE \u09E7\u09E6\u09E6\u09AE\u09BF.\u09B2\u09BF.',
      'prod.perfume-2.name': '\u09AB\u09CD\u09B0\u09C7\u09B6 \u0995\u09CB\u09B2\u09A8 \u09EB\u09E6\u09AE\u09BF.\u09B2\u09BF.',
      'prod.perfume-3.name': '\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0997\u09BF\u09AB\u099F \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE \u09B8\u09C7\u099F',
      'prod.perfume-1.desc': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0997\u09CD\u09B2\u09BE\u09B8 \u09AC\u09CB\u09A4\u09B2\u09C7 \u0989\u09AA\u09B8\u09CD\u09A5\u09BE\u09AA\u09BF\u09A4 \u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0 \u0995\u09CD\u09AF\u09BE\u09B0\u09BF\u09B6\u09CD\u09AE\u09CD\u09AF\u09BE\u099F\u09BF\u0995 \u09B8\u09BF\u0997\u09A8\u09C7\u099A\u09BE\u09B0 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF\u0964',
      'prod.perfume-2.desc': '\u09B9\u09BE\u09B2\u0995\u09BE, \u09B8\u09A4\u09C7\u099C \u0995\u09CB\u09B2\u09A8 — \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u0986\u09A4\u09CD\u09AE\u09AC\u09BF\u09B6\u09CD\u09AC\u09BE\u09B8\u09C0 \u0993 \u09B8\u09A4\u09C7\u099C \u09B0\u09BE\u0996\u09C7\u0964',
      'prod.perfume-3.desc': '\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u09AC\u0995\u09CD\u09B8\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF\u09B0 \u0995\u09BF\u0989\u09B0\u09C7\u099F\u09C7\u09A1 \u09B8\u09C7\u099F — \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u0989\u09AA\u09B9\u09BE\u09B0\u0964',
      'prod.cap-1.name': '\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0995\u099F\u09A8 \u0995\u09CD\u09AF\u09BE\u09AA',
      'prod.cap-1.desc': '\u0985\u09CD\u09AF\u09BE\u09A1\u099C\u09C1\u09B8\u09CD\u099F\u09AF\u09BC\u09C7\u09AC\u09B2 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AB\u09BF\u099F\u09B8\u09B9 \u09B6\u09CD\u09AC\u09BE\u09B8-\u0989\u09AA\u09AF\u09CB\u0997\u09C0 \u0995\u099F\u09A8 \u0995\u09CD\u09AF\u09BE\u09AA\u0964',
      'prod.cap-2.name': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u09AA\u09AC\u09CD\u09AF\u09BE\u0995 \u0995\u09CD\u09AF\u09BE\u09AA',
      'prod.cap-2.desc': '\u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF\u09B8\u09B9 \u09B8\u09CD\u099F\u09CD\u09B0\u09BE\u0995\u099A\u09BE\u09B0\u09A1 \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u09AA\u09AC\u09CD\u09AF\u09BE\u0995 — \u099F\u09C7\u0995\u09B8\u0987 \u0993 \u0986\u0995\u09BE\u09B0\u09A7\u09BE\u09B0\u09C0 \u09AB\u09CD\u09AF\u09BE\u09AC\u09CD\u09B0\u09BF\u0995\u0964',
      'prod.cap-3.name': '\u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09CD\u09A1 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u0995\u09CD\u09AF\u09BE\u09AA',
      'prod.cap-3.desc': '\u09B6\u09CD\u09AC\u09BE\u09B8-\u0989\u09AA\u09AF\u09CB\u0997\u09C0 \u09AE\u09C7\u09B6 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u098F\u09AE\u09CD\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u09AC\u09BF\u09B8\u09CD\u09A4\u09BE\u09B0\u09BF\u09A4 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09BF \u0995\u09CD\u09AF\u09BE\u09AA\u0964',
      'prod.gift-1.name': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0997\u09BF\u09AB\u099F \u09B9\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09BE\u09B0',
      'prod.gift-1.desc': '\u09AC\u09BF\u09AC\u09BE\u09B9 \u0993 \u09AC\u09BF\u09B6\u09C7\u09B7 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u0989\u09AA\u09B9\u09BE\u09B0\u09C7 \u09AD\u09B0\u09BE \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u09B9\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09BE\u09B0\u0964',
      'prod.gift-2.name': '\u098F\u09B2\u09BF\u0997\u09C7\u09A8\u09CD\u099F \u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8 \u09B8\u09C7\u099F',
      'prod.gift-2.desc': '\u099C\u09A8\u09CD\u09AE\u09A6\u09BF\u09A8, \u09AC\u09BE\u09B0\u09CD\u09B7\u09BF\u0995\u09C0 \u0993 \u0989\u09A6\u09AF\u09BC\u09BE\u09AA\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09AD\u09BE\u09AC\u09C7 \u09AE\u09CB\u09A1\u09BC\u09BE\u09A8\u09CB \u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8 \u09B8\u09C7\u099F\u0964',
      'prod.gift-3.name': '\u09B8\u09C7\u09B2\u09BF\u09AC\u09CD\u09B0\u09C7\u09B6\u09A8 \u0997\u09BF\u09AB\u099F \u0995\u09AE\u09CD\u09AC\u09CB',
      'prod.gift-3.desc': '\u099A\u0995\u09B2\u09C7\u099F, \u09AB\u09C1\u09B2 \u0993 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u098F\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C\u09C7\u09B0 \u0986\u09A8\u09A8\u09CD\u09A6\u09AE\u09AF\u09BC \u09B8\u09AE\u09A8\u09CD\u09AC\u09AF\u09BC\u0964',
      'prod.acc-1.name': '\u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u09A8\u09C7\u0995\u09B2\u09C7\u09B8',
      'prod.acc-1.desc': '\u09AA\u09CB\u09B2\u09BF\u09B6\u09A1 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BF\u09B0\u09B0 \u09AB\u09BF\u09A8\u09BF\u09B6\u09B8\u09B9 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u099F\u09BE\u09B0\u09CD\u09A8\u09BF\u09B6 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2\u09C7\u09B0 \u09A8\u09C7\u0995\u09B2\u09C7\u09B8\u0964',
      'prod.acc-2.name': '\u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09BE\u09B0 \u09AC\u09CD\u09B0\u09C7\u09B8\u09B2\u09C7\u099F \u09B8\u09C7\u099F',
      'prod.acc-2.desc': '\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09B2\u09C1\u0995 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u0995\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09BE\u09B0 \u09AC\u09CD\u09B0\u09C7\u09B8\u09B2\u09C7\u099F \u09B8\u09C7\u099F\u0964',
      'prod.acc-3.name': '\u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8 \u099A\u09C7\u0987\u09A8',
      'prod.acc-3.desc': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8\u09AB\u09BE\u09B0\u09CD\u09AC\u09B0\u09CD\u09A1 \u09B0\u09BE\u0996\u09A4\u09C7 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u099A\u09C7\u0987\u09A8\u0964',

      /* Product Details popup */
      'popup.details': '\u09AA\u09A3\u09CD\u09AF\u09C7\u09B0 \u09AC\u09BF\u09AC\u09B0\u09A3',
      'popup.close': '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
      'popup.orderNow': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8',
      'popup.brand': '\u09AC\u09CD\u09B0\u09BE\u09A8\u09CD\u09A1',
      'popup.material': '\u0989\u09AA\u09BE\u09A6\u09BE\u09A8',
      'popup.size': '\u09B8\u09BE\u0987\u099C',
      'popup.colors': '\u09B0\u0982',
      'popup.availability': '\u09AA\u09CD\u09B0\u09BE\u09AA\u09CD\u09AF\u09A4\u09BE',
      'popup.inStock': '\u09B8\u09CD\u099F\u0995\u09C7 \u0986\u099B\u09C7',
      'popup.lowStock': '\u09B8\u09C0\u09AE\u09BF\u09A4 \u09B8\u09CD\u099F\u0995',
      'popup.outStock': '\u09B8\u09CD\u099F\u0995\u09C7 \u09A8\u09C7\u0987',
      'popup.features': '\u09AE\u09C2\u09B2 \u09AC\u09C8\u09B6\u09BF\u09B7\u09CD\u099F\u09CD\u09AF',
      'popup.specs': '\u09AC\u09BF\u09B6\u09C7\u09B7\u09A3\u09BE',
      'popup.gallery': '\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF',
      'popup.related': '\u0986\u09AA\u09A8\u09BF\u0993 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8',
      'popup.featureBrand': '\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE {brand} \u0995\u09BE\u09B0\u09BF\u0997\u09B0\u09BF',
      'popup.featureMaterial': '\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A8\u09C7\u09B0 {material} \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A4\u09C8\u09B0\u09BF',
      'popup.featureWarranty': '\u09AE\u09BE\u09A8-\u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09BE, \u0993\u09DF\u09BE\u09B0\u09C7\u09A8\u09CD\u099F\u09BF \u09B8\u09B9',
      'popup.featureDelivery': '\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u098F\u09AC\u0982 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF',
      'popup.featureColors': '\u098F\u0995\u09BE\u09A7\u09BF\u0995 \u09B0\u0982\u09AF\u09BC\u09C7 \u0989\u09AA\u09B2\u09AC\u09CD\u09A7',
      'popup.featureWhatsApp': '\u09B9\u09CB\u09AF\u09BC\u09BE\u099F\u09B8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u098F\u0995 \u099F\u09CD\u09AF\u09BE\u09AA\u09C7 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8',
      'popup.quantity': '\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3: 1',
      'popup.quantityLabel': '\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3',
      'popup.rating': '\u09B0\u09C7\u099F\u09BF\u0982',
      'popup.couponTitle': '\u0995\u09C1\u09AA\u09A8 \u0989\u09AA\u09B2\u09AC\u09CD\u09A7',
      'popup.couponText': '\u099A\u09C7\u0995\u0986\u0989\u099F\u09C7 \u0995\u09CB\u09A1 {code} \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7 {value} \u09B8\u09BE\u09B6\u09CD\u09B0\u09AF\u09BC \u0995\u09B0\u09C1\u09A8\u0964',

      /* Shopping cart */
      'cart.title': '\u09B6\u09AA\u09BF\u0982 \u0995\u09BE\u09B0\u09CD\u099F',
      'cart.yourCart': '\u0986\u09AA\u09A8\u09BE\u09B0 \u0995\u09BE\u09B0\u09CD\u099F',
      'cart.open': '\u09B6\u09AA\u09BF\u0982 \u0995\u09BE\u09B0\u09CD\u099F \u0996\u09C1\u09B2\u09C1\u09A8',
      'cart.close': '\u0995\u09BE\u09B0\u09CD\u099F \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
      'cart.emptyTitle': '\u0986\u09AA\u09A8\u09BE\u09B0 \u0995\u09BE\u09B0\u09CD\u099F\u099F\u09BF \u0996\u09BE\u09B2\u09BF',
      'cart.emptySub': '\u09A6\u09C7\u0996\u09C7 \u09AE\u09A8\u09C7 \u09B9\u099A\u09CD\u099B\u09C7 \u0986\u09AA\u09A8\u09BF \u098F\u0996\u09A8\u0993 \u0995\u09BF\u099B\u09C1 \u09AF\u09CB\u0997 \u0995\u09B0\u09C7\u09A8\u09A8\u09BF\u0964 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8 \u098F\u09AC\u0982 \u09AD\u09BE\u09B2\u09CB \u09B2\u09BE\u0997\u09BE\u09B0 \u0995\u09BF\u099B\u09C1 \u0996\u09C1\u0981\u099C\u09C7 \u09A8\u09BF\u09A8\u0964',
      'cart.explore': '\u09AA\u09A3\u09CD\u09AF \u09A6\u09C7\u0996\u09C1\u09A8',
      'cart.addToCart': '\u0995\u09BE\u09B0\u09CD\u099F\u09C7 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8',
      'cart.buyNow': '\u098F\u0996\u09A8\u0987 \u0995\u09BF\u09A8\u09C1\u09A8',
      'cart.subtotal': '\u09B8\u09BE\u09AC\u099F\u09CB\u099F\u09BE\u09B2',
      'cart.total': '\u09AE\u09CB\u099F',
      'cart.checkout': '\u099A\u09C7\u0995\u0986\u0989\u099F\u09C7 \u09AF\u09BE\u09A8',
      'cart.viewCart': '\u0995\u09BE\u09B0\u09CD\u099F \u09A6\u09C7\u0996\u09C1\u09A8',
      'cart.clear': '\u0995\u09BE\u09B0\u09CD\u099F \u0996\u09BE\u09B2\u09BF \u0995\u09B0\u09C1\u09A8',
      'cart.remove': '\u09AE\u09C1\u099B\u09C1\u09A8',
      'cart.decreaseQty': '\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3 \u0995\u09AE\u09BE\u09A8',
      'cart.increaseQty': '\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3 \u09AC\u09BE\u09A1\u09BC\u09BE\u09A8',
      'cart.added': '\u0995\u09BE\u09B0\u09CD\u099F\u09C7 \u09AF\u09CB\u0997 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
      'cart.cleared': '\u0995\u09BE\u09B0\u09CD\u099F \u0996\u09BE\u09B2\u09BF \u0995\u09B0\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
      'cart.continueShopping': '\u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE \u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u09A8',
      'cart.pageSub': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8\u0997\u09C1\u09B2\u09CB \u09A6\u09C7\u0996\u09C1\u09A8, \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3 \u09A0\u09BF\u0995 \u0995\u09B0\u09C1\u09A8 \u098F\u09AC\u0982 \u0995\u09AF\u09BC\u09C7\u0995 \u09A7\u09BE\u09AA\u09C7\u0987 \u099A\u09C7\u0995\u0986\u0989\u099F \u0995\u09B0\u09C1\u09A8\u0964',

      /* Checkout */
      'checkout.info': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09C7\u09B0 \u09A4\u09A5\u09CD\u09AF',
      'checkout.fullName': '\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A8\u09BE\u09AE',
      'checkout.fullNamePh': '\u09AF\u09C7\u09AE\u09A8: \u09AE\u09CB\u0983 \u09B0\u09BE\u0995\u09BF\u09AC \u09B9\u09BE\u09B8\u09BE\u09A8',
      'checkout.mobile': '\u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0',
      'checkout.mobilePh': '\u09AF\u09C7\u09AE\u09A8: 01712345678',
      'checkout.email': '\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE (\u0990\u099A\u09CD\u099B\u09BF\u0995)',
      'checkout.emailPh': 'you@example.com',
      'checkout.address': '\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
      'checkout.addressPh': '\u09AC\u09BE\u09B8\u09BE, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE, \u098F\u09B2\u09BE\u0995\u09BE, \u09B6\u09B9\u09B0',
      'checkout.district': '\u099C\u09C7\u09B2\u09BE',
      'checkout.districtPh': '\u09AF\u09C7\u09AE\u09A8: \u09B6\u09C7\u09B0\u09AA\u09C1\u09B0',
      'checkout.postal': '\u09AA\u09CB\u09B8\u09CD\u099F\u09BE\u09B2 \u0995\u09CB\u09A1',
      'checkout.postalPh': '\u09AF\u09C7\u09AE\u09A8: 2100',
      'checkout.notes': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09A8\u09CB\u099F (\u0990\u099A\u09CD\u099B\u09BF\u0995)',
      'checkout.notesPh': '\u098F\u0987 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u0995\u09BF\u099B\u09C1 \u099C\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u0987\u09B2\u09C7 \u09B2\u09BF\u0996\u09C1\u09A8...',
      'checkout.summary': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09BE\u09AE\u09BE\u09B0\u09BF',
      'checkout.delivery': '\u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u099A\u09BE\u09B0\u09CD\u099C',
      'checkout.deliveryInside': '\u09A2\u09BE\u0995\u09BE\u09B0 \u09AD\u09BF\u09A4\u09B0\u09C7',
      'checkout.deliveryOutside': '\u09A2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7',
      'checkout.discount': '\u09A1\u09BF\u09B8\u0995\u09BE\u0989\u09A8\u09CD\u099F',
      'checkout.promo': '\u09AA\u09CD\u09B0\u09CB\u09AE\u09CB \u0995\u09CB\u09A1',
      'checkout.promoPh': '\u09AA\u09CD\u09B0\u09CB\u09AE\u09CB \u0995\u09CB\u09A1 \u09B2\u09BF\u0996\u09C1\u09A8',
      'checkout.apply': '\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u0997 \u0995\u09B0\u09C1\u09A8',
      'checkout.promoApplied': '\u09AA\u09CD\u09B0\u09CB\u09AE\u09CB "{code}" \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u0997 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
      'checkout.promoInvalid': '\u09AD\u09C1\u09B2 \u09AA\u09CD\u09B0\u09CB\u09AE\u09CB \u0995\u09CB\u09A1',
      'checkout.payment': '\u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF',
      'checkout.paymentSub': '\u0986\u09AA\u09A8\u09BF \u0995\u09C0\u09AD\u09BE\u09AC\u09C7 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u0995\u09B0\u09AC\u09C7\u09A8 \u09A4\u09BE \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8',
      'checkout.placeOrder': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u0995\u09B0\u09C1\u09A8',
      'checkout.secure': '\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u0993 \u09AC\u09BF\u09B6\u09CD\u09AC\u09B8\u09CD\u09A4 \u099A\u09C7\u0995\u0986\u0989\u099F',
      'checkout.demo': '\u09A1\u09C7\u09AE\u09CB \u099A\u09C7\u0995\u0986\u0989\u099F \u2014 \u0995\u09CB\u09A8\u09CB \u09AA\u09CD\u09B0\u0995\u09C3\u09A4 \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09CD\u09B0\u09B8\u09C7\u09B8 \u09B9\u09AC\u09C7 \u09A8\u09BE\u0964',
      'checkout.pageTitle': '\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u099A\u09C7\u0995\u0986\u0989\u099F',
      'checkout.pageSub': '\u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09B6\u09C7\u09B7! \u0986\u09AA\u09A8\u09BE\u09B0 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09A4\u09A5\u09CD\u09AF \u09A6\u09BF\u09A8 \u098F\u09AC\u0982 \u098F\u0995\u099F\u09BF \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8\u0964',

      /* Checkout errors */
      'err.name': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09C2\u09B0\u09CD\u09A3 \u09A8\u09BE\u09AE \u09B2\u09BF\u0996\u09C1\u09A8',
      'err.phone': '\u09B8\u09A0\u09BF\u0995 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09B2\u09BF\u0996\u09C1\u09A8 (\u09AF\u09C7\u09AE\u09A8 01712345678)',
      'err.email': '\u09B8\u09A0\u09BF\u0995 \u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE \u09B2\u09BF\u0996\u09C1\u09A8',
      'err.address': '\u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE \u09B2\u09BF\u0996\u09C1\u09A8',
      'err.district': '\u0986\u09AA\u09A8\u09BE\u09B0 \u099C\u09C7\u09B2\u09BE \u09B2\u09BF\u0996\u09C1\u09A8',
      'err.postal': '\u09B8\u09A0\u09BF\u0995 \u09EA-\u0985\u0999\u09CD\u0995\u09C7\u09B0 \u09AA\u09CB\u09B8\u09CD\u099F\u09BE\u09B2 \u0995\u09CB\u09A1 \u09B2\u09BF\u0996\u09C1\u09A8',
      'err.payment': '\u098F\u0995\u099F\u09BF \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8',
      'err.emptyCart': '\u0986\u09AA\u09A8\u09BE\u09B0 \u0995\u09BE\u09B0\u09CD\u099F \u0996\u09BE\u09B2\u09BF\u0964 \u0986\u0997\u09C7 \u0995\u09BF\u099B\u09C1 \u09AA\u09A3\u09CD\u09AF \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964',

      /* Order success */
      'order.successTitle': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7!',
      'order.successSub': 'ST Wonderful Collection-\u098F \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE \u0995\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6\u0964 \u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u0986\u09AE\u09B0\u09BE \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF \u098F\u09AC\u0982 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u0995\u09B0\u09BE \u09B9\u099A\u09CD\u099B\u09C7\u0964',
      'order.paidDemo': '\u09A1\u09C7\u09AE\u09CB \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
      'order.id': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0986\u0987\u09A1\u09BF',
      'order.customer': '\u0997\u09CD\u09B0\u09BE\u09B9\u0995\u09C7\u09B0 \u09A8\u09BE\u09AE',
      'order.payment': '\u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF',
      'order.total': '\u09AE\u09CB\u099F \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3',
      'order.estDelivery': '\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF',
      'order.pending': '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u099F\u09BF\u09AE \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09A4\u09C7 \u09B6\u09C0\u0998\u09CD\u09B0\u0987 \u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09AC\u09C7\u0964',
      'order.continue': '\u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE \u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u09A8',
      'order.noOrder': '\u0995\u09CB\u09A8\u09CB \u09B8\u09BE\u09AE\u09CD\u09AA\u09CD\u09B0\u09A4\u09BF\u0995 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF\u0964',
      'order.backHome': '\u09B9\u09CB\u09AE\u09C7 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
      'order.pageTitle': '\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4',
      'order.pageSub': '\u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964'
    }
  };

  /* ==========================================================
     02. STATE
     ========================================================== */
  var current = 'en';

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    if (saved && LANGUAGES.some(function (l) { return l.code === saved; })) return saved;
    return 'en';
  }

  /* ==========================================================
     03. CORE API
     ========================================================== */
  function t(key, vars) {
    var dict = TRANSLATIONS[current] || {};
    var base = TRANSLATIONS.en || {};
    var value = dict.hasOwnProperty(key) ? dict[key] : (base.hasOwnProperty(key) ? base[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        value = value.split('{' + k + '}').join(vars[k]);
      });
    }
    return value;
  }

  function setLang(lang) {
    if (!LANGUAGES.some(function (l) { return l.code === lang; })) lang = 'en';
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
    apply();
  }

  function getLang() { return current; }

  /* ==========================================================
     04. APPLY — translate every annotated element in the DOM
     ========================================================== */
  function apply() {
    var html = document.documentElement;
    html.setAttribute('lang', current);

    var vars = { year: String(new Date().getFullYear()) };

    var texts = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < texts.length; i++) {
      texts[i].textContent = t(texts[i].getAttribute('data-i18n'), vars);
    }

    var htmls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmls.length; j++) {
      htmls[j].innerHTML = t(htmls[j].getAttribute('data-i18n-html'), vars);
    }

    var phs = document.querySelectorAll('[data-i18n-placeholder]');
    for (var k = 0; k < phs.length; k++) {
      phs[k].setAttribute('placeholder', t(phs[k].getAttribute('data-i18n-placeholder')));
    }

    var arias = document.querySelectorAll('[data-i18n-aria]');
    for (var m = 0; m < arias.length; m++) {
      arias[m].setAttribute('aria-label', t(arias[m].getAttribute('data-i18n-aria')));
    }

    /* Captions used by the lightbox (re-read on open) */
    var caps = document.querySelectorAll('[data-caption-key]');
    for (var c = 0; c < caps.length; c++) {
      caps[c].setAttribute('data-caption', t(caps[c].getAttribute('data-caption-key')));
    }

    updateSwitcher();

    if (window.ST && typeof window.ST.onLangChange === 'function') {
      window.ST.onLangChange(current);
    }
    document.dispatchEvent(new CustomEvent('stwc:langchange', { detail: { lang: current } }));
  }

  /* ==========================================================
     05. LANGUAGE SWITCHER — injected into #langSwitcher
     ========================================================== */
  function langInfo(code) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].code === code) return LANGUAGES[i];
    }
    return LANGUAGES[0];
  }

  function buildSwitcher(container) {
    var cur = langInfo(current);
    container.innerHTML =
      '<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false">' +
        '<span class="lang-flag">' + cur.flag + '</span>' +
        '<span class="lang-label">' + cur.label + '</span>' +
        '<svg class="lang-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<div class="lang-dropdown" role="listbox" aria-label="Language">' +
        LANGUAGES.map(function (l) {
          return '<button class="lang-option' + (l.code === current ? ' active' : '') + '" type="button" role="option" data-lang="' + l.code + '"' +
            (l.code === current ? ' aria-selected="true"' : ' aria-selected="false"') + '>' +
            '<span class="lang-flag">' + l.flag + '</span>' + l.label + '</button>';
        }).join('') +
      '</div>';

    var btn = container.querySelector('.lang-btn');
    var dd = container.querySelector('.lang-dropdown');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      container.classList.toggle('open');
      btn.setAttribute('aria-expanded', container.classList.contains('open') ? 'true' : 'false');
    });

    dd.querySelectorAll('.lang-option').forEach(function (opt) {
      opt.addEventListener('click', function (e) {
        e.stopPropagation();
        var code = opt.getAttribute('data-lang');
        if (code !== current) setLang(code);
        container.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function () {
      container.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function updateSwitcher() {
    var containers = document.querySelectorAll('.lang-switcher');
    for (var i = 0; i < containers.length; i++) {
      if (!containers[i].getAttribute('data-built')) {
        containers[i].setAttribute('data-built', '1');
        buildSwitcher(containers[i]);
      } else {
        var cur = langInfo(current);
        var btn = containers[i].querySelector('.lang-btn');
        if (btn) {
          btn.querySelector('.lang-flag').textContent = cur.flag;
          btn.querySelector('.lang-label').textContent = cur.label;
        }
        var opts = containers[i].querySelectorAll('.lang-option');
        for (var j = 0; j < opts.length; j++) {
          var active = opts[j].getAttribute('data-lang') === current;
          opts[j].classList.toggle('active', active);
          opts[j].setAttribute('aria-selected', active ? 'true' : 'false');
        }
      }
    }
  }

  /* ==========================================================
     06. INIT
     ========================================================== */
  function init() {
    current = detect();
    document.documentElement.setAttribute('lang', current);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', apply);
    } else {
      apply();
    }
  }

  window.STWC_I18N = {
    t: t,
    setLang: setLang,
    getLang: getLang,
    apply: apply,
    LANGUAGES: LANGUAGES
  };

  init();
})(window);
