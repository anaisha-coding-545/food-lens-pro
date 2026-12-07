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

### 3. 🎯 Personalized Health Goals & Dietary Filters
- Customize your personal goals in one click:
  - 🩸 *Sugar Watch / Low Sugar*
  - 🧂 *Low Sodium (<200mg)*
  - 🌱 *100% Plant-Based (Vegan)*
  - 🌾 *Gluten-Free*
  - 💪 *High Protein (>10g)*
- The app evaluates every food item against your personal goals and surfaces customized warnings or endorsements!

### 4. 🍽️ Interactive Serving Size Simulator
- Toggle between **1 Standard Serving** vs **Entire Package (e.g. 5x servings)**.
- Watch Calories, Sugars, Sodium, Fats, and % Daily Values recalculate dynamically in real time.
- Macro Calorie Ratio bar displays percentage of calories from Protein, Carbs, and Fats.

### 5. 🔍 Live Product Lookup
- Look up products by barcode or name using the Open Food Facts database.
- The home page no longer displays a preset demo-food catalogue.

### 6. 📱 3 Input Channels
- **Image File Upload**: Drag-and-drop or file picker (PNG, JPG, WEBP).
- **Live Camera**: Real-time webcam viewfinder with photo capture and camera flip.
- **Barcode Lookup**: Live camera barcode scanning where supported, plus manual barcode or name search.
- **AI Photo Report**: Analyze the package image and search webpages for product-specific corroboration and citations.

### 7. 🕒 Scan History Drawer
- Automatically saves recently analyzed products in your browser's `localStorage`.
- Quick-access slide-over drawer to revisit past scans or compare foods anytime.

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
- **Vite 6** (Fast dev server and bundle optimization)

---

## Running FoodLens with image analysis and web research

FoodLens uses a small Node server for the OpenAI request. The API key is read on the server and is never sent to the browser.

1. Copy `.env.example` to `.env` in the project folder.
2. Replace `your_openai_api_key_here` with your API key in `.env`. Keep `.env` private and do not commit it or paste the key into chat.
3. Install dependencies if needed with `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

When you upload or capture a package photo, FoodLens sends it to the server. The server calls the OpenAI Responses API with image input and web search, then displays the report and clickable web sources. Clear, well-lit photos of the front label, ingredients, and nutrition panel work best. Web search and translating uncached interface text require API access and may incur API charges.

Use **Settings** to choose English, French, German, Hindi, Spanish, Japanese, Korean, or Chinese. The app translates rendered interface text through the server-side OpenAI API and caches translations in that browser. Product photo reports are generated in the selected language. Report playback uses browser text-to-speech in the selected locale when a matching system voice is available.

For a production run, build the site with `npm run build`, set `NODE_ENV=production`, then start the Node server with `npm start`. Configure `OPENAI_API_KEY`, `OPENAI_MODEL` (optional), and `PORT` in the hosting environment.

