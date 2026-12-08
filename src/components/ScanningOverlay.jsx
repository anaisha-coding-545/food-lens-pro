import React, { useEffect } from 'react';
import { Scan } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/uiTranslation';

export default function ScanningOverlay({ imageUrl }) {
  const { language } = useLanguage();
  useEffect(() => { soundFX.playScanBeep(); }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
      <div role="status" aria-live="polite" className="relative w-full max-w-md overflow-hidden rounded-3xl border border-stone-800 bg-stone-900 p-6 text-center text-white shadow-2xl sm:p-8">
        <div className="pointer-events-none absolute -left-20 -top-20 h-44 w-44 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-44 w-44 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="relative mx-auto mb-6 flex h-44 w-44 items-center justify-center overflow-hidden rounded-2xl border-2 border-brand-500/60 bg-black shadow-lg shadow-brand-500/20">
          {imageUrl ? <img src={imageUrl} alt={t('analysis.scanning', language)} className="h-full w-full object-contain" /> : <Scan className="h-12 w-12 animate-pulse text-brand-400" />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-brand-400/15 to-transparent" />
          <div className="laser-scanner absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent shadow-[0_0_15px_#10B981]" />
        </div>
        <div className="relative flex items-center justify-center gap-2">
          <Scan className="h-4 w-4 animate-spin text-brand-400" />
          <h2 className="text-lg font-bold text-stone-100">{t('analysis.scanning', language)}</h2>
        </div>
        <p className="relative mt-2 text-sm text-brand-200">{t('analysis.identifying', language)}</p>
        <div className="relative mt-5 h-2 overflow-hidden rounded-full border border-stone-700 bg-stone-800" aria-label="Analysis in progress">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-brand-500 to-teal-400" />
        </div>
      </div>
    </div>
  );
}
