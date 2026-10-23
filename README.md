# LEMESY B2B Website (lemesy.com)

Multi-page static B2B site for Fujian Lemesy Electronics Co., Ltd.
No build step, no dependencies — plain HTML/CSS/JS.

## Live deployment

- Repo: `chenhao050126-oss/LEMESY` (branch `main`)
- Host: Vercel project `novaris-image-match-site`, auto-deploys on push to `main`
- Domain: `https://lemesy.com` (DNS at DNSPod: A `@` → 76.76.21.21, CNAME `www` → cname.vercel-dns.com)
- Previous single-page version is preserved on branch `backup-single-page`

Any push to `main` goes live in roughly 30–90 seconds.

## Structure

```
index.html                 home
products.html              5 product categories
products/*.html            category detail pages
solutions.html             buyer types
oem-odm.html               three collaboration levels
manufacturing.html         process + facility
quality.html               quality control + certifications
cases.html                 representative project scenarios
resources.html             buyer FAQ
about.html                 company
contact.html               RFQ form
404.html                   not-found page
assets/style.css           all styling
assets/site.js             nav, product prefill, form delivery
assets/logo.png            company logo (real trademark)
assets/images/*.webp       product photos
assets/images/factory.jpg  facility photo (Ningde, Fujian)
```

## Inquiry form

`contact.html` posts to FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/cynthiasu@lemesy.com`),
which is already activated. Submissions arrive by email at `cynthiasu@lemesy.com`; no visitor-side
email client is required. Free tier limit is 250 submissions/month.

To switch providers, edit the fetch URL in `assets/site.js` (Web3Forms / Formspree / your own CRM).

## Editing content

- Contact details: `contact.html` (sidebar list) and the footer block in every page.
- Certifications: `quality.html`, `.certs` block.
- Product cards: `index.html` + `products.html`; detail pages live in `products/`.
- Adding a category: copy a page in `products/`, swap the image and copy, then add a card to
  `products.html` and `index.html`, and list it in `sitemap.xml`.

## Content status

- Company name, address, phone, email and certifications (CE / RoHS / ISO 9001 / LVD / EMC) are
  the real details supplied by LEMESY.
- Product photos are LEMESY product images.
- `cases.html` and the "Product Development Examples" block describe representative program
  structures, not verified customer references. Replace with real cases when available.
- MOQ, specifications and lead times are intentionally not stated on the site; they are quoted
  per project.
