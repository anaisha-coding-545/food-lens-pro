const BASE = 'https://world.openfoodfacts.org';

export function isClearlyNonFood(query = '') {
  return /\b(?:medicine|medication|tablet|capsule|shampoo|conditioner|soap|detergent|cleaner|toothpaste|cosmetic|lipstick|perfume|toy|smartphone|iphone|laptop|computer|television|clothing|shoes|furniture|battery|charger)\b/i.test(query);
}

export async function detectBarcodeInImage(dataUrl) {
  if ('BarcodeDetector' in window) {
    try {
      const wanted = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'];
      const supported = await window.BarcodeDetector.getSupportedFormats?.();
      const formats = supported ? wanted.filter((format) => supported.includes(format)) : wanted;
      if (formats.length) {
        const detector = new window.BarcodeDetector({ formats });
        const bitmap = await createImageBitmap(await (await fetch(dataUrl)).blob());
        try {
          const codes = await detector.detect(bitmap);
          if (codes[0]?.rawValue) return codes[0].rawValue;
        } finally { bitmap.close?.(); }
      }
    } catch { /* Try the built-in EAN-13 decoder below. */ }
  }
  return decodeEan13(dataUrl);
}

const eanLeft = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const eanCentre = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
const eanRight = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
const eanParity = { LLLLLL: '0', LLGLGG: '1', LLGGLG: '2', LLGGGL: '3', LGLLGG: '4', LGGLLG: '5', LGGGLL: '6', LGLGLG: '7', LGLGGL: '8', LGGLGL: '9' };

function decodeEan13(dataUrl) {
  const bitmapCanvas = document.createElement('canvas');
  return createImageBitmapFromUrl(dataUrl).then((bitmap) => {
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    bitmapCanvas.width = Math.round(bitmap.width * scale);
    bitmapCanvas.height = Math.round(bitmap.height * scale);
    const context = bitmapCanvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(bitmap, 0, 0, bitmapCanvas.width, bitmapCanvas.height);
    bitmap.close?.();
    const { width, height } = bitmapCanvas;
    const pixels = context.getImageData(0, 0, width, height).data;
    const rowStep = Math.max(1, Math.floor(height / 180));
    for (let y = Math.floor(height * 0.3); y < height * 0.98; y += rowStep) {
      const runs = [];
      let last = null;
      for (let x = 0; x < width; x++) {
        const pixel = (y * width + x) * 4;
        const dark = (pixels[pixel] * 0.299 + pixels[pixel + 1] * 0.587 + pixels[pixel + 2] * 0.114) < 150;
        if (dark !== last) { runs.push({ dark, start: x, width: 1 }); last = dark; }
        else runs[runs.length - 1].width++;
      }
      for (let i = 1; i < runs.length - 2; i++) {
        if (!runs[i].dark || runs[i + 1].dark || !runs[i + 2].dark) continue;
        const module = (runs[i].width + runs[i + 1].width + runs[i + 2].width) / 3;
        if (module < 1 || Math.max(runs[i].width, runs[i + 1].width, runs[i + 2].width) / Math.min(runs[i].width, runs[i + 1].width, runs[i + 2].width) > 1.8) continue;
        const start = runs[i].start;
        const sample = (index) => {
          const x = Math.min(width - 1, Math.floor(start + (index + 0.5) * module));
          const p = (y * width + x) * 4;
          return (pixels[p] * 0.299 + pixels[p + 1] * 0.587 + pixels[p + 2] * 0.114) < 150 ? '1' : '0';
        };
        const bits = Array.from({ length: 95 }, (_, index) => sample(index)).join('');
        if (!bits.startsWith('101') || bits.slice(45, 50) !== '01010' || bits.slice(92, 95) !== '101') continue;
        let parity = '';
        let left = '';
        let right = '';
        let valid = true;
        for (let digit = 0; digit < 6; digit++) {
          const pattern = bits.slice(3 + digit * 7, 10 + digit * 7);
          let value = eanLeft.indexOf(pattern);
          if (value >= 0) { parity += 'L'; left += value; continue; }
          value = eanCentre.indexOf(pattern);
          if (value >= 0) { parity += 'G'; left += value; continue; }
          valid = false; break;
        }
        if (!valid) continue;
        for (let digit = 0; digit < 6; digit++) {
          const pattern = bits.slice(50 + digit * 7, 57 + digit * 7);
          const value = eanRight.indexOf(pattern);
          if (value < 0) { valid = false; break; }
          right += value;
        }
        const first = eanParity[parity];
        if (!valid || first === undefined) continue;
        const digits = `${first}${left}${right}`;
        const sum = [...digits.slice(0, 12)].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
        if ((sum + Number(digits[12])) % 10 === 0) return digits;
      }
    }
    return null;
  }).catch(() => null);
}

async function createImageBitmapFromUrl(dataUrl) {
  return createImageBitmap(await (await fetch(dataUrl)).blob());
}

export async function readLabelTextInImage(dataUrl) {
  if (!('TextDetector' in window)) return '';
  const blob = await (await fetch(dataUrl)).blob();
  const bitmap = await createImageBitmap(blob);
  try {
    const detector = new window.TextDetector();
    const blocks = await detector.detect(bitmap);
    return blocks.map((block) => block.rawValue || '').filter(Boolean).join('\n').slice(0, 1200);
  } catch { return ''; }
  finally { bitmap.close?.(); }
}

