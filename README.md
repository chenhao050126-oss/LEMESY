# LEMESY Website (lemesy.com)

16-page static B2B site for Fujian Lemesy Electronics Co., Ltd.
Plain HTML/CSS/JS — no build step, no PHP, no database.

## Deployment

- Host: Vercel project `novaris-image-match-site`
- Domain: `https://lemesy.com`
- Deploy from this folder: `vercel deploy --prod --token <TOKEN>`
- Repo: `chenhao050126-oss/LEMESY` (branch `main`)
- Previous designs kept on branches: `backup-single-page` (single page), and the 13-page build lives in git history before commit `83c0bec`

## Structure

```
index.html          Home (factory hero + capability strip + categories)
products.html       Six product categories
chairs.html         Massage Chairs
cushions.html       Massage Cushions
pillows.html        Massage Pillows
compression.html    Air Compression
foot.html           Foot Massagers
mats.html           Massage Mattresses
factory.html        Factory
oem-odm.html        OEM & ODM
quality.html        Quality & certifications
exhibitions.html    Exhibitions contact
about.html          Company & team
contact.html        Inquiry form
privacy.html        Privacy policy
terms.html          Terms of use
404.html            Custom not-found page
assets/style.css    All styles (Manrope via Google Fonts)
assets/main.js      Menu toggle + product prefill + inquiry submit
```

## Inquiry form

Submits to FormSubmit (`https://formsubmit.co/ajax/cynthiasu@lemesy.com`), which is
activated and delivers to the inbox. No-JS fallback posts to the same endpoint.
The original PHP endpoint (`api/inquiry.php`) from the supplied package was removed
because this site is hosted on Vercel, which does not run PHP.

To change the receiving address: edit `assets/main.js` (fetch URL) and the
`action` attribute in `contact.html`.

## Known content gaps (need real material from LEMESY)

1. **Product images** — the five category images are 117–134 px wide and are upscaled
   roughly 2.6–3× when displayed. Replace with originals at ≥704 px wide.
2. **Massage Mattresses** — no product photo exists yet; the card uses an abstract CSS
   graphic. Needs a real photo.
3. **Capability numbers** — factory area, headcount, production lines and annual output
   were unverified placeholders from the design reference and have been replaced with
   qualitative statements. Add real figures once confirmed.
4. **Certificates** — `assets/certificates.webp` is a graphic. The quality page states
   that documents are available on request; replace with real certificate scans if
   they may be published.
5. **Privacy & Terms** — drafted generically; review against the actual operating
   entity and data practices before relying on them.

## Editing

Each page carries its own header and footer markup — update them together when changing
navigation. Pages are single-line HTML but readable in any editor; keep the existing
class names so `assets/style.css` continues to apply.
