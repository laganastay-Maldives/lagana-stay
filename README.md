# Lagana Maldives Thoddoo

Website for Lagana Maldives Thoddoo, a family-run guesthouse on Thoddoo, Maldives.

© 2026 Mohamed Rashid. All rights reserved. This design and code may not be copied, reused or modified without written permission.

## Pages
- `index.html`: home (rooms, booking form, gallery, FAQ)
- `experiences.html`: things to do, with detail pop-ups
- `thoddoo.html`: island guide, attractions, getting here
- `404.html`: page-not-found

## Where to edit
- **Phone, WhatsApp, email, Instagram, Facebook, designer email:** the `CONTACT` block at the top of `assets/js/site.js`
- **Experiences and attractions text and photos (no prices on the website):** the `XP` and `ATTR` lists in `assets/js/site.js`
- **Translations (7 languages):** `assets/js/i18n.js`
- **Styles:** `assets/css/site.css` (all screens; phone rules are at the end)
- **Guest reviews:** replace the `[Paste a real guest review]` placeholders in `index.html` (the section stays hidden until real reviews are added)

## After any change to a page or translation
Run `node tools/build.js`. It rebuilds the language pages (`ru.html`, `ru-experiences.html` and so on) and `sitemap.xml`. Do not edit those files by hand.

## Security
- Every page carries a Content-Security-Policy: only this site's own scripts and fonts may run, and the booking form may only send to formsubmit.co.
- In GitHub: Settings > Pages > keep "Enforce HTTPS" on.