const languageNames = { en: 'English', fr: 'French', de: 'German', hi: 'Hindi', es: 'Spanish', ja: 'Japanese', ko: 'Korean', zh: 'Chinese' };
const reportCopy = {
  en: { title: 'Food product report', identity: 'Product identification', nutrition: 'Nutrition data from the product record (per 100 g)', benefits: 'Nutrients that may be useful', missing: 'Information not reported', allergies: 'Allergy information from the product record', contains: 'Declared allergens', traces: 'May contain / traces', ingredients: 'Ingredients', limits: 'Accuracy and limitations', noLabel: 'Not reported in the product record', none: 'None listed in the product record', notDiagnose: 'This information cannot diagnose or predict a person’s nutrient deficiency.', source: 'Open Food Facts product record' },
  fr: { title: 'Rapport sur le produit alimentaire', identity: 'Identification du produit', nutrition: 'Données nutritionnelles de la fiche produit (pour 100 g)', benefits: 'Nutriments potentiellement utiles', missing: 'Informations non renseignées', allergies: 'Informations sur les allergènes de la fiche', contains: 'Allergènes déclarés', traces: 'Traces possibles', ingredients: 'Ingrédients', limits: 'Exactitude et limites', noLabel: 'Non renseigné dans la fiche', none: 'Aucun indiqué dans la fiche', notDiagnose: 'Ces informations ne permettent pas de diagnostiquer une carence nutritionnelle.', source: 'Fiche produit Open Food Facts' },
  de: { title: 'Lebensmittelbericht', identity: 'Produktidentifikation', nutrition: 'Nährwerte aus dem Produkteintrag (pro 100 g)', benefits: 'Möglicherweise nützliche Nährstoffe', missing: 'Nicht angegebene Informationen', allergies: 'Allergenangaben aus dem Produkteintrag', contains: 'Angegebene Allergene', traces: 'Kann Spuren enthalten', ingredients: 'Zutaten', limits: 'Genauigkeit und Grenzen', noLabel: 'Im Produkteintrag nicht angegeben', none: 'Im Produkteintrag nicht aufgeführt', notDiagnose: 'Diese Angaben können keinen Nährstoffmangel diagnostizieren oder vorhersagen.', source: 'Open-Food-Facts-Produkteintrag' },
  hi: { title: 'खाद्य उत्पाद रिपोर्ट', identity: 'उत्पाद की पहचान', nutrition: 'उत्पाद रिकॉर्ड के पोषण तथ्य (प्रति 100 ग्राम)', benefits: 'संभावित उपयोगी पोषक तत्व', missing: 'उपलब्ध नहीं दी गई जानकारी', allergies: 'उत्पाद रिकॉर्ड में एलर्जी की जानकारी', contains: 'घोषित एलर्जेन', traces: 'होने की संभावना / अंश', ingredients: 'सामग्री', limits: 'सटीकता और सीमाएँ', noLabel: 'उत्पाद रिकॉर्ड में उपलब्ध नहीं', none: 'रिकॉर्ड में कोई सूचीबद्ध नहीं', notDiagnose: 'यह जानकारी किसी व्यक्ति में पोषक तत्वों की कमी का निदान या अनुमान नहीं लगा सकती।', source: 'Open Food Facts उत्पाद रिकॉर्ड' },
  es: { title: 'Informe del producto alimentario', identity: 'Identificación del producto', nutrition: 'Datos nutricionales del registro (por 100 g)', benefits: 'Nutrientes potencialmente útiles', missing: 'Información no indicada', allergies: 'Alérgenos según el registro', contains: 'Alérgenos declarados', traces: 'Puede contener trazas', ingredients: 'Ingredientes', limits: 'Precisión y límites', noLabel: 'No indicado en el registro', none: 'Ninguno indicado en el registro', notDiagnose: 'Esta información no puede diagnosticar ni predecir una deficiencia nutricional personal.', source: 'Registro de Open Food Facts' },
  ja: { title: '食品レポート', identity: '商品情報', nutrition: '商品データの栄養情報（100 g あたり）', benefits: '役立つ可能性のある栄養素', missing: '記載のない情報', allergies: '商品データのアレルギー情報', contains: '表示されたアレルゲン', traces: '含む可能性のある微量成分', ingredients: '原材料', limits: '精度と注意点', noLabel: '商品データに記載なし', none: '商品データに記載なし', notDiagnose: 'この情報で個人の栄養不足を診断・予測することはできません。', source: 'Open Food Facts 商品データ' },
  ko: { title: '식품 제품 보고서', identity: '제품 정보', nutrition: '제품 기록의 영양 정보 (100g당)', benefits: '도움이 될 수 있는 영양소', missing: '기록되지 않은 정보', allergies: '제품 기록의 알레르기 정보', contains: '표시된 알레르기 유발 성분', traces: '미량 포함 가능성', ingredients: '원재료', limits: '정확도 및 한계', noLabel: '제품 기록에 없음', none: '제품 기록에 표시되지 않음', notDiagnose: '이 정보로 개인의 영양 결핍을 진단하거나 예측할 수 없습니다.', source: 'Open Food Facts 제품 기록' },
  zh: { title: '食品产品报告', identity: '产品识别', nutrition: '产品记录中的营养数据（每 100 克）', benefits: '可能有益的营养素', missing: '未提供的信息', allergies: '产品记录中的过敏原信息', contains: '已声明的过敏原', traces: '可能含有的微量成分', ingredients: '配料', limits: '准确性和局限', noLabel: '产品记录中未提供', none: '产品记录中未列出', notDiagnose: '这些信息不能诊断或预测个人的营养缺乏。', source: 'Open Food Facts 产品记录' }
};

