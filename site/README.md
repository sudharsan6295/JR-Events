# JR Events website

A static website with six pages. There's no build step: open `index.html` in a browser, or upload the whole `site` folder to any web host (Netlify, GitHub Pages, cPanel hosting and so on).

## Pages

| File | Page |
|---|---|
| `index.html` | Home: stage hero, services, recent productions, process, booking form |
| `services.html` | Backdrop switcher, sound packages, lighting, stage and seating, extras |
| `events.html` | Tabs for weddings, receptions, corporate and celebrations, each with a typical running order |
| `portfolio.html` | Filterable productions with a detail pop-up |
| `about.html` | Story, crew roles, house rules |
| `contact.html` | Full booking form, contact cards, FAQ |

Shared files: `assets/css/style.css` (all styles) and `assets/js/main.js` (all behaviour).

## Replace before launch

1. **Contact details:** edit `CONFIG` at the top of `assets/js/main.js` (WhatsApp number, phone, email). Every page picks them up from there.
2. **Office hours:** "Mon–Sat, 9am–8pm" appears in each page footer and on the contact page.
3. **Portfolio:** the 12 productions in `PRODUCTIONS` in `main.js` are samples. Replace them with real events. To use a photo instead of the drawn poster art, change that entry's `art` to return
   `<image href="assets/img/your-photo.jpg" width="340" height="520" preserveAspectRatio="xMidYMid slice"/>`.
4. **Our story:** the paragraph on `about.html` is marked with a comment. Rewrite it in your own words.
5. **FAQ answers and sound package sizes:** check that they match how you actually work.

## How the booking forms work

The forms don't need a server. When a visitor presses "Send on WhatsApp", their answers open in WhatsApp as a ready-to-send message to your number. If you'd rather receive emails, connect the forms to a form service (for example Formspree or Netlify Forms).

## Notes

- Fonts (Rozha One and Figtree) load from Google Fonts.
- Animations are switched off for visitors who set "reduce motion" on their device.
