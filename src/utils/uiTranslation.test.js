import test from 'node:test';
import assert from 'node:assert/strict';
import { APP_LANGUAGES, UI_TRANSLATIONS, t } from './uiTranslation.js';

test('core UI dictionary covers all supported languages without mojibake', () => {
  assert.deepEqual(APP_LANGUAGES.map(({ id }) => id), ['en', 'fr', 'de', 'hi', 'es', 'ja', 'ko', 'zh']);
  for (const [key, translations] of Object.entries(UI_TRANSLATIONS)) {
    for (const { id } of APP_LANGUAGES) {
      assert.equal(typeof translations[id], 'string', `${key} missing ${id}`);
      assert.doesNotMatch(translations[id], /(?:Ã.|à¤|æ—|ì.)/u, `${key}/${id} has corrupted Unicode`);
    }
  }
});

test('translation lookup uses the English fallback for an unsupported locale', () => {
  assert.equal(t('common.retry', 'unsupported'), 'Retry');
  assert.equal(t('unknown.key', 'hi'), 'unknown.key');
});

test('navbar and footer have direct translations for every supported language', () => {
  const keys = [
    'nav.home', 'nav.howItWorks', 'nav.about', 'nav.history', 'nav.settings', 'nav.barcode', 'nav.scanFood',
    'nav.foodLensHome', 'nav.primary', 'nav.recentHistory', 'nav.stopReading', 'nav.readAloud', 'nav.scanBarcode',
    'footer.quickLinks', 'footer.categoriesCovered', 'footer.aboutFoodLens', 'footer.sampleProducts',
    'footer.aboutDescription', 'footer.tagline', 'footer.categorySnacks', 'footer.categoryBiscuits',
    'footer.categoryChocolate', 'footer.categoryMeals', 'footer.categoryDrinks', 'footer.categoryDairy',
    'footer.copyright', 'footer.madeForHealth', 'footer.transparentData'
  ];
  for (const key of keys) {
    assert.ok(UI_TRANSLATIONS[key], `${key} is missing`);
    for (const { id } of APP_LANGUAGES) assert.ok(UI_TRANSLATIONS[key][id], `${key} is missing ${id}`);
  }
  assert.equal(t('nav.home', 'hi'), 'होम');
  assert.equal(t('footer.categoriesCovered', 'hi'), 'शामिल श्रेणियाँ');
});