const reportTerms = {
  en: { fields: ['Energy', 'Protein', 'Carbohydrates', 'Sugars', 'Dietary fiber', 'Total fat', 'Saturated fat', 'Sodium'], per100: 'per 100 g', unknown: 'Missing nutrient data are unknown, not zero.', missingPrefix: 'Not reported in this record', limits: 'Product records can be incomplete, outdated, or for a different regional formulation. Check the package label, especially for allergies.' },
  fr: { fields: ['Énergie', 'Protéines', 'Glucides', 'Sucres', 'Fibres', 'Lipides', 'Graisses saturées', 'Sodium'], per100: 'pour 100 g', unknown: 'Les données nutritionnelles absentes sont inconnues, et non égales à zéro.', missingPrefix: 'Non renseignés dans cette fiche', limits: 'Les fiches peuvent être incomplètes, anciennes ou concerner une autre formulation régionale. Vérifiez l’emballage, surtout en cas d’allergie.' },
  de: { fields: ['Energie', 'Eiweiß', 'Kohlenhydrate', 'Zucker', 'Ballaststoffe', 'Fett gesamt', 'Gesättigte Fettsäuren', 'Natrium'], per100: 'pro 100 g', unknown: 'Nicht angegebene Nährwerte sind unbekannt und nicht gleich null.', missingPrefix: 'In diesem Eintrag nicht angegeben', limits: 'Produkteinträge können unvollständig, veraltet oder für eine andere regionale Rezeptur sein. Prüfen Sie die Verpackung, besonders bei Allergien.' },
  hi: { fields: ['ऊर्जा', 'प्रोटीन', 'कार्बोहाइड्रेट', 'शर्करा', 'आहार फाइबर', 'कुल वसा', 'संतृप्त वसा', 'सोडियम'], per100: 'प्रति 100 ग्राम', unknown: 'रिकॉर्ड में नहीं दिए गए पोषक मान अज्ञात हैं, शून्य नहीं।', missingPrefix: 'इस रिकॉर्ड में उपलब्ध नहीं', limits: 'उत्पाद रिकॉर्ड अधूरे, पुराने या किसी दूसरे क्षेत्र के संस्करण के हो सकते हैं। खासकर एलर्जी के लिए पैकेज का लेबल जाँचें।' },
  es: { fields: ['Energía', 'Proteínas', 'Carbohidratos', 'Azúcares', 'Fibra alimentaria', 'Grasa total', 'Grasa saturada', 'Sodio'], per100: 'por 100 g', unknown: 'Los valores nutricionales ausentes son desconocidos, no equivalen a cero.', missingPrefix: 'No indicado en este registro', limits: 'Los registros pueden estar incompletos, desactualizados o corresponder a otra formulación regional. Comprueba el envase, especialmente si hay alergias.' },
  ja: { fields: ['エネルギー', 'たんぱく質', '炭水化物', '糖類', '食物繊維', '脂質', '飽和脂肪', 'ナトリウム'], per100: '100 g あたり', unknown: '記録にない栄養値は不明であり、ゼロではありません。', missingPrefix: 'この記録に記載なし', limits: '商品データは不完全、古い、または別地域の配合の場合があります。特にアレルギーについては包装表示を確認してください。' },
  ko: { fields: ['에너지', '단백질', '탄수화물', '당류', '식이섬유', '총 지방', '포화 지방', '나트륨'], per100: '100g당', unknown: '기록에 없는 영양값은 0이 아니라 알 수 없는 값입니다.', missingPrefix: '이 기록에 표시되지 않음', limits: '제품 기록은 불완전하거나 오래되었거나 다른 지역의 배합일 수 있습니다. 특히 알레르기가 있다면 포장 표시를 확인하세요.' },
  zh: { fields: ['能量', '蛋白质', '碳水化合物', '糖', '膳食纤维', '总脂肪', '饱和脂肪', '钠'], per100: '每 100 克', unknown: '记录中缺失的营养数值是未知，而不是零。', missingPrefix: '此记录未提供', limits: '产品记录可能不完整、过时或属于其他地区的配方。请核对包装标签，尤其是过敏原信息。' }
};
const mineralNames = { en: ['Calcium', 'Iron'], fr: ['Calcium', 'Fer'], de: ['Calcium', 'Eisen'], hi: ['कैल्शियम', 'आयरन'], es: ['Calcio', 'Hierro'], ja: ['カルシウム', '鉄'], ko: ['칼슘', '철분'], zh: ['钙', '铁'] };
const allergenNames = {
  en: { milk: 'milk', eggs: 'eggs', gluten: 'gluten', peanuts: 'peanuts', soybeans: 'soy', sesame: 'sesame', fish: 'fish', 'tree-nuts': 'tree nuts', nuts: 'nuts', crustaceans: 'crustaceans', celery: 'celery', mustard: 'mustard', lupin: 'lupin', molluscs: 'molluscs' },
  fr: { milk: 'lait', eggs: 'œufs', gluten: 'gluten', peanuts: 'arachides', soybeans: 'soja', sesame: 'sésame', fish: 'poisson', 'tree-nuts': 'fruits à coque', nuts: 'fruits à coque', crustaceans: 'crustacés', celery: 'céleri', mustard: 'moutarde', lupin: 'lupin', molluscs: 'mollusques' },
  de: { milk: 'Milch', eggs: 'Eier', gluten: 'Gluten', peanuts: 'Erdnüsse', soybeans: 'Soja', sesame: 'Sesam', fish: 'Fisch', 'tree-nuts': 'Schalenfrüchte', nuts: 'Nüsse', crustaceans: 'Krebstiere', celery: 'Sellerie', mustard: 'Senf', lupin: 'Lupine', molluscs: 'Weichtiere' },
  hi: { milk: 'दूध', eggs: 'अंडे', gluten: 'ग्लूटेन', peanuts: 'मूंगफली', soybeans: 'सोया', sesame: 'तिल', fish: 'मछली', 'tree-nuts': 'मेवे', nuts: 'मेवे', crustaceans: 'क्रस्टेशियन', celery: 'अजवाइन', mustard: 'सरसों', lupin: 'ल्यूपिन', molluscs: 'मोलस्क' },
  es: { milk: 'leche', eggs: 'huevos', gluten: 'gluten', peanuts: 'cacahuetes', soybeans: 'soja', sesame: 'sésamo', fish: 'pescado', 'tree-nuts': 'frutos de cáscara', nuts: 'nueces', crustaceans: 'crustáceos', celery: 'apio', mustard: 'mostaza', lupin: 'altramuz', molluscs: 'moluscos' },
  ja: { milk: '乳', eggs: '卵', gluten: 'グルテン', peanuts: '落花生', soybeans: '大豆', sesame: 'ごま', fish: '魚', 'tree-nuts': '木の実', nuts: 'ナッツ', crustaceans: '甲殻類', celery: 'セロリ', mustard: 'マスタード', lupin: 'ルピナス', molluscs: '軟体動物' },
  ko: { milk: '우유', eggs: '달걀', gluten: '글루텐', peanuts: '땅콩', soybeans: '대두', sesame: '참깨', fish: '생선', 'tree-nuts': '견과류', nuts: '견과류', crustaceans: '갑각류', celery: '셀러리', mustard: '겨자', lupin: '루핀', molluscs: '연체동물' },
  zh: { milk: '牛奶', eggs: '鸡蛋', gluten: '麸质', peanuts: '花生', soybeans: '大豆', sesame: '芝麻', fish: '鱼', 'tree-nuts': '树坚果', nuts: '坚果', crustaceans: '甲壳类', celery: '芹菜', mustard: '芥末', lupin: '羽扇豆', molluscs: '软体动物' }
};

