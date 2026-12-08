import { createServer } from 'node:http';
import { readFile, readFileSync, stat } from 'node:fs';
import { extname, join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const port = Number(process.env.PORT || 3000);
const translationRequests = new Map();
const analyzeRequests = new Map();
const languageNames = { en: 'English', fr: 'French', de: 'German', hi: 'Hindi', es: 'Spanish', ja: 'Japanese', ko: 'Korean', zh: 'Simplified Chinese' };
const CANONICAL_ALLERGENS = ['milk', 'eggs', 'peanuts', 'tree nuts', 'soy', 'wheat/gluten', 'fish', 'shellfish', 'sesame', 'mustard', 'celery', 'sulphites', 'lupin', 'molluscs'];
const ALLERGEN_SYNONYMS = {
  milk: ['milk', 'dairy', 'lactose', 'whey', 'casein'],
  eggs: ['eggs', 'egg'],
  peanuts: ['peanuts', 'peanut', 'groundnut', 'groundnuts'],
  'tree nuts': ['tree nuts', 'nuts', 'almond', 'almonds', 'walnut', 'walnuts', 'cashew', 'cashews', 'hazelnut', 'hazelnuts', 'pecan', 'pecans', 'pistachio', 'pistachios', 'macadamia', 'brazil nut', 'brazil nuts'],
  soy: ['soy', 'soya', 'soybean', 'soybeans'],
  'wheat/gluten': ['wheat/gluten', 'wheat', 'gluten', 'cereals containing gluten', 'barley', 'rye', 'oats', 'spelt', 'kamut'],
  fish: ['fish'],
  shellfish: ['shellfish', 'crustaceans', 'crustacean', 'shrimp', 'crab', 'lobster', 'prawn', 'prawns'],
  sesame: ['sesame', 'sesame seeds', 'sesame seed'],
  mustard: ['mustard'],
  celery: ['celery'],
  sulphites: ['sulphites', 'sulfites', 'sulphur dioxide', 'sulfur dioxide', 'sulphur dioxide and sulphites'],
  lupin: ['lupin'],
  molluscs: ['molluscs', 'mollusks']
};

// Load local secrets from .env without adding dependencies. Existing non-empty
// environment variables supplied by the hosting platform take precedence.
function loadDotEnv() {
  try {
    const envText = readFileSync(join(root, '.env'), 'utf8');
    for (const rawLine of envText.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!match) continue;
      const key = match[1];
      let val = match[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      } else {
        val = val.replace(/\s+#.*$/, '').trim();
      }
      if (process.env[key] === undefined || process.env[key] === '') {
        process.env[key] = val;
      }
    }
  } catch { /* A deployment can provide environment variables directly. */ }
}

loadDotEnv();
console.log(`[FoodLens] Env config: OPENAI_API_KEY=${process.env.OPENAI_API_KEY ? 'loaded' : 'MISSING'}, OPENAI_MODEL=${process.env.OPENAI_MODEL || 'gpt-6.2-astra (default)'}`);

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

async function readJson(req, maxBytes = 6 * 1024 * 1024) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error('Request is too large. Keep uploads under 6 MB.'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 }); }
}

function checkRateLimit(bucketMap, clientAddress, limit, windowMs = 60_000) {
  const now = Date.now();
  const recentRequests = (bucketMap.get(clientAddress) || []).filter((time) => now - time < windowMs);
  if (recentRequests.length >= limit) return false;
  recentRequests.push(now);
  bucketMap.set(clientAddress, recentRequests);
  return true;
}

function canonicalizeAllergen(tag) {
  const clean = String(tag || '').trim().replace(/^[a-z]{2}:/i, '').replace(/-/g, ' ').replace(/\s+/g, ' ').toLowerCase();
  if (!clean) return '';
  for (const [canonical, synonyms] of Object.entries(ALLERGEN_SYNONYMS)) {
    if (synonyms.some((term) => clean === term)) return canonical;
  }
  return clean;
}

