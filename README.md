# ST Wonderful Collection — Official Website

Premium fashion accessories store website for **ST Wonderful Collection**, located at **Kakoli Complex Road, Sherpur, Bangladesh**.

Built with **pure HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build tools, no e-commerce backend. Orders are handled directly through **WhatsApp** and **Facebook Messenger**.

## Features

- Premium luxury design with custom SVG product/gallery artwork (no stock photos)
- Fully responsive — phones, tablets and desktops
- Product catalog with **9 categories** and **27 products**, all loaded from one JS data file
- Live search (supports `?search=` query links) and category filtering (`?category=` links)
- One-tap **Order via WhatsApp** with a pre-filled product message
- Messenger, Facebook, Instagram and YouTube links
- Gallery page with masonry layout + lightbox
- FAQ, testimonials, stats counters, scroll-reveal animations and more
- SEO-ready: meta descriptions, Open Graph and Twitter Card tags on every page

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Home — hero, categories, featured products, stats, testimonials, CTA |
| `products.html` | Full catalog with search/filter bar |
| `gallery.html` | Store lifestyle gallery with lightbox |
| `about.html` | Story, values and why-choose-us |
| `contact.html` | Contact cards, WhatsApp contact form, embedded map |
| `404.html` | Friendly not-found page |

## Project Structure

```
st-wonderful-collection/
├── index.html
├── products.html
├── gallery.html
├── about.html
├── contact.html
├── 404.html
├── css/
│   ├── style.css          # all component styles
│   ├── animations.css     # keyframes, reveals, reduced-motion support
│   └── responsive.css     # breakpoints: 1200 / 1024 / 992 / 768 / 560 / 400
├── js/
│   ├── main.js            # config, product data, header/menu, WhatsApp links, lightbox, contact form
│   ├── search.js          # live search + ?search= query support
│   ├── filter.js          # category chips + ?category= query support
│   └── animation.js       # scroll-reveal + animated counters
├── images/
│   ├── products/          # 18 generated product SVGs
│   ├── gallery/           # 6 generated gallery SVGs
│   ├── hero-bg.svg
│   └── og-cover.svg
├── icons/                 # logo, WhatsApp, Messenger, social icons
└── fonts/                 # notes for self-hosting fonts (optional)
```

## Getting Started

No build step needed — just open `index.html` in a browser, or serve the folder with any static server:

```powershell
# PowerShell (local preview)
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Hosting

The site is 100% static. Upload the whole folder to any shared hosting cPanel (public_html), Netlify, Vercel, or GitHub Pages and it will work as-is.

## Before Going Live — Replace Placeholders

Search the entire project for these and replace with real details:

1. **WhatsApp number** — `8801XXXXXXXXX` (used in `js/main.js` CONFIG and every `wa.me` link / `data-whatsapp-generic` element). Use full international format, digits only, no `+`.
2. **Messenger / social handles** — `STWonderfulCollection` (Messenger `m.me` links, Facebook, Instagram, YouTube).
3. **Phone** — `+880 1XXX-XXXXXX` (footer and contact page `tel:` links).
4. **Email** — `contact@stwonderfulcollection.com`.
5. **Domain / OG URLs** — `https://stwonderfulcollection.com` in the Open Graph `og:url` tags.
6. **Map embed** — the Google Map iframe in `contact.html` is a generic Sherpur search embed; replace with the exact store location embed from Google Maps (Share → Embed a map).

The placeholders make all links work out of the box with dummy contact info, so the site is fully browsable before customization.

## Managing Products

All products live in one place: the `PRODUCTS` array in `js/main.js`.

```js
{
  id: 'new-1',
  name: "Classic Leather Strap Watch",
  category: "Watches",
  price: "\u09F3 1,250",   // ৳ 1,250 in BDT
  oldPrice: "\u09F3 1,600", // optional — omit for no strikethrough
  rating: 4.5,
  badges: ['new', 'featured'], // 'new' and/or 'featured' — optional
  image: "images/products/watches-1.svg",
  description: "Short one-line product description."
}
```

To add a product: copy an entry, give it a unique string `id`, and add a matching SVG to `images/products/`. To change a price, edit the `price` field (BDT). The homepage "Featured" and "New Arrivals" sections pick products from this same array automatically.

> Note: prices are stored as formatted strings like `"\u09F3 1,250"` (the `\u09F3` escape renders as the ৳ taka symbol).

## License

All code is original. Product images are generated SVG illustrations owned by the project. Free to use for ST Wonderful Collection.
