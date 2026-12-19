# JR Events website

A static website: plain HTML, CSS and JavaScript with no build step and no server code. Open `index.html` in a browser to preview it, or upload the whole `site` folder to any web host.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: stage hero, services, recent productions, process, booking form |
| `services.html` | Backdrop switcher, sound packages, lighting, stage and seating, extras |
| `events.html` | Tabs for weddings, receptions, corporate and celebrations, each with a typical running order |
| `portfolio.html` | Filterable productions with a detail pop-up |
| `about.html` | Story, crew roles, house rules |
| `contact.html` | Full booking form, contact cards, FAQ |
| `privacy.html` | Privacy notice (**draft, needs legal review**) |
| `404.html` | Page-not-found screen |

## Files

| Path | What it is |
|---|---|
| `assets/css/style.css` | All styles, including the self-hosted font definitions |
| `assets/js/main.js` | All behaviour. Business details live in `CONFIG` at the top |
| `assets/js/restore-fields.js` | Only used when the site is previewed as a Claude artifact. Safe to delete, with its `<script>` tag in `index.html` and `contact.html`, once that preview is no longer needed |
| `assets/fonts/` | Syne and Manrope (SIL Open Font License, see `FONTS-LICENSE.txt`) |
| `assets/img/` | Favicon, app icons and the share image (`og-image.png`, 1200×630) |
| `site.webmanifest` | App name, colours and icons for "Add to home screen" |
| `robots.txt`, `sitemap.xml` | For search engines |
| `_headers` | Security and caching headers for Netlify or Cloudflare Pages |
| `.htaccess` | The same for Apache hosts (Hostinger, GoDaddy and most shared hosting), plus the 404 page and HTTPS redirect |

## Before launch

Everything below is a placeholder until the client sends the real details.

1. **Contact details and hours:** edit `CONFIG` at the top of `assets/js/main.js`: WhatsApp number (country code and number, digits only), phone, email and office hours. Every page picks them up from there.
2. **Domain:** replace `https://www.jrevents.example` with the real address (for example `https://www.jrevents.in`) in every `.html` file, `robots.txt` and `sitemap.xml`. One find-and-replace across the `site` folder does it.
3. **Search listing:** in `index.html`, update the structured data block (marked with a comment above `</head>`): phone, email, opening hours and `areaServed`. Add the city and address if the business wants them shown in Google.
4. **Portfolio:** the 12 productions in `PRODUCTIONS` in `main.js` are samples and are labelled as such on the site. Replace them with real events. To use a photo instead of the drawn poster art, change that entry's `art` to return
   `<image href="assets/img/your-photo.jpg" width="340" height="520" preserveAspectRatio="xMidYMid slice"/>`.
   Use JPG or WebP photos about 700×1060 px and under 200 KB each.
5. **Our story:** the paragraph on `about.html` is marked with a comment. Rewrite it in the client's words.
6. **FAQ answers and sound package sizes:** check that they match how the business actually works.
7. **Privacy notice:** `privacy.html` is a draft. A lawyer must review it and fill in the lines marked "To confirm". Then remove the draft banner and the `noindex` tag.
8. **Share image:** `assets/img/og-image.png` shows the home headline. Swap it for a real event photo with the logo if preferred (keep 1200×630).

## Hosting

- **Vercel:** import the GitHub repository and set **Root Directory** to `site` (framework preset: Other, no build command). `vercel.json` sets the security and caching headers, Vercel serves `404.html` for missing pages, and `.vercelignore` leaves out the Netlify/Apache files and this README.
- **Netlify or Cloudflare Pages:** drag in the `site` folder. `_headers` is applied automatically, `404.html` is served for missing pages, and text files are compressed.
- **Apache shared hosting:** upload the contents of `site` to `public_html`. `.htaccess` sets the headers, 404 page, HTTPS redirect and compression. Turn on the free SSL certificate in the host's panel first.
- **After going live:**
  - Check the headers at securityheaders.com.
  - Submit `sitemap.xml` in Google Search Console.
  - If the domain sends email, set up SPF, DKIM and DMARC records with the email provider.

The security policy only allows files from the site itself. If you later add an outside service (analytics, a form service, embedded maps or videos), add its address to the `Content-Security-Policy` line in `vercel.json`, `_headers` and `.htaccess`, or the browser will block it.

## How the booking forms work

The forms don't need a server. When a visitor presses "Send on WhatsApp", their answers open in WhatsApp as a ready-to-send message to the business number. Nothing is stored on the website. To receive emails instead, connect the forms to a form service such as Formspree or Netlify Forms, and update the privacy notice.

## Analytics

No tracking is installed. `main.js` has a `track()` hook that reports "Booking form sent", "WhatsApp tap", "Call tap" and "Email tap" (page and occasion only, no personal details). The events start flowing as soon as an analytics script is added: Plausible (`window.plausible`) or Google Tag Manager (`window.dataLayer`). Adding one means updating the privacy notice and the security policy. Google Analytics also needs a cookie consent banner.

## Editing the header or footer

The header and footer are repeated in every page. Edit them in `index.html` only, then run this from the project folder (one level above `site`):

```
node tools/sync-partials.mjs
```

It copies them to every page, keeping each page's highlighted menu item. `node tools/sync-partials.mjs --check` lists pages that have drifted, without changing anything.

## Accessibility and motion

- Every page has a skip link, visible keyboard focus and properly ordered headings.
- Animations are switched off for visitors who set "reduce motion" on their device.
- Without JavaScript, contact links fall back to the contact page.