function dedupeStrings(items = []) {
  const seen = new Set();
  const result = [];
  for (const raw of items) {
    const value = String(raw || '').trim();
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

function hasExactWord(text, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|\\b)${escaped}($|\\b)`, 'i').test(text);
}

function matchesAllergen(userAllergy, candidate) {
  const a = canonicalizeAllergen(userAllergy);
  const b = canonicalizeAllergen(candidate);
  if (!a || !b) return false;
  if (a === b) return true;
  const aGroup = ALLERGEN_SYNONYMS[a];
  const bGroup = ALLERGEN_SYNONYMS[b];
  if (aGroup && bGroup) return a === b;
  if (aGroup) return aGroup.some((term) => hasExactWord(b, term));
  if (bGroup) return bGroup.some((term) => hasExactWord(a, term));
  return hasExactWord(b, a) || hasExactWord(a, b);
}

function sanitizeHttpUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

function parseAiJson(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('AI response was not valid JSON.');
  }
}

function toFiniteOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function extractOffNutrients(offProduct) {
  const n = offProduct?.nutriments || {};
  const r = offProduct?.reportedNutrition || {};
  const metric = (key) => toFiniteOrNull(n[key]);
  const sodium100g = metric('sodium_100g');
  const saltFromSodium = sodium100g != null ? Math.round(sodium100g * 2.5 * 100) / 100 : (toFiniteOrNull(r.sodium) != null ? Math.round((r.sodium / 1000) * 2.5 * 100) / 100 : null);
  return {
    calories_kcal: metric('energy-kcal_100g') ?? metric('energy-kcal_value') ?? toFiniteOrNull(r.energyKcal),
    fat_g: metric('fat_100g') ?? toFiniteOrNull(r.fat),
    saturated_fat_g: metric('saturated-fat_100g') ?? toFiniteOrNull(r.saturatedFat),
    carbs_g: metric('carbohydrates_100g') ?? toFiniteOrNull(r.carbs),
    sugar_g: metric('sugars_100g') ?? toFiniteOrNull(r.sugars),
    fiber_g: metric('fiber_100g') ?? toFiniteOrNull(r.fiber),
    protein_g: metric('proteins_100g') ?? toFiniteOrNull(r.protein),
    salt_g: metric('salt_100g') ?? saltFromSodium,
    sodium_mg: metric('sodium_100g') == null ? (toFiniteOrNull(r.sodium) ?? null) : metric('sodium_100g') * 1000
  };
}

function extractPackageLabelNutrients(rawText) {
  const text = String(rawText || '').replace(/,/g, '').toLowerCase();
  if (!/per\s*100\s*g|per\s*100g|100\s*g\s*:/i.test(text)) return {};
  const patterns = {
    calories_kcal: /(?:energy|calories)[^\d]{0,24}(\d+(?:\.\d+)?)\s*kcal/i,
    fat_g: /(?:total\s+fat|\bfat\b)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    saturated_fat_g: /(?:saturated\s+fat|sat(?:urated)?\.?\s*fat)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    carbs_g: /(?:total\s+carbohydrate|carbohydrates?)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    sugar_g: /(?:total\s+sugars?|sugars?)(?!\s+added)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    fiber_g: /(?:dietary\s+fibre|dietary\s+fiber|fibre|fiber)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    protein_g: /(?:protein)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    salt_g: /(?:salt)[^\d]{0,24}(\d+(?:\.\d+)?)\s*g/i,
    sodium_mg: /(?:sodium)[^\d]{0,24}(\d+(?:\.\d+)?)\s*mg/i
  };
  return Object.fromEntries(Object.entries(patterns).flatMap(([key, regex]) => {
    const value = Number(text.match(regex)?.[1]);
    return Number.isFinite(value) ? [[key, value]] : [];
  }));
}

function mergeProductAnalysis(aiData, offProduct, userAllergies, { hasPackageImage = false } = {}) {
  const nutrientKeys = ['calories_kcal', 'fat_g', 'saturated_fat_g', 'carbs_g', 'sugar_g', 'fiber_g', 'protein_g', 'salt_g', 'sodium_mg'];
  const nutrientLabels = { calories_kcal: 'Energy', fat_g: 'Total fat', saturated_fat_g: 'Saturated fat', carbs_g: 'Carbohydrates', sugar_g: 'Sugars', fiber_g: 'Fibre', protein_g: 'Protein', salt_g: 'Salt', sodium_mg: 'Sodium' };
  const labelNutrients = hasPackageImage ? extractPackageLabelNutrients(aiData?.nutrition_label_text) : {};
  const offNutrients = offProduct ? extractOffNutrients(offProduct) : {};
  const nutrients_per_100g = {};
  const nutrition_sources = {};
  const nutrition_conflicts = [];
  for (const key of nutrientKeys) {
    const labelValue = toFiniteOrNull(labelNutrients[key]);
    const offValue = toFiniteOrNull(offNutrients[key]);
    const useLabel = hasPackageImage && labelValue != null;
    nutrients_per_100g[key] = useLabel ? labelValue : offValue ?? labelValue;
    if (nutrients_per_100g[key] != null) nutrition_sources[key] = useLabel ? 'package_image_ocr' : offValue != null ? 'open_food_facts' : 'package_image_ocr';
    if (hasPackageImage && labelValue != null && offValue != null && Math.abs(labelValue - offValue) > Math.max(0.5, Math.abs(offValue) * 0.05)) {
      nutrition_conflicts.push({ nutrient: nutrientLabels[key], label_value: labelValue, open_food_facts_value: offValue, unit: key === 'calories_kcal' ? 'kcal/100g' : key === 'sodium_mg' ? 'mg/100g' : 'g/100g' });
    }
  }

  const offContains = dedupeStrings((offProduct?.allergens_tags || []).map(canonicalizeAllergen));
  const offMayContain = dedupeStrings((offProduct?.traces_tags || []).map(canonicalizeAllergen));
  const aiContains = dedupeStrings((aiData?.allergens?.contains || []).map(canonicalizeAllergen));
  const aiMayContain = dedupeStrings((aiData?.allergens?.may_contain || []).map(canonicalizeAllergen));

  const contains = dedupeStrings([...offContains, ...aiContains]);
  const may_contain = dedupeStrings([...offMayContain, ...aiMayContain]);

  const validSources = new Set(['label', 'open_food_facts', 'web', 'unknown']);
  const validConfidence = new Set(['high', 'medium', 'low']);
  let source = validSources.has(aiData?.allergens?.source) ? aiData.allergens.source : 'unknown';
  let confidence = validConfidence.has(aiData?.allergens?.confidence) ? aiData.allergens.confidence : 'low';
  if (offContains.length > 0 || offMayContain.length > 0) {
    source = 'open_food_facts';
    if (confidence === 'low' && offContains.length > 0) confidence = 'medium';
  }
  if (contains.length === 0 && may_contain.length === 0 && !offProduct?.allergens_tags?.length) {
    confidence = 'low';
  }

  const rawSources = Array.isArray(aiData?.sources) ? aiData.sources : [];
  const sources = [];
  const seenUrls = new Set();
  for (const item of rawSources) {
    const safeUrl = sanitizeHttpUrl(item?.url);
    if (!safeUrl || seenUrls.has(safeUrl)) continue;
    seenUrls.add(safeUrl);
    sources.push({ title: String(item?.title || safeUrl).trim(), url: safeUrl });
  }
  const offUrl = sanitizeHttpUrl(offProduct?.sourceUrl || (offProduct?.barcode ? `https://world.openfoodfacts.org/product/${offProduct.barcode}` : ''));
  if (offUrl && !seenUrls.has(offUrl)) {
    sources.unshift({ title: 'Open Food Facts product record', url: offUrl });
  }

  const normalizedUserAllergies = dedupeStrings(userAllergies);
  const danger = normalizedUserAllergies.filter((allergy) => contains.some((item) => matchesAllergen(allergy, item)));
  const caution = normalizedUserAllergies.filter((allergy) => may_contain.some((item) => matchesAllergen(allergy, item)));

  const cleanList = (arr) => (Array.isArray(arr) ? arr.map((item) => String(item || '').trim()).filter(Boolean) : []);

  return {
    name: String(aiData?.name || '').trim() || String(offProduct?.name || offProduct?.product_name || 'Unidentified food product'),
    brand: String(aiData?.brand || '').trim() || String(offProduct?.brand || offProduct?.brands || ''),
    product: String(aiData?.product || '').trim(),
    variant: String(aiData?.variant || '').trim(),
    category: String(aiData?.category || '').trim(),
    package_type: String(aiData?.package_type || '').trim(),
    net_weight: String(aiData?.net_weight || '').trim() || String(offProduct?.netWeight || offProduct?.quantity || ''),
    barcode: String(aiData?.barcode || '').replace(/\D/g, '').slice(0, 14),
    ingredients_text: String(aiData?.ingredients_text || '').trim(),
    nutrition_label_text: String(aiData?.nutrition_label_text || '').trim(),
    nutrition_sources,
    nutrition_conflicts,
    identified: aiData?.identified !== false,
    identification_confidence: ['high', 'medium', 'low'].includes(aiData?.identification_confidence) ? aiData.identification_confidence : 'medium',
    data_sources: { product: offProduct ? 'open_food_facts' : 'package_image_ai', nutrition: offProduct ? 'open_food_facts' : 'package_image_ai' },
    serving_size: String(aiData?.serving_size || '').trim() || String(offProduct?.raw_serving_size || offProduct?.servingSize || ''),
    nutrients_per_100g,
    allergens: {
      contains,
      may_contain,
      source,
      confidence
    },
    allergy_alert: { danger, caution },
    advantages: cleanList(aiData?.advantages),
    disadvantages: cleanList(aiData?.disadvantages),
    who_should_avoid: cleanList(aiData?.who_should_avoid),
    sources
  };
}

async function analyzeProduct(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for product analysis.' });
  if (!process.env.OPENAI_API_KEY) {
    console.error('[FoodLens] Cannot analyze product: OPENAI_API_KEY is missing. Add it to .env and restart the server.');
    return sendJson(res, 503, { error: 'Product analysis is temporarily unavailable.' });
  }

  const clientAddress = req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(analyzeRequests, clientAddress, 10)) {
    return sendJson(res, 429, { error: 'Too many analysis requests. Please wait a minute.' });
  }

  let body;
  try { body = await readJson(req, 6 * 1024 * 1024); }
  catch (error) { return sendJson(res, error.status || 400, { error: error.message }); }

  const { imageDataUrl, offProduct, userAllergies, language } = body || {};
  if (imageDataUrl !== undefined && imageDataUrl !== null) {
    if (typeof imageDataUrl !== 'string' || !imageDataUrl.startsWith('data:image/')) {
      return sendJson(res, 400, { error: 'imageDataUrl must be a valid data:image/ URL.' });
    }
  }
  if (offProduct !== undefined && offProduct !== null && (typeof offProduct !== 'object' || Array.isArray(offProduct))) {
    return sendJson(res, 400, { error: 'offProduct must be an object.' });
  }
  if (!imageDataUrl && !offProduct) {
    return sendJson(res, 400, { error: 'Provide an image or Open Food Facts product data to analyze.' });
  }

  const safeAllergies = Array.isArray(userAllergies)
    ? userAllergies.slice(0, 20).map((item) => String(item || '').trim().slice(0, 60)).filter(Boolean)
    : [];
  const langCode = languageNames[language] ? language : 'en';
  const langName = languageNames[langCode];

  const offSummary = offProduct ? {
    barcode: offProduct.barcode || offProduct.code || '',
    name: offProduct.name || offProduct.product_name || '',
    brand: offProduct.brand || offProduct.brands || '',
    serving_size: offProduct.raw_serving_size || offProduct.serving_size || offProduct.servingSize || '',
    ingredients_text: offProduct.summary || offProduct.ingredients_text || '',
    allergens_tags: offProduct.allergens_tags || [],
    traces_tags: offProduct.traces_tags || [],
    nutriments: offProduct.nutriments || {}
  } : null;

  const promptText = [
    `First identify the visible package and transcribe only legible package information. Then analyze the food. Separate package/OFF facts from interpretation.`,
    offSummary ? `Open Food Facts record (treat as authoritative for listed fields): ${JSON.stringify(offSummary)}` : 'No Open Food Facts record was matched; identify the visible product and transcribe its package label. The caller will search Open Food Facts after identification.',
    `Reply ONLY with a single valid JSON object (no markdown fences, no commentary) matching this exact shape:`,
    `{"name":"","brand":"","product":"","variant":"","category":"","package_type":"","net_weight":"","barcode":"","ingredients_text":"","nutrition_label_text":"","identification_confidence":"high|medium|low","identified":true,"serving_size":"","nutrients_per_100g":{"calories_kcal":null,"fat_g":null,"saturated_fat_g":null,"carbs_g":null,"sugar_g":null,"fiber_g":null,"protein_g":null,"salt_g":null,"sodium_mg":null},"allergens":{"contains":[],"may_contain":[],"source":"label|open_food_facts|web|unknown","confidence":"high|medium|low"},"advantages":[],"disadvantages":[],"who_should_avoid":[],"sources":[{"title":"","url":""}]}`,
    `Strict rules:`,
    `1. Use null for any nutrient not explicitly transcribed from the package or present in the supplied Open Food Facts record. NEVER derive or guess nutrition numbers from web pages, product type, typical recipes, or another package variant. Keep sodium_mg separate from salt_g; only report the field and unit shown on the label.`,
    `1a. When a package image is supplied, transcribe the full visible nutrition table into nutrition_label_text, including whether values are per 100 g or per serving. Only put a per-100-g amount in nutrients_per_100g when that same value is visibly transcribed.`,
    `2. In allergens.contains and allergens.may_contain, ONLY use canonical names from this exact list: ${CANONICAL_ALLERGENS.join(', ')}.`,
    `3. NEVER claim or imply a product is allergen-free or safe for allergies.`,
    `4. If ingredients or label text are unreadable or uncertain, set allergens.confidence to "low".`,
    `5. Write all human-readable text (name, brand, serving_size, advantages, disadvantages, who_should_avoid, sources.title) in ${langName}. Keep JSON keys, allergens.source, allergens.confidence, and canonical allergen names in English.`,
    `6. Identify only details supported by the image or OFF record; leave unknown text fields empty, use null for missing numbers, and set identified=false when uncertain. Never invent nutrition values.`,
    `7. Do not claim web verification. Include only supplied product-record URLs in sources when available.`
  ].join('\n');

  const contentParts = [{ type: 'input_text', text: promptText }];
  if (imageDataUrl) {
    contentParts.push({ type: 'input_image', image_url: imageDataUrl });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 60_000);

  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-6.2-astra',
        input: [{ role: 'user', content: contentParts }]
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) {
      console.error('[FoodLens] OpenAI product analysis returned an error:', upstream.status, payload?.error?.message || 'No details');
      return sendJson(res, upstream.status === 429 ? 429 : 502, {
        error: payload?.error?.message || `AI analysis failed (${upstream.status}).`
      });
    }

    const outputParts = (payload.output || []).flatMap((item) => item.content || []);
    const outputText = payload.output_text || outputParts.find((part) => part.type === 'output_text')?.text;
    if (!outputText) {
      return sendJson(res, 502, { error: 'AI analysis returned an empty response.' });
    }

    const aiData = parseAiJson(outputText);
    const annotationSources = outputParts
      .flatMap((part) => part.annotations || [])
      .filter((ann) => ann?.type === 'url_citation' && ann?.url)
      .map((ann) => ({ title: ann.title || ann.url, url: ann.url }));
    if (annotationSources.length) {
      aiData.sources = [...(Array.isArray(aiData.sources) ? aiData.sources : []), ...annotationSources];
    }

    const merged = mergeProductAnalysis(aiData, offProduct || null, safeAllergies, { hasPackageImage: Boolean(imageDataUrl) });
    return sendJson(res, 200, merged);
  } catch (error) {
    console.error('Product analysis request failed:', error.name, error.message);
    if (error.name === 'AbortError' || error.name === 'TimeoutError') {
      return sendJson(res, 504, { error: 'Product analysis timed out after 60 seconds. Please try again.' });
    }
    return sendJson(res, 502, { error: error.message || 'Could not complete product analysis.' });
  } finally {
    clearTimeout(timeoutId);
  }
}

