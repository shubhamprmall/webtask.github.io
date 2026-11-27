ZAFNIRA — GITHUB JSON PRICE MANAGEMENT
======================================

WHAT CHANGED
------------
- The storefront (index.html + script.js) reads shared prices from prices.json.
- price-manager.html is an offline/local editing tool. It does NOT write to GitHub.
- The manager can import a previous prices.json and export a new prices.json.
- Customers on all devices see the same prices only after the new prices.json is committed to the GitHub repository and GitHub Pages has deployed it.
- No Supabase account or database is required for this workflow.

GITHUB REPOSITORY LAYOUT
------------------------
Keep these files in the same published folder:
  index.html
  script.js
  styles.css
  prices.json
  assets/...

Keep price-manager.html on your own computer if you want it private. Do not upload it to the public GitHub Pages repository. If it is already uploaded, delete it from the repository after downloading/saving your private copy.

HOW TO CHANGE LIVE PRICES
-------------------------
1. Open price-manager.html on your computer.
2. Change any product pack price and/or the price note.
3. Click Export prices.json. The browser downloads a file named prices.json.
4. Open your GitHub repository and find the existing prices.json beside index.html.
5. Replace its full contents with the downloaded file, or upload the new file with the exact name prices.json to the same folder (confirm replacement if prompted).
6. Commit changes to the main branch.
7. Wait for GitHub Pages deployment to finish, then open/refresh your website.

HOW TO CONTINUE EDITING LATER
-----------------------------
Open price-manager.html, click Import prices.json, and choose the latest prices.json from your computer/repository. Edit and export again.

IMPORTANT
---------
- Saving inside the Price Manager alone does not publish changes.
- The JSON file must be committed to GitHub for all visitors/devices to receive the updated prices.
- Do not rename prices.json and do not put it in a different folder from index.html/script.js unless you also change the fetch path in script.js.
- The storefront has built-in fallback prices if prices.json cannot be fetched. Check that prices.json is committed and deployed if old prices appear.
- This workflow is manual publishing, not instant database sync. It is simple and free with GitHub Pages.
