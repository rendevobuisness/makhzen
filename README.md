# Makhzen — storage marketplace (Algeria)

A responsive French/Arabic marketplace frontend for connecting people who need storage with owners of unused garages, rooms and commercial spaces.

## Files
- `index.html`: public marketplace and owner submission form.
- `styles.css`: responsive design.
- `app.js`: bilingual interface and API integration.
- `backend/Code.gs`: Google Apps Script backend with pending submissions, approved public listings and moderation.
- `admin.html`: moderation screen. Keep its admin token private.

## Current status
The website code is committed, but **the live backend is not configured**. The public page does not pretend that a form submission succeeded when the API URL is blank. Listings are not real until submitted, checked and approved. Do not announce live availability until the end-to-end test is successful.

## Free setup
1. Open https://script.google.com/ and create a project.
2. Copy `backend/Code.gs` into the editor.
3. Run `setupMakhzen` once and approve permissions. This creates a private Google Sheet.
4. In Apps Script → Project Settings → Script Properties, add `ADMIN_TOKEN` with a long random secret. `SHEET_ID` is set by the setup function.
5. Deploy → New deployment → Web app. Execute as **Me**; access **Anyone**. Copy the URL ending in `/exec`.
6. Put that URL into `CONFIG.apiUrl` in `app.js` and `API` in `admin.html`. Never put the admin token in the public code.
7. Enable GitHub Pages: repository Settings → Pages → Deploy from branch → `main` → `/ (root)`.

## Test before launch
From the actual GitHub Pages URL, submit a test listing. Check that it appears as pending in the private Sheet. Open `admin.html`, enter the admin token, approve the test listing, then confirm it appears on the public page. Delete the test record afterwards.

Apps Script cross-origin/redirect behavior can vary by browser. If the browser blocks requests, the form is not live; use a Google Form linked to the private Sheet as a free fallback or add a compatible relay. Never claim successful submission until tested from a second device/browser.

## Trust and safety
- Public listings are hidden until manually approved.
- Public listing responses do not expose owner phone numbers.
- Verify the submitter's authority and inspect each space before approval.
- Do not collect ID documents or sensitive information in this MVP.
- Users should visit, verify ownership/authorization, and agree in writing before storage.
- Makhzen does not own spaces, hold goods or deposits, insure items, or guarantee listings.
- Publish clear prohibited-items rules before launch. Adult oversight is required for rental contracts, payments and commissions.
- No payment processing is included.

## Hosting
GitHub Pages + Google Apps Script + Google Sheets. No paid APIs or subscriptions are required for this MVP.
