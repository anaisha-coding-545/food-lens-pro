import React from 'react';
import { Apple, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/uiTranslation';

export default function Footer({ onOpenHowItWorks, onOpenAbout, onResetToHome }) {
  const { language } = useLanguage();
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/30">
                <Apple className="w-6 h-6" />
              </div>
              <span className="font-black text-2xl tracking-tight text-white">
                Food<span className="text-brand-400">Lens</span>
              </span>
            </div>
            
            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              {t('footer.aboutDescription', language)}
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-400">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span>{t('footer.tagline', language)}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-100">{t('footer.quickLinks', language)}</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button 
                  onClick={onResetToHome}
                  className="hover:text-brand-400 transition-colors"
                >
                  {t('nav.home', language)}
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenHowItWorks}
                  className="hover:text-brand-400 transition-colors"
                >
                  {t('nav.howItWorks', language)}
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenAbout}
                  className="hover:text-brand-400 transition-colors"
                >
                  {t('footer.aboutFoodLens', language)}
                </button>
              </li>
              <li>
                <button 
                  onClick={onResetToHome}
                  className="hover:text-brand-400 transition-colors"
                >
                  {t('footer.sampleProducts', language)}
                </button>
              </li>
            </ul>
          </div>

          {/* Categories analyzed */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-100">{t('footer.categoriesCovered', language)}</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>{t('footer.categorySnacks', language)}</li>
              <li>{t('footer.categoryBiscuits', language)}</li>
              <li>{t('footer.categoryChocolate', language)}</li>
              <li>{t('footer.categoryMeals', language)}</li>
              <li>{t('footer.categoryDrinks', language)}</li>
              <li>{t('footer.categoryDairy', language)}</li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>{t('footer.copyright', language, { year: new Date().getFullYear() })}</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>{t('footer.madeForHealth', language)}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>{t('footer.transparentData', language)}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
