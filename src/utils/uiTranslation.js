export const APP_LANGUAGES = [
  { id: 'en', name: 'English', locale: 'en-US' },
  { id: 'fr', name: 'Français', locale: 'fr-FR' },
  { id: 'de', name: 'Deutsch', locale: 'de-DE' },
  { id: 'hi', name: 'हिन्दी', locale: 'hi-IN' },
  { id: 'es', name: 'Español', locale: 'es-ES' },
  { id: 'ja', name: '日本語', locale: 'ja-JP' },
  { id: 'ko', name: '한국어', locale: 'ko-KR' },
  { id: 'zh', name: '中文', locale: 'zh-CN' }
];

export const TRANSLATION_WARNINGS = {
  en: 'The full site could not be translated. Add OPENAI_API_KEY to the project .env file and restart the server.',
  fr: 'Le site n’a pas pu être entièrement traduit. Ajoutez OPENAI_API_KEY au fichier .env du projet, puis redémarrez le serveur.',
  de: 'Die Website konnte nicht vollständig übersetzt werden. Fügen Sie OPENAI_API_KEY zur Projektdatei .env hinzu und starten Sie den Server neu.',
  hi: 'पूरी वेबसाइट का अनुवाद नहीं हो सका। प्रोजेक्ट की .env फ़ाइल में OPENAI_API_KEY जोड़ें और सर्वर रीस्टार्ट करें।',
  es: 'No se pudo traducir todo el sitio. Añade OPENAI_API_KEY al archivo .env del proyecto y reinicia el servidor.',
  ja: 'サイト全体を翻訳できませんでした。プロジェクトの.envファイルにOPENAI_API_KEYを追加し、サーバーを再起動してください。',
  ko: '사이트 전체를 번역하지 못했습니다. 프로젝트 .env 파일에 OPENAI_API_KEY를 추가하고 서버를 다시 시작하세요.',
  zh: '无法翻译整个网站。请将 OPENAI_API_KEY 添加到项目的 .env 文件，然后重启服务器。'
};

const CHUNK_SIZE = 35;

function readCache(language) {
  try { return JSON.parse(localStorage.getItem(`foodlens_translations_${language}`) || '{}'); }
  catch { return {}; }
}

async function translateBatch(language, strings) {
  const response = await fetch('/api/translate-ui', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language, strings })
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || 'Translation request failed.');
  if (!Array.isArray(payload.translations) || payload.translations.length !== strings.length) {
    throw new Error('Translation service returned an incomplete result.');
  }
  return payload.translations;
}

export function localizeRenderedApp(root, language, onError) {
  const languageInfo = APP_LANGUAGES.find((item) => item.id === language) || APP_LANGUAGES[0];
  document.documentElement.lang = languageInfo.locale;
  document.title = language === 'en' ? 'FoodLens – Smart Food Analyzer | Know What You Eat' : 'FoodLens';
  if (!root || language === 'en') return () => {};

  const textTranslations = readCache(language);
  const failed = new Set();
  const pending = new Set();
  const translatedText = new WeakMap();
  const translatedAttributes = new WeakMap();
  const modifiedTargets = [];
  let timer;
  let active = true;

  const applyText = (target, translated) => {
    if (!active || !target.node.isConnected || target.get() !== target.sourceValue || !translated) return;
    translatedText.set(target.node, translated);
    target.set(target.render ? target.render(translated) : translated);
    modifiedTargets.push({ target, translatedValue: target.get() });
  };

  const run = async (targets) => {
    const cacheMisses = [...new Set(targets.map((target) => target.original))]
      .filter((value) => !Object.hasOwn(textTranslations, value) && !failed.has(value) && !pending.has(value));

    for (let i = 0; i < cacheMisses.length; i += CHUNK_SIZE) {
      const batch = cacheMisses.slice(i, i + CHUNK_SIZE);
      batch.forEach((value) => pending.add(value));
      try {
        const translations = await translateBatch(language, batch);
        batch.forEach((original, index) => { textTranslations[original] = translations[index] || original; });
        try { localStorage.setItem(`foodlens_translations_${language}`, JSON.stringify(textTranslations)); } catch { /* Keep translations for this page even when storage is full. */ }
      } catch (error) {
        batch.forEach((original) => failed.add(original));
        if (active) onError?.(error.message);
        console.warn('Could not translate app text:', error.message);
      } finally {
        batch.forEach((value) => pending.delete(value));
      }
    }

    for (const target of targets) {
      const translated = textTranslations[target.original];
      if (!translated || translated === target.original) continue;
      if (target.kind === 'text') {
        applyText(target, translated);
      } else if (active && target.node.isConnected && target.get() === target.sourceValue) {
        const byAttribute = translatedAttributes.get(target.node) || {};
        byAttribute[target.attribute] = translated;
        translatedAttributes.set(target.node, byAttribute);
        target.set(translated);
        modifiedTargets.push({ target, translatedValue: translated });
      }
    }
    if (cacheMisses.length && active) setTimeout(collect, 0);
  };

  const collect = () => {
    if (!active) return;
    const targets = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      const sourceValue = node.nodeValue || '';
      const value = sourceValue.trim();
      if (!parent || !value || parent.closest('script,style,textarea,code,pre,[data-no-translate]')) continue;
      if (translatedText.get(node) === value) continue;
      const leading = sourceValue.match(/^\s*/)?.[0] || '';
      const trailing = sourceValue.match(/\s*$/)?.[0] || '';
      targets.push({ kind: 'text', node, original: value, sourceValue, get: () => node.nodeValue, set: (text) => { node.nodeValue = text; }, render: (text) => `${leading}${text}${trailing}` });
    }

    root.querySelectorAll('*').forEach((element) => {
      if (element.closest('script,style,[data-no-translate]')) return;
      for (const attribute of ['placeholder', 'title', 'aria-label', 'alt']) {
        const value = element.getAttribute(attribute);
        if (!value || translatedAttributes.get(element)?.[attribute] === value) continue;
        targets.push({ kind: 'attribute', node: element, attribute, original: value, sourceValue: value, get: () => element.getAttribute(attribute), set: (text) => element.setAttribute(attribute, text) });
      }
    });
    if (targets.length) void run(targets);
  };

  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(collect, 180);
  });
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'] });
  collect();

  return () => {
    active = false;
    clearTimeout(timer);
    observer.disconnect();
    for (const { target, translatedValue } of modifiedTargets) {
      if (target.node.isConnected && target.get() === translatedValue) target.set(target.sourceValue);
    }
  };
}
