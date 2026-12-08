import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAnalyzedProduct, mapOffProduct, matchProductResults } from './openFoodFacts.js';

test('product matcher prefers brand, product, and variant agreement', () => {
  const results = [
    { name: "Lay's Classic Salted Potato Chips", brand: "Lay's", summary: '' },
    { name: "Lay's India's Magic Masala Potato Chips", brand: "Lay's", summary: '' },
    { name: 'Magic Masala Seasoning', brand: 'Generic', summary: '' }
  ];
  const match = matchProductResults(results, { brand: "Lay's", product: "India's Magic Masala Potato Chips", variant: 'Magic Masala' });
  assert.equal(match.product, results[1]);
  assert.ok(match.confidence >= 0.7);
});

test('full recognized identity matches an OFF name that omits the generic product type', () => {
  const candidate = { name: "Lays India's Magic Masala", brand: "Lay's", summary: 'Seasoned potato chips' };
  const match = matchProductResults([candidate], {
    name: "Lay's India's Magic Masala Potato Chips",
    brand: "Lay's",
    product: 'Potato Chips',
    variant: "India's Magic Masala"
  });
  assert.equal(match.product, candidate);
  assert.ok(match.confidence >= 0.72);
});

test('product matcher rejects unrelated partial keyword matches', () => {
  const match = matchProductResults([
    { name: 'Masala seasoning mix', brand: 'Generic', summary: '' },
    { name: 'Potato chips salted', brand: 'Other Brand', summary: '' }
  ], { brand: "Lay's", product: "India's Magic Masala Potato Chips", variant: 'Magic Masala' });
  assert.equal(match, null);
});

test('barcode equality takes precedence over fuzzy names', () => {
  const product = { name: 'Different localized name', brand: 'Brand', barcode: '8901234567890' };
  const match = matchProductResults([product], { name: 'Other', barcode: '8901234567890' });
  assert.equal(match.product, product);
  assert.equal(match.confidence, 1);
});

test('missing Open Food Facts nutrition remains unavailable', () => {
  const product = mapOffProduct({ code: '123', product_name: 'Sample', nutriments: {} });
  assert.equal(product.reportedNutrition.energyKcal, null);
  assert.equal(product.reportedNutrition.sugars, null);
  assert.equal(product.healthScore, null);
  assert.equal(product.nutrition.sodium, 'N/A');
  assert.equal(product.trafficLight.sugars, 'unknown');
});

test('score requires all four core penalty nutrients and uses salt grams', () => {
  const incomplete = mapOffProduct({ product_name: 'Partial', nutriments: {
    'energy-kcal_100g': 500, sugars_100g: 5, 'saturated-fat_100g': 8
  } });
  assert.equal(incomplete.healthScore, null);
  const complete = mapOffProduct({ product_name: 'Complete', nutriments: {
    'energy-kcal_100g': 500, sugars_100g: 5, 'saturated-fat_100g': 8,
    salt_100g: 1.5, fiber_100g: 3, proteins_100g: 7
  } });
  assert.equal(complete.healthScore, 59);
  assert.match(complete.healthScoreBasis, /not an official Nutri-Score/i);
  assert.equal(complete.reportedNutrition.sodium, null);
});

test('analysis keeps sodium in mg separate from salt in g', () => {
  const off = mapOffProduct({ product_name: 'Sample', nutriments: {
    'energy-kcal_100g': 500, sugars_100g: 5, 'saturated-fat_100g': 8,
    salt_100g: 1.5, sodium_100g: 0.6, proteins_100g: 7
  } });
  const result = buildAnalyzedProduct({ analysis: { name: 'Sample', nutrients_per_100g: {} }, offProduct: off });
  assert.equal(result.nutrients_per_100g.salt_g, 1.5);
  assert.equal(result.nutrients_per_100g.sodium_mg, 600);
  assert.equal(result.nutrition.sodium, '600mg');
});

test('package-label nutrition takes precedence over a conflicting database record', () => {
  const off = mapOffProduct({ product_name: "Lay's India's Magic Masala", nutriments: {
    'energy-kcal_100g': 531, sugars_100g: 1.6, 'saturated-fat_100g': 14.9,
    salt_100g: 1.6925, sodium_100g: 0.677, proteins_100g: 6.6
  } });
  const result = buildAnalyzedProduct({
    analysis: { name: "Lay's India's Magic Masala", nutrients_per_100g: {
      calories_kcal: 537, sugar_g: 2.5, saturated_fat_g: 12.5, sodium_mg: 990, protein_g: 6.7
    } },
    offProduct: off
  });
  assert.equal(result.nutrients_per_100g.calories_kcal, 537);
  assert.equal(result.nutrients_per_100g.sugar_g, 2.5);
  assert.equal(result.nutrients_per_100g.saturated_fat_g, 12.5);
  assert.equal(result.nutrients_per_100g.sodium_mg, 990);
  assert.equal(result.nutrients_per_100g.salt_g, 2.475);
  assert.notEqual(result.healthScore, off.healthScore);
  assert.equal(result.trafficLight.salt, 'red');
});
