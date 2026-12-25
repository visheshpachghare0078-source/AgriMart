# AgriMart

AgriMart is a plain HTML, CSS, and vanilla JavaScript agriculture marketplace demo. Independent agricultural companies supply the listed products, and AgriMart acts as the marketplace connecting those companies with growers. Supabase stores the public catalog and schemes; a small Node.js server serves the site and proxies general chatbot questions to Google Gemini. There is no authentication, payment processing, shipment tracking, or external alert delivery. Cart and other browser-only demo state remain in `localStorage`.

## Open it locally

1. Open the `agrimart` folder.
2. Start the website and backend from inside `agrimart`:

   ```sh
   node server.js
   ```

   The Supabase publishable key is used in the browser with read-only row-level security policies. Do not add a Supabase service-role key to frontend code. For AI answers, create a Gemini API key in [Google AI Studio](https://aistudio.google.com/api-keys) and set `GEMINI_API_KEY` in the server environment. Keep it private; do not put it in JavaScript or HTML. The default model is `gemini-3.8-flash`, which currently has a free tier with usage limits. Free-tier prompts and responses may be used by Google to improve its products; do not send sensitive information.

3. Visit <http://localhost:8000> in your browser. Stop the server with `Ctrl+C` when finished. Node.js 18 or newer is required.

Without `GEMINI_API_KEY`, the catalog still loads from Supabase and local chatbot features work, but general AI answers are unavailable. If Supabase cannot be reached, the browser keeps the bundled sample catalog and logs the connection error to the console.

The backend binds to `127.0.0.1` by default and is intended for local development. Do not expose it publicly without adding appropriate user authentication, abuse prevention, and production monitoring.

The database schema is in `supabase/migrations/`; `supabase/seed.sql` contains repeatable sample catalog data. Detailed nested category taxonomy and the demo products' image/description content stay bundled in `js/data.js` for now; core product, supplier, category, and scheme records are read from Supabase.

## Deploy on Render

1. Create a dedicated Git repository containing only the contents of the `agrimart` folder. Do not publish the parent Projects repository, which contains unrelated projects.
2. In Render, create a **Blueprint** from that repository; Render will read `render.yaml`.
3. Enter your Google AI Studio key when Render prompts for `GEMINI_API_KEY`, then deploy. Render supplies `PORT`; the Blueprint sets `HOST=0.0.0.0`.
4. Open the Render-provided URL and verify the catalog loads. Gemini's free tier has usage limits and may use prompts to improve Google's products; check the current terms and quotas before use.

The Supabase publishable key is intentionally client-visible and is limited to read-only catalog access by RLS. Never add a Supabase service-role key to the repository or Render's public build output.

## Features

### Core marketplace
- **Multi-language switcher (`English`, `हिन्दी`, `मराठी`)** — Switch languages from the top utility bar (`js/i18n.js`). Preference persists in `localStorage["agrimart-lang"]` and updates UI labels, navigation, categories, crops, product card actions, and page headings without reloading.
- **Supabase catalog (`js/supabase.js`, `supabase/migrations/`)** — Reads active categories, companies, products, and schemes from Supabase. Public access is read-only and protected by RLS; carts, profiles, and demo orders are not stored there.
- **AgriMart assistant (`js/chatbot.js`, `server.js`)** — Floating assistant available on every page in English, Hindi, and Marathi. Catalog, cart, and other known AgriMart questions are answered locally; general questions are sent through the Node backend to Google Gemini. Only questions sent for AI answers and their prior AI-chat context are forwarded; marketplace-only lookups stay in the browser.
- **Search & filters (`pages/products.html`)** — Search across products, companies, categories, subcategories, and crops; filter by category, subcategory, supplier company, price range, and special offers; sort by featured, popularity, newest, rating, price, or name.
- **Categories & mega menu** — Browse all categories including the full **Fertilizers & Nutrition** taxonomy and **Exotic & Specialty Farming Products** (marked as awaiting listings).
- **Cart & demo checkout (`pages/cart.html`, `pages/checkout.html`)** — Add/update/remove cart items and place local sample orders (`AGR-...`).
- **Wishlist (`pages/wishlist.html`)** — Save favorite products locally in your browser.
- **Order history & lookup (`pages/orders.html`)** — View recent local demo orders and search by demo Order ID.

### Grower-focused features
1. **Product comparison (`pages/compare.html`)**
   - Select up to **4 products** using **+ Compare** on product cards, product details, or the dropdown on the compare page.
   - A floating bottom compare bar tracks selected items across pages and opens the side-by-side table showing price/discount, supplier link, category, rating, stock status, summary, and actions.
2. **Supplier pages (`pages/supplier.html`)**
   - Browse the full directory of marketplace companies at `pages/supplier.html`, or open any supplier profile at `pages/supplier.html?id=<companyId>` to view company details (sample demo metadata), listing count, average rating, categories, and all its products.
3. **Farm profile & tailored suggestions (`pages/account.html`)**
   - Save your **location**, **growing region**, **farm size** (acres/hectares), and **crops grown** in `localStorage`.
   - Suggestions appear both on the Account dashboard and in a **Recommended for your farm** section on the homepage.
4. **Crop calendar (`pages/crop-calendar.html`)**
   - Select a crop and region (pre-filled from your saved farm profile when available) to view sample seasonal growing stages and jump to relevant supply categories.
   - Clearly labeled as **demo sample calendar data** — always confirm timing with local agricultural extension guidance.
5. **In-app stock alerts**
   - Save an alert on any out-of-stock product using **Notify me**.
   - Use the **Demo stock simulator** on any product details page to toggle stock locally between out-of-stock and available to test the **in-app restock alert banner**.
   - Browser-only demo: no email, SMS, or push alerts are sent outside this browser.
6. **Product reviews & Q&A (`pages/product-details.html`)**
   - Tabbed **Reviews** and **Questions & Answers** section displaying clearly marked sample entries alongside front-end demo submission forms.
   - Submitted reviews and questions are stored locally in this browser only and are not sent to any supplier or server.
7. **Enhanced account & orders dashboard (`pages/account.html`)**
   - Combines the demo-only account notice with your saved farm profile, tailored product suggestions, saved stock alerts, recent local demo orders, and quick links to wishlist, compare, and crop calendar.

## Demo limitations

- Accounts/login are not connected; no passwords or personal credentials are collected.
- Checkout does not process payments or arrange shipping; delivery form details are not saved.
- Order lookup checks local browser demo orders only (`localStorage["agrimart-orders"]`).
- Stock alerts are strictly **in-app browser notifications** powered by local demo state.
- Crop calendar tasks, supplier bios/regions, and initial product reviews/Q&A are sample demo data.
- Newsletter sign-up displays a confirmation message without sending or storing email addresses.
- The AI assistant requires a valid `GEMINI_API_KEY`; do not share the key or expose it in browser code.

## `localStorage` keys used

- `agrimart-cart`
- `agrimart-wishlist`
- `agrimart-compare`
- `agrimart-farm-profile`
- `agrimart-stock-alerts`
- `agrimart-stock-overrides` (demo stock simulator)
- `agrimart-product-reviews` (user-submitted demo reviews)
- `agrimart-product-questions` (user-submitted demo questions)
- `agrimart-orders` (local demo orders)
- `agrimart-lang` (selected language: `en`, `hi`, or `mr`)
- `agrimart-chatbot-history` (local chat messages)