async function translateUi(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for translations.' });
  if (!process.env.OPENAI_API_KEY) return sendJson(res, 503, { error: 'Add OPENAI_API_KEY to .env to translate the app.' });
  const clientAddress = req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(translationRequests, clientAddress, 24)) {
    return sendJson(res, 429, { error: 'Too many translation requests. Please wait a minute.' });
  }

  let body;
  try { body = await readJson(req, 128 * 1024); }
  catch (error) { return sendJson(res, error.status || 400, { error: error.message }); }
  const { language, strings } = body || {};
  if (!languageNames[language] || !Array.isArray(strings) || strings.length < 1 || strings.length > 35 || strings.some((value) => typeof value !== 'string' || value.length > 10_000) || strings.join('').length > 30_000) {
    return sendJson(res, 400, { error: 'Invalid language translation request.' });
  }

  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-6.2-astra',
        input: `Translate each user-interface text string into ${languageNames[language]}. Preserve meaning, tone, punctuation, numbers, placeholders, product and brand names, and any markup-like literal characters. Return exactly one translated string for each input, in the same order. Do not add explanations. Input strings as JSON: ${JSON.stringify(strings)}`,
        text: {
          format: {
            type: 'json_schema',
            name: 'ui_translations',
            strict: true,
            schema: {
              type: 'object',
              properties: { translations: { type: 'array', items: { type: 'string' } } },
              required: ['translations'],
              additionalProperties: false
            }
          }
        }
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) return sendJson(res, upstream.status === 429 ? 429 : 502, { error: payload?.error?.message || `Translation failed (${upstream.status}).` });
    const outputText = (payload.output || []).flatMap((item) => item.content || []).find((part) => part.type === 'output_text')?.text;
    const translated = outputText ? JSON.parse(outputText) : null;
    if (!Array.isArray(translated?.translations) || translated.translations.length !== strings.length) return sendJson(res, 502, { error: 'Translation response was incomplete.' });
    return sendJson(res, 200, translated);
  } catch (error) {
    console.error('UI translation request failed:', error.name, error.message);
    const message = error.name === 'TimeoutError'
      ? 'Translation timed out.'
      : `Could not translate the interface: ${error.message || 'check the server API connection.'}`;
    return sendJson(res, 502, { error: message });
  }
}

