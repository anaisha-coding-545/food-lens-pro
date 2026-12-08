import React, { useState } from 'react';
import { Apple, Sparkles, HelpCircle, Info, Scan, Volume2, VolumeX, History, Barcode, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/uiTranslation';

export default function Navbar({ 
  onOpenHowItWorks, 
  onOpenAbout, 
  onResetToHome, 
  activeView,
  onOpenHistory,
  historyCount = 0,
  onOpenBarcode,
  onOpenSettings
}) {
  const { language } = useLanguage();
  const [isReading, setIsReading] = useState(false);

  const toggleReadPage = () => {
    if (!('speechSynthesis' in window)) return;
    if (isReading) { window.speechSynthesis.cancel(); setIsReading(false); return; }
    const text = document.querySelector('main')?.innerText?.trim();
    if (!text) return;
    const locales = { en: 'en-US', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', es: 'es-ES', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN' };
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 12000));
    utterance.lang = locales[language] || 'en-US';
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith(utterance.lang.toLowerCase()));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);
    setIsReading(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          
          {/* Logo & Brand Name */}
          <button 
            onClick={onResetToHome}
            className="flex items-center gap-2 sm:gap-3 min-w-0 group text-left focus:outline-none"
            aria-label={t('nav.foodLensHome', language)}
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 rounded-2xl bg-gradient-to-tr from-brand-700 via-brand-600 to-brand-400 p-0.5 shadow-md shadow-brand-600/20 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <div className="relative">
                  <Apple className="w-6 h-6 text-brand-600 group-hover:rotate-6 transition-transform duration-300" />
                  <Sparkles className="w-3 h-3 text-amber-500 absolute -top-1 -right-1 animate-pulse" />
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-brand-700 transition-colors">
                  Food<span className="text-brand-600">Lens</span>
                </span>
                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-brand-100 text-brand-800 border border-brand-200">
                  v2.0 Pro
                </span>
              </div>
              <p className="text-xs text-stone-500 font-medium hidden sm:block">{t('nav.smartAnalyzer', language)}</p>
            </div>
          </button>

          {/* Navigation Items */}
          <nav aria-label={t('nav.primary', language)} className="flex items-center gap-0.5 sm:gap-2 flex-shrink-0">
            <button
              onClick={onResetToHome}
              className={`hidden sm:inline-flex px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                activeView === 'home'
                  ? 'text-brand-800 bg-brand-100/70 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {t('nav.home', language)}
            </button>

            <button
              onClick={onOpenHowItWorks}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all"
            >
              <HelpCircle className="w-4 h-4 text-brand-600" />
              <span>{t('nav.howItWorks', language)}</span>
            </button>

            <button
              onClick={onOpenAbout}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all"
            >
              <Info className="w-4 h-4 text-brand-600" />
              <span>{t('nav.about', language)}</span>
            </button>

            {/* History Drawer Trigger */}
            <button
              onClick={onOpenHistory}
              className="relative p-2 sm:px-3 sm:py-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 text-sm font-semibold flex items-center gap-1.5 transition-all"
              title={t('nav.recentHistory', language)}
            >
              <History className="w-4 h-4 text-stone-500" />
              <span className="hidden sm:inline">{t('nav.history', language)}</span>
              {historyCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                  {historyCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenSettings}
              className={`p-2 sm:px-3 sm:py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-all ${activeView === 'settings' ? 'bg-brand-100 text-brand-800' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'}`}
              title={t('nav.settings', language)}
              aria-label={t('nav.settings', language)}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden min-[430px]:inline xl:inline">{t('nav.settings', language)}</span>
            </button>

            <button onClick={toggleReadPage} className="hidden sm:inline-flex p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors" title={isReading ? t('nav.stopReading', language) : t('nav.readAloud', language)} aria-label={isReading ? t('nav.stopReading', language) : t('nav.readAloud', language)}>
              {isReading ? <VolumeX className="w-4 h-4 text-brand-700"/> : <Volume2 className="w-4 h-4 text-brand-600"/>}
            </button>

            {/* Barcode Quick Trigger */}
            <button
              onClick={onOpenBarcode}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-semibold text-xs border border-stone-200 transition-colors"
              title={t('nav.scanBarcode', language)}
            >
              <Barcode className="w-4 h-4 text-brand-600" />
              <span>{t('nav.barcode', language)}</span>
            </button>

            {/* Primary CTA in Navbar */}
            <button
              onClick={onResetToHome}
              className="ml-0.5 sm:ml-2 inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-semibold text-[11px] sm:text-sm shadow-md shadow-brand-600/25 transition-all"
            >
              <Scan className="w-4 h-4" />
              <span>{t('nav.scanFood', language)}</span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
}