export function createFoodAnalysis(product, language = 'en', extraSources = []) {
  const c = reportCopy[language] || reportCopy.en;
  const terms = reportTerms[language] || reportTerms.en;
  const facts = product.reportedNutrition || {};
  const locale = ({ en: 'en-US', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', es: 'es-ES', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN' })[language] || 'en-US';
  const value = (key, unit = 'g') => `${Number(facts[key]).toLocaleString(locale, { maximumFractionDigits: 1 })} ${unit}`;
  const nutritionKeys = ['energyKcal', 'protein', 'carbs', 'sugars', 'fiber', 'fat', 'saturatedFat', 'sodium'];
  const nutrientLines = terms.fields.map((label, index) => facts[nutritionKeys[index]] == null ? null : `${label}: ${value(nutritionKeys[index], index === 0 ? 'kcal' : index === 7 ? 'mg' : 'g')}`).filter(Boolean);
  const missingNutrients = terms.fields.filter((_, index) => facts[nutritionKeys[index]] == null);
  const benefits = [['protein', 1], ['fiber', 4], ['calcium', -1], ['iron', -1]]
    .filter(([key]) => facts[key] > 0)
    .map(([key, field]) => `${field >= 0 ? terms.fields[field] : (mineralNames[language] || mineralNames.en)[key === 'calcium' ? 0 : 1]}: ${value(key)} ${terms.per100}.`);
  const translateAllergen = (name) => {
    const clean = String(name).toLowerCase().replace(/^[a-z]{2}:/, '').replaceAll('_', '-').trim();
    const names = allergenNames[language] || allergenNames.en;
    return names[clean] || names[clean.replace(/-.*$/, '')] || name;
  };
  const declared = product.allergens?.length ? product.allergens.map(translateAllergen).join(', ') : c.none;
  const traces = product.mayContain?.length ? product.mayContain.map(translateAllergen).join(', ') : c.noLabel;
  const ingredients = product.summary && !product.summary.startsWith('No ingredient') ? product.summary : c.noLabel;
  const report = [
    `${c.identity}: ${product.brand} ${product.name}${product.barcode ? ` (barcode ${product.barcode})` : ''}.`,
    `${c.nutrition}:\n${nutrientLines.length ? nutrientLines.join('\n') : c.noLabel}`,
    `${c.benefits}:\n${benefits.length ? benefits.join('\n') : c.noLabel}`,
    `${c.missing}: ${terms.missingPrefix}: ${missingNutrients.length ? missingNutrients.join(', ') : c.none}. ${terms.unknown} ${c.notDiagnose}`,
    `${c.ingredients}: ${ingredients}`,
    `${c.limits}: ${terms.limits}`
  ].join('\n\n');
  const allergyCheck = { contains: declared, fromIngredients: c.noLabel, mayContain: traces, evidence: c.source };
  const sources = [{ url: product.sourceUrl, title: c.source }, ...extraSources].filter((source, index, list) => source.url && list.findIndex((s) => s.url === source.url) === index);
  return { report, sources, allergyCheck, foodClassification: 'FOOD' };
}

export async function searchFoodWeb(query, language = 'en', signal) {
  const lang = ({ en: 'en', fr: 'fr', de: 'de', hi: 'hi', es: 'es', ja: 'ja', ko: 'ko', zh: 'zh' })[language] || 'en';
  const params = new URLSearchParams({ action: 'query', list: 'search', srsearch: query, format: 'json', origin: '*', srlimit: '5' });
  const response = await fetch(`https://${lang}.wikipedia.org/w/api.php?${params}`, { signal });
  if (!response.ok) throw new Error(`Wikipedia search failed (${response.status}).`);
  const data = await response.json();
  const pages = await Promise.all((data.query?.search || []).slice(0, 5).map(async (item) => {
    const summaryResponse = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(item.title)}`, { signal });
    if (!summaryResponse.ok) return null;
    const summary = await summaryResponse.json();
    return { title: summary.title || item.title, excerpt: summary.extract || '', url: summary.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(item.title.replaceAll(' ', '_'))}` };
  }));
  const sources = pages.filter(Boolean).map(({ title, url }) => ({ title, url }));
  const report = pages.filter((page) => page?.excerpt).map((page) => `${page.title}: ${page.excerpt}`).join('\n\n');
  const webLinks = [
    { title: `Google search: ${query}`, url: `https://www.google.com/search?q=${encodeURIComponent(`${query} food ingredients nutrition`)}` },
    { title: `Bing search: ${query}`, url: `https://www.bing.com/search?q=${encodeURIComponent(`${query} food ingredients nutrition`)}` }
  ];
  return { report: report || `No ${languageNames[language] || 'English'} Wikipedia summary was found. Use the linked web searches to check the exact product and region.`, sources: [...sources, ...webLinks] };
}

