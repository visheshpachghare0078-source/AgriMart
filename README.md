# AgriMart

AgriMart is a plain HTML, CSS, and vanilla JavaScript agriculture marketplace prototype. Independent agricultural companies supply the listed products, and AgriMart acts as the marketplace connecting those companies with growers. Supabase stores the public catalog, schemes, account state, supplier workflows, marketplace orders, and fulfillment events; a small Node.js server serves the site and proxies general chatbot questions to Google Gemini. Checkout uses sandbox-only payment simulation: no payment processor, carrier, or external refund service is connected.

## Open it locally

1. Open the `agrimart` folder.
2. Start the website and backend from inside `agrimart`:

   ```sh
   node server.js
   ```

   The Supabase publishable key is used in the browser. RLS policies and authenticated database functions control marketplace operations; never add a Supabase service-role key to frontend code. For AI answers, create a Gemini API key in [Google AI Studio](https://aistudio.google.com/api-keys) and set `GEMINI_API_KEY` in the server environment. Keep it private; do not put it in JavaScript or HTML. The default model is `gemini-3.8-flash`, which currently has a free tier with usage limits. Free-tier prompts and responses may be used by Google to improve its products; do not send sensitive information.

3. Visit <http://localhost:8000> in your browser. Stop the server with `Ctrl+C` when finished. Node.js 18 or newer is required.
4. For local email confirmation, add `http://localhost:8000/**` to the Supabase Auth redirect URL allowlist.

Without `GEMINI_API_KEY`, the catalog still loads from Supabase and local chatbot features work, but general AI answers are unavailable. If Supabase cannot be reached, the browser keeps the bundled sample catalog and logs the connection error to the console.

The backend binds to `127.0.0.1` by default and is intended for local development. Do not expose it publicly without adding appropriate user authentication, abuse prevention, and production monitoring.

The database schema is in `supabase/migrations/`; `supabase/seed.sql` contains repeatable sample catalog data. Detailed nested category taxonomy and the demo products' image/description content stay bundled in `js/data.js` for now; core product, supplier, category, and scheme records are read from Supabase.

## Supabase accounts

- The Account page supports email/password sign-up, sign-in, and sign-out using the Supabase JavaScript client. Configure the Supabase Auth email provider and set the Auth **Site URL** to `https://agrimart-wu8r.onrender.com`. Add `https://agrimart-wu8r.onrender.com/**` and `http://localhost:8000/**` to the Auth redirect URL allowlist for production and local testing.
- Apply `supabase/migrations/20261225163500_user_app_state.sql` to create the account-state table and owner-only row-level security policies. Do not disable RLS or add a service-role key to the browser.
- Apply `supabase/migrations/20261225180000_marketplace_workflows.sql` and `supabase/migrations/20261225182000_product_moderation.sql` to enable supplier onboarding, protected listings, sandbox checkout, order history, fulfillment, and admin review. These migrations create the product-image storage bucket and policies as well.
- Apply `supabase/migrations/20261226001500_uploaded_seed_catalog.sql` to add the uploaded crop photos and their sample seed/planting-material listings to the Supabase catalog. Keep the matching files in `assets/images/` when deploying so the image paths stored in Supabase resolve.
- Apply `supabase/migrations/20261226120000_checkout_payment_methods.sql` to store the selected sandbox payment method on each account order. Checkout offers cash on delivery, UPI, credit/debit card, net banking, and a digital wallet as demo-only choices; no payment provider or cash collection is connected.
- To authorize a platform administrator, first create/sign in to the intended account, then add only that account to `public.platform_admins` using the Supabase SQL editor:

  ```sql
  insert into public.platform_admins (user_id)
  select id from auth.users where email = 'admin@example.test'
  on conflict (user_id) do nothing;
  ```

  Replace the example email with the intended administrator account. Do not expose administrator credentials or assign this role to public users. The `pages/admin.html` queues are hidden behind this database role check.
- Signed-in farm profiles, wishlists, carts, and local demo orders sync to the user's account-state row. Persistent marketplace orders and delivery details are stored separately and visible to the buyer, approved suppliers fulfilling an order, and platform administrators. Guest data remains in the current browser.
- When a user signs in for the first time and has no cloud row, the current browser data is imported. If a cloud row already exists, that account's data replaces the browser's account-data keys. Signing out clears those keys from the browser; signing back in reloads the account's cloud data.
- Email confirmation behavior depends on the Supabase Auth email settings. If confirmation is enabled, users must confirm their address before signing in.

## Deploy on Render

1. Create a dedicated Git repository containing only the contents of the `agrimart` folder. Do not publish the parent Projects repository, which contains unrelated projects.
2. In Render, create a **Blueprint** from that repository; Render will read `render.yaml`.
3. Enter your Google AI Studio key when Render prompts for `GEMINI_API_KEY`, then deploy. Render supplies `PORT`; the Blueprint sets `HOST=0.0.0.0`.
4. Open the Render-provided URL and verify the catalog loads. Gemini's free tier has usage limits and may use prompts to improve Google's products; check the current terms and quotas before use.

The Supabase publishable key is intentionally client-visible and is limited to read-only catalog access by RLS. Never add a Supabase service-role key to the repository or Render's public build output.

## Features

### Core marketplace
- **Multi-language switcher (`English`, `हिन्दी`, `मराठी`)** — Switch languages from the top utility bar (`js/i18n.js`). Preference persists in `localStorage["agrimart-lang"]` and updates UI labels, navigation, categories, crops, product card actions, and page headings without reloading.
- **Homepage animated bird background (`js/hero-background.js`)** — Loads pinned Vanta.js and Three.js CDN scripts only when the homepage hero is visible and reduced motion is not requested. The transparent effect uses AgriMart green and amber colors; an existing static hero remains if the libraries cannot load. Internet access is required for the effect.
- **Supabase catalog and accounts (`js/supabase.js`, `js/auth.js`, `supabase/migrations/`)** — Reads active catalog data publicly and uses Supabase Auth for email/password accounts. RLS restricts each account-state row to its owner.
- **AgriMart assistant (`js/chatbot.js`, `server.js`)** — Floating assistant available on every page in English, Hindi, and Marathi. Catalog, cart, and other known AgriMart questions are answered locally; general questions are sent through the Node backend to Google Gemini. Only questions sent for AI answers and their prior AI-chat context are forwarded; marketplace-only lookups stay in the browser.
- **Search & filters (`pages/products.html`)** — Search across products, companies, categories, subcategories, and crops; use browser voice recognition or select a product photo for lightweight visual matching against site-hosted catalog photos. Image matching runs in the browser, does not upload the selected image, and is not AI object recognition. Filter by category, subcategory, supplier company, price range, and special offers; sort by featured, popularity, newest, rating, price, or name.
- **Categories & mega menu** — Browse all categories including the full **Fertilizers & Nutrition** taxonomy and **Exotic & Specialty Farming Products** (marked as awaiting listings).
- **Cart & sandbox checkout (`pages/cart.html`, `pages/checkout.html`)** — Signed-in buyers create database-backed orders using server-side prices and stock checks, then simulate successful or declined payment. Stock is decremented only by a successful sandbox result. Guest checkout remains a browser-only sample flow.
- **Wishlist (`pages/wishlist.html`)** — Save favorite products locally as a guest or sync them to your signed-in account.
- **Order history, fulfillment & resolution (`pages/orders.html`)** — Signed-in buyers view order events and supplier-entered tracking references, search by order number, and submit cancellation/refund requests for admin review. Guest sample orders remain local.
- **Supplier workspace (`pages/seller.html`)** — Apply to join as a company, manage products after approval, upload product images, and advance paid line items through processing, shipped, and delivered states.
- **Marketplace administration (`pages/admin.html`)** — Authorized admins approve/reject supplier applications and product listings and review cancellation/refund requests. Role checks and write operations are enforced by Supabase RPCs and RLS.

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
   - Combines Supabase email/password sign-in with your farm profile, tailored product suggestions, saved stock alerts, synced demo orders, and quick links to wishlist, compare, and crop calendar.

## Demo limitations

- Email/password authentication is provided by Supabase Auth. Passwords are handled by Supabase and are never stored in AgriMart's app-state table.
- The checkout payment choice is sandbox simulation only; no real payment provider or money movement is connected. Do not use real orders or payment details.
- Buy now takes a product directly to checkout. Cash on delivery, UPI, cards, net banking, and digital wallets are selectable demo methods only; a simulated success updates sandbox order status, but never charges money or collects cash.
- Suppliers manually enter fulfillment status and a tracking reference; no carrier integration or delivery verification is connected.
- Cancellation/refund approvals change sandbox order state only. No external refund is issued.
- The 31 crop listings backed by the uploaded images are sample catalog entries. Their prices, stock counts, ratings, and review counts are illustrative and must be replaced with supplier-confirmed details before real sales.
- Guest orders are sample data stored in browser storage. Signed-in marketplace orders and delivery details are stored in Supabase under RLS.
- Supplier applications and product listings remain unpublished until approved by an administrator. New supplier image uploads are limited to JPG, PNG, or WebP up to 5 MB.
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
- `agrimart-orders` (guest demo orders or the current signed-in account's cached orders)
- `agrimart-lang` (selected language: `en`, `hi`, or `mr`)
- `agrimart-chatbot-history` (local chat messages)
