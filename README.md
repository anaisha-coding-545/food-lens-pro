# FoodLens – Smart Food Analyzer (v2.0 Pro)

**Know What You Eat!** Discover what's good and what's not about your favourite food products.

FoodLens is an interactive, responsive web application designed to help grocery shoppers and health-conscious consumers instantly evaluate packaged snacks, biscuits, chips, chocolates, juices, instant noodles, cereals, and more.

---

## 🌟 What's New in v2.0 Pro

### 1. ⚔️ Food Duel (Side-by-Side Product Battle)
- Compare any two packaged food items head-to-head (e.g. *Potato Crisps vs Air-Popped Popcorn*, *Masala Noodles vs Greek Yogurt*).
- Displays a **Winner Badge**, side-by-side Health Score, Nutri-Score, calorie differences, sugar, salt, protein, fiber comparison, and analytical verdict.

### 2. 🏷️ Multi-System Nutritional Grading
- **0–100 Food Health Score**: Animated circular progress ring with color spectrum (Excellent, Good, Average, Poor).
- **Official EU Nutri-Score (A, B, C, D, E)**: Visual 5-grade badge standard with the active grade highlighted.
- **UK Traffic Light System**: Front-of-pack green/amber/red indicators for Energy, Total Fat, Saturated Fat, Sugars, and Salt.
- **NOVA Processing Scale**: Classification into 4 groups from minimally processed to ultra-processed.

### 3. 🎯 Personalized Health Goals, Dietary Filters & Allergy Alerts
- Customize your personal dietary goals in one click:
  - 🩸 *Sugar Watch / Low Sugar*
  - 🧂 *Low Sodium (<200mg)*
  - 🌱 *100% Plant-Based (Vegan)*
  - 🌾 *Gluten-Free*
  - 💪 *High Protein (>10g)*
- **My Allergies (Settings)**: Select any of 14 allergens (`milk`, `eggs`, `peanuts`, `tree nuts`, `soy`, `wheat/gluten`, `fish`, `shellfish`, `sesame`, `mustard`, `celery`, `sulphites`, `lupin`, `molluscs`) stored in `foodlens_dietary_prefs` in `localStorage`.
- Every scan prioritizes allergens at the top of the results with red (`Contains`) and yellow (`May contain`) chips, prominent danger/caution banners if your selected allergies match, uncertainty notices when confidence is low, and clear label-reading disclaimers.

### 4. 🍽️ Interactive Serving Size Simulator
- Toggle between **100g Base / 1 Serving** vs **Entire Package**.
- Dynamically scales non-null nutrient amounts and displays `N/A` (never `0`) for nutrients missing from product records.
- Macro Calorie Ratio bar displays percentage of calories from Protein, Carbs, and Fats when available.

### 5. 🔍 Live Product Lookup & Confirm/Reject
- Look up products by barcode or name using the Open Food Facts database.
- Results include an **"Is this the correct product?"** confirm/reject bar so you can reject a mismatch and immediately pick the right product from the search modal.

### 6. 📱 3 Input Channels & AI Web-Verified Analysis
- **Image File Upload**: Drag-and-drop or file picker (PNG, JPG, WEBP, GIF), resized on canvas before upload.
- **Live Camera**: Real-time webcam viewfinder with photo capture and camera flip.
- **Barcode & Name Lookup**: Live camera barcode scanning where supported, plus manual barcode or name search.
- **AI + Open Food Facts Analysis (`POST /api/analyze-product`)**:
  - Scans uploaded/captured images for a barcode first and looks up Open Food Facts (`lookupBarcode`).
  - Sends either the matched Open Food Facts product or (when no barcode/match is found) the compressed image to `POST /api/analyze-product`.
  - The server calls the OpenAI Responses API with `tools: [{ type: "web_search" }]`, merges Open Food Facts `allergens_tags`, `traces_tags`, and `nutriments` with priority over AI estimates, computes `allergy_alert`, and returns structured JSON in the user's selected language.
  - If the API is unavailable or fails, FoodLens falls back to available Open Food Facts data (or `TextDetector` label search) with a friendly error notice—never a blank screen.

### 7. 🕒 Scan History Drawer & Data Controls
- Automatically saves recently analyzed products (max 20) in your browser's `localStorage` (`foodlens_history`) when a profile is active.
- Quick-access slide-over drawer to revisit past scans or compare foods in Food Duel anytime.
- **Clear all my data** in **Settings** removes all `foodlens_*` entries from `localStorage`.

### 8. 🔊 Synthesized Sound Effects
- Futuristic scan beeps and pleasant success chimes synthesized via the native Web Audio API (zero audio files needed, works offline).
- Mute/unmute toggle in the navbar.

---

## 🛠️ Tech Stack

- **React 18** (Modern functional components, hooks, localStorage state)
- **Tailwind CSS v3** (Custom color palette, glassmorphism, animations)
- **Lucide React** (Vector icons)
- **Canvas Confetti** (Celebration bursts on high health scores)
- **Web Audio API** (Zero-latency sound synthesis)
- **Vite 6** & **Native Node.js HTTP Server** (`server/index.js`)

---

## Running FoodLens with AI product analysis and translations

FoodLens uses a lightweight Node server (`server/index.js`) for `POST /api/analyze-product` and `POST /api/translate-ui`. The OpenAI API key is read only on the server and is never sent to the browser.

1. Copy `.env.example` to `.env` in the project folder.
2. Replace `your_openai_api_key_here` with your API key in `.env`, and optionally set `OPENAI_MODEL` and `PORT`. Keep `.env` private and do not commit it or paste the key into chat.
3. Install dependencies if needed with `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

When you upload a package photo or scan a barcode, FoodLens displays the scanning overlay while `POST /api/analyze-product` identifies the product, evaluates nutrients per 100g, flags allergens, gathers advantages/disadvantages/who-should-avoid notes via OpenAI web search, and renders clickable `http(s)` source links. Clear, well-lit photos of the front label, ingredients, and nutrition panel work best.

Use **Settings** to configure **My allergies**, clear saved browser data, or choose among English, French, German, Hindi, Spanish, Japanese, Korean, or Chinese. Interface text is translated via `POST /api/translate-ui` and cached in `localStorage`, while dynamic AI analysis fields are generated directly in the selected language. Report playback uses browser text-to-speech in the selected locale when a matching system voice is available.

For a production run, build the site with `npm run build`, set `NODE_ENV=production`, then start the Node server with `npm start`. Configure `OPENAI_API_KEY`, `OPENAI_MODEL` (optional), and `PORT` in the hosting environment.

> **Note:** FoodLens provides informational estimates only—not medical advice. Always verify ingredients, allergens, and nutrition facts on the physical package label before buying or consuming any product.


