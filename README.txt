ZAFNIRA WEBSITE — QUICK SETUP

1. Extract this ZIP file.
2. Keep index.html, styles.css, script.js and the assets folder together.
3. Open index.html in Chrome to preview the website.
4. Before publishing, open script.js and replace:
   const ORDER_EMAIL = "your-email@example.com";
   with the email address where you want to receive order emails.
5. Edit the sample prices in the products array in script.js.
6. WhatsApp orders are directed to +91 9595852289 (already configured).
6. Offer logic: each 1kg pack displays and includes a 100g FREE promotional bonus.
   This bonus is informational; it is not added as a separately priced cart line.

ORDER EMAIL BEHAVIOUR
The checkout opens WhatsApp chat to +91 9595852289 with the full order message pre-filled,
and also opens a pre-filled email using the visitor's mail app. The customer must press Send
in WhatsApp and in the email app. A static HTML/CSS/JS website cannot silently send either message.
Replace ORDER_EMAIL in script.js with your actual email address before publishing.

IMPORTANT
All prices are DEMO / PLACEHOLDER prices in INR. Confirm actual prices, GST, shipping,
product weights, ingredients, FSSAI/business details and delivery terms before going live.
The product catalogue is editable in script.js.

PRODUCT IMAGE GALLERIES
Each product card now has a 4-photo carousel with previous/next arrows and image dots.
The starter image URLs are stock spice photography and are shared across products as placeholders.
For accurate branded listings, replace each product's gallery URL array in script.js with 4–6 real photos
of that exact ZAFNIRA product/pack (front, back, close-up, ingredients/use, pack sizes).

LATEST UPDATE
- Click a product image to open a full-screen gallery.
- Browse images using previous/next arrows, thumbnail strip, keyboard arrows, or swipe on touch screens.
- Checkout now has two separate buttons: Prepare order email and Order on WhatsApp.
- Email button uses ORDER_EMAIL in script.js; WhatsApp button uses +91 9595852289.
- Customer must press Send in the selected app to submit the order.


LATEST ASSET UPDATE
- Footer background changed to white, with dark readable footer text.
- Product gallery image references now point to local files in the assets folder.
- Four locally stored SVG spice illustrations are included as starter visuals.
- Replace these starter illustrations with final ZAFNIRA product photographs when available.

PRICE MANAGEMENT
----------------
Open price-manager.html in the same browser/domain as the storefront to maintain prices.
Edit all pack sizes (50g, 100g, 250g, 500g, 1kg) and the “Inclusive of listed price” note,
then click Save prices. The 50g price automatically controls the bold “₹xx / 50g onwards”
line. Saved values update product dropdowns, cart totals and order totals on the storefront.

Price settings are stored in this browser's local storage. They do not automatically sync
between different browsers/devices or different visitors. For shared live pricing, connect
the site to a backend/database or ecommerce platform.