const number = (...values) => {
  for (const value of values) {
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
};

const g = (value) => number(value) == null ? 'N/A' : `${number(value).toFixed(1)}g`;
const color = (value, low, high) => value == null ? 'unknown' : value <= low ? 'green' : value <= high ? 'amber' : 'red';

export function mapOffProduct(p, language = 'en') {
  const n = p.nutriments || {};
  const metric = (key) => {
    const raw = n[key];
    if (raw === undefined || raw === null || raw === '') return null;
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : null;
  };
  const reportNutrition = {
    energyKcal: metric('energy-kcal_100g') ?? metric('energy-kcal_value'), protein: metric('proteins_100g'),
    carbs: metric('carbohydrates_100g'), sugars: metric('sugars_100g'), fiber: metric('fiber_100g'),
    fat: metric('fat_100g'), saturatedFat: metric('saturated-fat_100g'), sodium: metric('sodium_100g') == null ? null : metric('sodium_100g') * 1000,
    calcium: metric('calcium_100g'), iron: metric('iron_100g')
  };
  const calories = number(n['energy-kcal_100g'], n['energy-kcal_value']);
  const protein = number(n.proteins_100g);
  const carbs = number(n.carbohydrates_100g);
  const fiber = number(n.fiber_100g);
  const sugars = number(n.sugars_100g);
  const fat = number(n.fat_100g);
  const satFat = number(n['saturated-fat_100g']);
  const sodiumValue = number(n.sodium_100g);
  const sodium = sodiumValue == null ? null : sodiumValue * 1000;
  const grade = (p.nutriscore_grade || p.nutrition_grades || '').toUpperCase();
  const score = computeScoreFrom100g({ calories_kcal: calories, sugar_g: sugars, saturated_fat_g: satFat, salt_g: metric('salt_100g') ?? (sodiumValue == null ? null : sodiumValue * 2.5), fiber_g: fiber, protein_g: protein });
  const ingredients = (p.ingredients || []).map((item) => ({
    name: item.text || item.id || 'Ingredient',
    status: 'moderate',
    note: item.vegan === 'yes' ? 'Listed as vegan' : 'From product label'
  }));
  const nova = number(p.nova_group);
  const novaNames = ['Unknown', 'Unprocessed or minimally processed', 'Processed culinary ingredients', 'Processed food', 'Ultra-processed food'];
  const trafficLight = {
    calories: color(calories, 150, 300), fat: color(fat, 3, 17.5),
    satFat: color(satFat, 1.5, 5), sugars: color(sugars, 5, 22.5), salt: color(sodium, 120, 600)
  };
  const nutrition = {
    calories, caloriesDaily: calories == null ? null : Math.round(calories / 20), protein: g(protein), proteinDaily: protein == null ? null : Math.round(protein * 2),
    carbs: g(carbs), carbsDaily: carbs == null ? null : Math.round(carbs / 2.75), dietaryFiber: g(fiber), fiberDaily: fiber == null ? null : Math.round(fiber * 2.8),
    sugars: g(sugars), sugarsDaily: sugars == null ? null : Math.round(sugars * 4), addedSugars: g(n['added-sugars_100g']),
    totalFat: g(fat), fatDaily: fat == null ? null : Math.round(fat * 1.3), saturatedFat: g(satFat), satFatDaily: satFat == null ? null : Math.round(satFat * 5),
    sodium: sodium == null ? 'N/A' : `${Math.round(sodium)}mg`, sodiumDaily: sodium == null ? null : Math.round(sodium / 23), potassium: g(n.potassium_100g),
    calcium: g(n.calcium_100g), iron: g(n.iron_100g)
  };
  return {
    id: `off-${p.code || Date.now()}`, barcode: p.code || '', name: p[`product_name_${language}`] || p.product_name || p.product_name_en || 'Unnamed product',
    brand: p.brands || 'Brand not listed', category: (p.categories_tags || []).slice(-1)[0]?.replace(/^en:/, '') || 'Packaged food',
    servingSize: p.serving_size || '100g', raw_serving_size: p.serving_size || '', servingsPerPack: 1, netWeight: p.quantity || 'Not listed',
    image: p.image_front_url || p.image_url || '', healthScore: score, healthScoreBasis: score == null ? '' : 'FoodLens estimate from reported energy, sugars, saturated fat, and salt; partial fibre/protein data may adjust it. Not an official Nutri-Score.',
    healthRating: score == null ? 'Unavailable' : score >= 75 ? 'Good' : score >= 50 ? 'Average' : 'Poor', nutriScore: grade || '—',
    trafficLight, dietarySuitability: [p.ingredients_analysis_tags || []].flat().map((x) => x.split(':').pop()).filter(Boolean),
    allergens: (p.allergens_tags?.length
      ? p.allergens_tags.map((x) => x.replace(/^[a-z]{2}:/, '').replace(/-/g, ' '))
      : String(p.allergens || '').split(',').map((x) => x.trim()).filter(Boolean)),
    allergens_tags: Array.isArray(p.allergens_tags) ? p.allergens_tags : [],
    traces_tags: Array.isArray(p.traces_tags) ? p.traces_tags : [],
    nutriments: p.nutriments || {},
    ingredients,
    mayContain: (p.traces_tags?.length ? p.traces_tags.map((x) => x.replace(/^[a-z]{2}:/, '').replace(/-/g, ' ')) : String(p.traces || '').split(',').map((x) => x.trim()).filter(Boolean)),
    summary: p[`ingredients_text_${language}`] || p.ingredients_text || p.ingredients_text_en || 'No ingredient list is available for this product in Open Food Facts.',
    tags: (p.labels_tags || []).slice(0, 8).map((x) => x.replace(/^[a-z]{2}:/, '')),
    novaGroup: { level: nova, label: novaNames[nova] || 'Not reported', desc: nova ? `Open Food Facts NOVA group ${nova}.` : 'Processing group not reported.' },
    nutrition, reportedNutrition: reportNutrition,
    advantages: [], disadvantages: [], betterSwaps: [], dataSource: 'Open Food Facts',
    sourceUrl: `https://world.openfoodfacts.org/product/${p.code || ''}`,
    lastUpdated: p.last_modified_t ? new Date(p.last_modified_t * 1000).toLocaleDateString() : ''
  };
}

export const CANONICAL_ALLERGENS = [
  'milk', 'eggs', 'peanuts', 'tree nuts', 'soy', 'wheat/gluten',
  'fish', 'shellfish', 'sesame', 'mustard', 'celery', 'sulphites', 'lupin', 'molluscs'
];

const ALLERGEN_SYNONYMS = {
  milk: ['milk', 'dairy', 'lactose', 'whey', 'casein'],
  eggs: ['eggs', 'egg'],
  peanuts: ['peanuts', 'peanut', 'groundnut', 'groundnuts'],
  'tree nuts': ['tree nuts', 'nuts', 'almond', 'almonds', 'walnut', 'walnuts', 'cashew', 'cashews', 'hazelnut', 'hazelnuts', 'pecan', 'pecans', 'pistachio', 'pistachios', 'macadamia'],
  soy: ['soy', 'soya', 'soybean', 'soybeans'],
  'wheat/gluten': ['wheat/gluten', 'wheat', 'gluten', 'cereals containing gluten', 'barley', 'rye', 'oats'],
  fish: ['fish'],
  shellfish: ['shellfish', 'crustaceans', 'crustacean', 'shrimp', 'crab', 'lobster', 'prawn', 'prawns'],
  sesame: ['sesame', 'sesame seeds'],
  mustard: ['mustard'],
  celery: ['celery'],
  sulphites: ['sulphites', 'sulfites', 'sulphur dioxide', 'sulfur dioxide', 'sulphur dioxide and sulphites'],
  lupin: ['lupin'],
  molluscs: ['molluscs', 'mollusks']
};

function canonicalizeAllergen(tag) {
  const clean = String(tag || '').trim().replace(/^[a-z]{2}:/i, '').replace(/-/g, ' ').replace(/\s+/g, ' ').toLowerCase();
  if (!clean) return '';
  for (const [canonical, synonyms] of Object.entries(ALLERGEN_SYNONYMS)) {
    if (synonyms.some((term) => clean === term)) return canonical;
  }
  return clean;
}

function hasExactWord(text, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|\\b)${escaped}($|\\b)`, 'i').test(text);
}

function matchesAllergenTerm(userAllergy, candidate) {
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

export function computeAllergyAlert(userAllergies = [], allergens = {}) {
  const safeUser = Array.isArray(userAllergies) ? userAllergies.filter(Boolean) : [];
  const contains = Array.isArray(allergens?.contains) ? allergens.contains : [];
  const mayContain = Array.isArray(allergens?.may_contain) ? allergens.may_contain : [];
  return {
    danger: safeUser.filter((u) => contains.some((c) => matchesAllergenTerm(u, c))),
    caution: safeUser.filter((u) => mayContain.some((c) => matchesAllergenTerm(u, c)))
  };
}

function buildTrafficLightFrom100g(n100 = {}) {
  const light = (val, low, high) => (val == null || !Number.isFinite(val) ? 'unknown' : val <= low ? 'green' : val <= high ? 'amber' : 'red');
  return {
    calories: light(n100.calories_kcal, 150, 300),
    fat: light(n100.fat_g, 3, 17.5),
    satFat: light(n100.saturated_fat_g, 1.5, 5),
    sugars: light(n100.sugar_g, 5, 22.5),
    salt: light(n100.salt_g, 0.3, 1.5)
  };
}

function buildLegacyNutritionFrom100g(n100 = {}) {
  const fmt = (val, unit = 'g') => (val == null || !Number.isFinite(val) ? 'N/A' : `${Number(val).toFixed(1)}${unit}`);
  const sodiumMg = n100.sodium_mg != null && Number.isFinite(n100.sodium_mg)
    ? Math.round(n100.sodium_mg)
    : n100.salt_g != null && Number.isFinite(n100.salt_g) ? Math.round(n100.salt_g * 400) : null;
  return {
    calories: n100.calories_kcal != null && Number.isFinite(n100.calories_kcal) ? Math.round(n100.calories_kcal) : null,
    caloriesDaily: n100.calories_kcal != null ? Math.round(n100.calories_kcal / 20) : null,
    protein: fmt(n100.protein_g),
    proteinDaily: n100.protein_g != null ? Math.round(n100.protein_g * 2) : null,
    carbs: fmt(n100.carbs_g),
    carbsDaily: n100.carbs_g != null ? Math.round(n100.carbs_g / 2.75) : null,
    dietaryFiber: fmt(n100.fiber_g),
    fiberDaily: n100.fiber_g != null ? Math.round(n100.fiber_g * 2.8) : null,
    sugars: fmt(n100.sugar_g),
    sugarsDaily: n100.sugar_g != null ? Math.round(n100.sugar_g * 4) : null,
    addedSugars: 'N/A',
    totalFat: fmt(n100.fat_g),
    fatDaily: n100.fat_g != null ? Math.round(n100.fat_g * 1.3) : null,
    saturatedFat: fmt(n100.saturated_fat_g),
    satFatDaily: n100.saturated_fat_g != null ? Math.round(n100.saturated_fat_g * 5) : null,
    sodium: sodiumMg != null ? `${sodiumMg}mg` : 'N/A',
    sodiumDaily: sodiumMg != null ? Math.round(sodiumMg / 23) : null,
    salt: fmt(n100.salt_g),
    saltDaily: n100.salt_g != null ? Math.round((n100.salt_g / 6) * 100) : null
  };
}

function computeScoreFrom100g(n100 = {}, offProduct) {
  const keys = ['calories_kcal', 'sugar_g', 'saturated_fat_g', 'salt_g'];
  if (!keys.every((key) => Number.isFinite(n100[key]))) return null;
  const penalty = Math.min(n100.calories_kcal / 900, 1) * 20
    + Math.min(n100.sugar_g / 45, 1) * 20
    + Math.min(n100.saturated_fat_g / 10, 1) * 20
    + Math.min(n100.salt_g / 2, 1) * 20;
  const benefitInputs = [['fiber_g', 10], ['protein_g', 20]].filter(([key]) => Number.isFinite(n100[key]));
  const benefit = benefitInputs.length
    ? benefitInputs.reduce((total, [key, threshold]) => total + Math.min(n100[key] / threshold, 1) * (10 / benefitInputs.length), 0)
    : 0;
  return Math.max(0, Math.min(100, Math.round(100 - penalty + benefit)));
}

export async function analyzeProductWithApi({ imageDataUrl, offProduct, userAllergies = [], language = 'en', signal }) {
  console.info('[FoodLens] POST /api/analyze-product', { hasImage: Boolean(imageDataUrl), imageBytes: imageDataUrl?.length || 0, hasOffProduct: Boolean(offProduct) });
  let response;
  try {
  response = await fetch('/api/analyze-product', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      ...(imageDataUrl ? { imageDataUrl } : {}),
      ...(offProduct ? { offProduct } : {}),
      userAllergies,
      language
    })
  });
  } catch (error) {
    console.error('[FoodLens] /api/analyze-product request failed:', error);
    throw error;
  }
  console.info(`[FoodLens] /api/analyze-product response: ${response.status}`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error('[FoodLens] Product analysis API error:', response.status, payload?.error || 'No details');
    throw new Error(payload?.error || `Product analysis failed (${response.status}).`);
  }
  return payload;
}

const normalizeMatchText = (value = '') => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function similarity(a, b) {
  const left = [...new Set(normalizeMatchText(a).split(' ').filter(Boolean))];
  const right = new Set(normalizeMatchText(b).split(' ').filter(Boolean));
  if (!left.length || !right.size) return 0;
  return left.filter((word) => right.has(word)).length / left.length;
}

export function matchProductResults(results = [], identity = {}) {
  const brand = identity.brand || '';
  const name = identity.name || '';
  const variant = identity.variant || '';
  return results.map((product) => {
    if (identity.barcode && product.barcode && String(identity.barcode).replace(/\D/g, '') === String(product.barcode).replace(/\D/g, '')) return { product, confidence: 1 };
    const brandScore = brand ? similarity(brand, product.brand) : 0.5;
    const nameScore = Math.max(
      similarity(name, product.name),
      similarity(`${variant} ${identity.product || ''}`, product.name),
      similarity(identity.product || '', product.name)
    );
    const variantScore = variant ? similarity(variant, `${product.name} ${product.summary}`) : 0.5;
    return { product, confidence: Math.round((brandScore * 0.3 + nameScore * 0.55 + variantScore * 0.15) * 100) / 100 };
  }).filter((match) => match.confidence >= (brand ? 0.55 : 0.65)).sort((a, b) => b.confidence - a.confidence)[0] || null;
}

export function buildAnalyzedProduct({ analysis, offProduct, image, fileName, language = 'en', userAllergies = [] }) {
  const aiNutrients = analysis?.nutrients_per_100g || {};
  const reported = offProduct?.reportedNutrition || {};
  const database = {
    calories_kcal: reported.energyKcal, fat_g: reported.fat, saturated_fat_g: reported.saturatedFat,
    carbs_g: reported.carbs, sugar_g: reported.sugars, fiber_g: reported.fiber, protein_g: reported.protein,
    salt_g: reported.sodium == null ? null : reported.sodium * 2.5 / 1000,
    sodium_mg: reported.sodium ?? null
  };
  const nutrientKeys = Object.keys(database);
  const n100 = Object.fromEntries(nutrientKeys.map((key) => [key, aiNutrients[key] != null ? aiNutrients[key] : (database[key] ?? null)]));
  // Prefer a salt equivalent derived from the photographed label's sodium when
  // the label does not state salt. Do not pair label sodium with stale OFF salt.
  if (aiNutrients.salt_g == null && aiNutrients.sodium_mg != null) {
    n100.salt_g = aiNutrients.sodium_mg * 2.5 / 1000;
  }
  const score = computeScoreFrom100g(n100, offProduct);
  const allergens = analysis?.allergens || { contains: [], may_contain: [], source: 'unknown', confidence: 'low' };
  const allergy_alert = analysis?.allergy_alert || computeAllergyAlert(userAllergies, allergens);
  return {
    id: offProduct?.id || `ai-${Date.now()}`,
    barcode: offProduct?.barcode || '',
    name: analysis?.name || offProduct?.name || 'Food product',
    brand: analysis?.brand || offProduct?.brand || '',
    category: offProduct?.category || 'Packaged food',
    servingSize: analysis?.serving_size || offProduct?.servingSize || '100g',
    servingsPerPack: offProduct?.servingsPerPack || 1,
    netWeight: offProduct?.netWeight || 'Per 100g',
    image: image || offProduct?.image || '',
    healthScore: score,
    healthScoreBasis: score == null ? '' : 'FoodLens estimate from energy, sugars, saturated fat, and salt per 100 g; fibre and protein can adjust the result. Not an official Nutri-Score.',
    healthRating: score == null ? 'Unavailable' : score >= 75 ? 'Good' : score >= 50 ? 'Average' : 'Poor',
    nutriScore: offProduct?.nutriScore && offProduct.nutriScore !== '—' ? offProduct.nutriScore : '',
    trafficLight: buildTrafficLightFrom100g(n100),
    nutrients_per_100g: n100,
    nutrition: buildLegacyNutritionFrom100g(n100),
    allergens,
    allergy_alert,
    advantages: Array.isArray(analysis?.advantages) ? analysis.advantages : [],
    disadvantages: Array.isArray(analysis?.disadvantages) ? analysis.disadvantages : [],
    who_should_avoid: Array.isArray(analysis?.who_should_avoid) ? analysis.who_should_avoid : [],
    sources: Array.isArray(analysis?.sources) ? analysis.sources : [],
    ingredients: offProduct?.ingredients || [],
    betterSwaps: offProduct?.betterSwaps || [],
    novaGroup: offProduct?.novaGroup || null,
    summary: offProduct?.summary || '',
    dietarySuitability: offProduct?.dietarySuitability || [],
    tags: offProduct?.tags || [],
    dataSource: offProduct?.dataSource || '',
    sourceUrl: offProduct?.sourceUrl || '',
    lastUpdated: offProduct?.lastUpdated || '',
    analysisLanguage: language,
    rawAnalysis: analysis
  };
}

export function buildFallbackProductFromOff(offProduct, userAllergies = [], image = '', fileName = '', language = 'en') {
  const r = offProduct?.reportedNutrition || {};
  const n100 = {
    calories_kcal: r.energyKcal ?? null,
    fat_g: r.fat ?? null,
    saturated_fat_g: r.saturatedFat ?? null,
    carbs_g: r.carbs ?? null,
    sugar_g: r.sugars ?? null,
    fiber_g: r.fiber ?? null,
    protein_g: r.protein ?? null,
    salt_g: r.sodium != null ? Math.round((r.sodium / 1000) * 2.5 * 100) / 100 : null
  };
  const contains = [...new Set((Array.isArray(offProduct?.allergens) ? offProduct.allergens : []).map(canonicalizeAllergen).filter(Boolean))];
  const may_contain = [...new Set((Array.isArray(offProduct?.mayContain) ? offProduct.mayContain : []).map(canonicalizeAllergen).filter(Boolean))];
  const allergens = {
    contains,
    may_contain,
    source: contains.length || may_contain.length ? 'open_food_facts' : 'unknown',
    confidence: contains.length ? 'medium' : 'low'
  };
  return buildAnalyzedProduct({
    analysis: {
      name: offProduct?.name || 'Food product',
      brand: offProduct?.brand || '',
      serving_size: offProduct?.servingSize || '100g',
      nutrients_per_100g: n100,
      allergens,
      allergy_alert: computeAllergyAlert(userAllergies, allergens),
      advantages: [],
      disadvantages: [],
      who_should_avoid: [],
      sources: offProduct?.sourceUrl ? [{ title: 'Open Food Facts product record', url: offProduct.sourceUrl }] : []
    },
    offProduct,
    image: image || offProduct?.image || '',
    fileName,
    language,
    userAllergies
  });
}

async function readProductResponse(response, language = 'en') {
  if (!response.ok) throw new Error(`Food database request failed (${response.status}).`);
  const data = await response.json();
  if (data.status !== 1 || !data.product) return null;
  return mapOffProduct(data.product, language);
}

export async function lookupBarcode(code, signal, language = 'en') {
  const clean = code.replace(/\D/g, '');
  if (!/^\d{8,14}$/.test(clean)) throw new Error('Enter a valid 8–14 digit barcode.');
  const fields = `code,product_name,product_name_en,product_name_${language},brands,categories_tags,serving_size,quantity,image_front_url,image_url,nutriments,nutriscore_grade,nutrition_grades,nova_group,ingredients,ingredients_text,ingredients_text_en,ingredients_text_${language},allergens,allergens_tags,traces,traces_tags,labels_tags,ingredients_analysis_tags,last_modified_t`;
  const response = await fetch(`${BASE}/api/v2/product/${encodeURIComponent(clean)}.json?fields=${encodeURIComponent(fields)}`, { signal });
  return readProductResponse(response, language);
}

export async function searchFood(query, signal, language = 'en') {
  const fields = `code,product_name,product_name_en,product_name_${language},brands,categories_tags,serving_size,quantity,image_front_url,image_url,nutriments,nutriscore_grade,nutrition_grades,nova_group,ingredients,ingredients_text,ingredients_text_en,ingredients_text_${language},allergens,allergens_tags,traces,traces_tags,labels_tags,ingredients_analysis_tags,last_modified_t`;
  const params = new URLSearchParams({ search_terms: query, json: '1', page_size: '8', fields });
  const response = await fetch(`${BASE}/cgi/search.pl?${params}`, { signal });
  if (!response.ok) throw new Error(`Food database request failed (${response.status}).`);
  const data = await response.json();
  return (data.products || []).filter((p) => p.product_name || p[`product_name_${language}`]).map((p) => mapOffProduct(p, language));
}
