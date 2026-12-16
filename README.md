# GoaNJ Christmas Ball 2026 – Event Guide

A one-page, phone-first event guide for the GoaNJ Christmas Ball (Saturday, December 19, 2026).
Guests reach it by scanning the QR code on the table placards.

- Single scrolling page with a menu pinned to the top (Program, Drinks, Menu, Raffle, Photos, Sponsors)
- Plain HTML/CSS/JS, no build step, no dependencies (fonts load from Google Fonts)
- Hosted on GitHub Pages

## Files

```
index.html              the whole guide page
photos.html             guest photo upload page (opened from the Photos section)
photos-apps-script.gs   Google Apps Script that saves uploaded photos to a Drive folder
PHOTOS-SETUP.md         step-by-step setup for the photo upload
feedback-apps-script.gs Google Apps Script that saves anonymous feedback to a Google Sheet
FEEDBACK-SETUP.md       step-by-step setup for the feedback card
goanj-logo.png          official GoaNJ logo (header, menu bar, browser tab icon)
ornaments.webp          garland image at the top of the guide
sponsor-*.webp          sponsor logos
```

## Editing content

Open `index.html`.

- **Program times, drinks, menu courses:** in the `<script>` at the bottom, between
  `// ===== EDIT EVENT CONTENT HERE =====` and `// ===== END OF EDITABLE CONTENT =====`.
  Program times shown as `"TBA"` display a "Time TBA" tag.
- **Raffle prizes, novelties, sponsors:** search for `to be announced` and replace the text.
- **Photo upload:** see `PHOTOS-SETUP.md`. The only setting is `UPLOAD_URL` at the top of `photos.html`.
- **Feedback:** see `FEEDBACK-SETUP.md`. The only setting is `FEEDBACK_URL` in the `EDIT EVENT CONTENT HERE` block of `index.html`.
- **Payments:** Venmo button links to `https://venmo.com/u/GOANJ8`; the Zelle button copies
  `Goanjcommittee@gmail.com`.

Preview locally by opening `index.html` in a browser (use the browser's phone/responsive view).

## Publishing on GitHub Pages

1. Create a repository (ideally under a GoaNJ GitHub organization, e.g. `goanj/xmas-guide`).
2. From this folder:
   ```
   git init
   git add .
   git commit -m "Christmas Ball 2026 guide"
   git branch -M main
   git remote add origin https://github.com/<org>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
4. The site appears at `https://<org>.github.io/<repo>/` within a minute or two.

## The QR code

Point the printed QR code at an address GoaNJ controls, not at GitHub directly:

- `https://www.goanj.com/xmas-QR` → set up as a 301 redirect in Wix to the GitHub Pages URL, **or**
- `guide.goanj.com` → a CNAME DNS record to `<org>.github.io`, plus the custom domain set in
  Settings → Pages.

Then next year you only change the page (or the redirect); the placards never need reprinting.

## Before the event

- Fill in program times, menu, raffle prizes, novelties, sponsors and the photo/feedback links.
- Test by scanning the placard with an iPhone and an Android phone, on cellular data.