const isProduction = process.env.NODE_ENV === 'production';
const vite = isProduction ? null : await createViteServer({
  root,
  configFile: false,
  plugins: [react()],
  server: { middlewareMode: true },
  appType: 'spa'
});

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/api/translate-ui') return translateUi(req, res);
  if (url.pathname === '/api/analyze-product') {
    console.info(`[FoodLens] ${req.method} ${url.pathname} received`);
    return analyzeProduct(req, res);
  }

  if (vite) return vite.middlewares(req, res, (error) => {
    if (error) sendJson(res, 500, { error: 'Development server failed.' });
    else if (!res.writableEnded) { res.writeHead(404); res.end('Not found'); }
  });

  let decodedPath;
  try { decodedPath = decodeURIComponent(url.pathname); }
  catch { res.writeHead(400); return res.end('Invalid path'); }
  let filePath = resolve(dist, `.${decodedPath === '/' ? '/index.html' : decodedPath}`);
  const pathFromDist = relative(dist, filePath);
  if (pathFromDist.startsWith('..') || isAbsolute(pathFromDist)) { res.writeHead(403); return res.end('Forbidden'); }
  try {
    if (!(await stat(filePath)).isFile()) filePath = join(dist, 'index.html');
  } catch { filePath = join(dist, 'index.html'); }
  readFile(filePath, (error, data) => {
    if (error) { res.writeHead(404); return res.end('Build output not found. Run npm run build.'); }
    const mime = ({ '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' })[extname(filePath)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': `${mime}; charset=utf-8` });
    res.end(data);
  });
});

server.on('error', async (error) => {
  if (error.code === 'EADDRINUSE') {
    console.log(`FoodLens is already running at http://localhost:${port}. Use that server or stop its terminal with Ctrl+C before restarting.`);
    await vite?.close();
    process.exitCode = 0;
    return;
  }
  console.error('FoodLens server failed to start:', error.message);
  await vite?.close();
  process.exitCode = 1;
});

server.listen(port, isProduction ? '0.0.0.0' : '127.0.0.1', () => console.log(`FoodLens server listening on http://localhost:${port}`));
