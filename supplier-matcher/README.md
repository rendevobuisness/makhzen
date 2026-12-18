# MAKHZEN Supplier Matcher — Food Edition

A free, mobile-first procurement workspace for food shops, restaurants, cafés, bakeries and wholesalers in Algeria.

## Open the app
After GitHub Pages is enabled for this repository, open:
https://rendevobuisness.github.io/makhzen/supplier-matcher/

## MVP features
- Product catalogue with unit, category and specifications.
- Supplier directory with contact, location and delivery notes.
- Dated price offers with packaging, stock status, delivery and minimum order.
- Supplier comparison for the same catalogue product.
- Customer quotation / internal purchase-order calculator in DZD.
- JSON export/import for moving data between devices.
- AI prompt to structure supplier/customer messages in French, Arabic or Darja.

## Honest limitations
- Local-first prototype: records stay in the current browser. No cloud sync or shared multi-user database.
- It does not scrape suppliers, verify live prices, send WhatsApp messages or place orders.
- The comparison only groups offers attached to the same product record. A human must still verify exact pack size, brand, grade, origin, unit, delivery and minimum order.
- Stock is only as reliable as the supplier's last confirmation.
- No payment processing or customer account system.

## Publish
In GitHub: Settings → Pages → Deploy from a branch → main → /(root). The existing repository root is preserved; this app is in its own folder.

## Pilot plan
1. Choose one tight category (e.g. flour, oil, sugar and packaging for bakeries).
2. Ask 3 suppliers for permission to record their prices and terms.
3. Ask 2–3 businesses to test one real shopping list.
4. Confirm every price and stock status directly before sharing comparisons.
5. Measure time saved, quote accuracy and whether the business will pay for repeat work.

## Data and privacy
The app stores data in browser localStorage. Export backups regularly. Do not enter sensitive personal data or share supplier contacts without permission. A future shared database requires authentication, access controls and adult-supervised account/payment arrangements for founders under 18.
