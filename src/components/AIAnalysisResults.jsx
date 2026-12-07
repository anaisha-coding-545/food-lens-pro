import React, { useEffect, useState } from 'react';
import { AlertTriangle, ArrowLeft, ExternalLink, LoaderCircle, Search, Sparkles, Volume2, VolumeX } from 'lucide-react';

const localeFor = { en: 'en-US', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', es: 'es-ES', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN' };

export default function AIAnalysisResults({ image, fileName, result, loading, error, onBack, onRetry, language = 'en' }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  useEffect(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    return () => window.speechSynthesis?.cancel();
  }, [language, result]);

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const allergy = result?.allergyCheck || {};
    const text = [allergy.contains, allergy.fromIngredients, allergy.mayContain, result?.report].filter(Boolean).join('. ');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = localeFor[language] || 'en-US';
    const matchingVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith(utterance.lang.toLowerCase()));
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-5">
      <button onClick={onBack} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50">
        <ArrowLeft className="w-4 h-4"/> Back to products
      </button>

      <div className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start">
        <div className="rounded-3xl border border-stone-200 bg-white p-3 shadow-sm">
          {image ? <img src={image} alt="Food product" className="w-full max-h-[55vh] rounded-2xl bg-stone-100 object-contain"/> : <div className="grid min-h-64 place-items-center rounded-2xl bg-stone-100 p-6 text-center text-sm text-stone-500">No product image is available in the food record.</div>}
          <p className="px-2 pt-3 pb-1 text-xs font-medium text-stone-500 truncate">{fileName}</p>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-7 shadow-sm space-y-5 min-w-0">
          <header className="flex items-start gap-3">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center"><Sparkles className="w-5 h-5"/></div>
            <div><h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Food product report</h1><p className="mt-1 text-xs sm:text-sm text-stone-500">Product data record with linked web sources</p></div>
          </header>

          {loading && <div className="rounded-2xl bg-brand-50 border border-brand-100 p-5 flex gap-3 items-center text-sm text-brand-900"><LoaderCircle className="w-5 h-5 shrink-0 animate-spin"/><span>Reading the package and searching the web for matching product information…</span></div>}

          {error && <div role="alert" className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-900 space-y-3"><p>{error}</p><button onClick={onRetry} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-rose-700 px-3 text-xs font-bold text-white hover:bg-rose-800"><Search className="w-4 h-4"/> Retry analysis</button></div>}

          {result && <>
            <section className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 space-y-3" aria-labelledby="allergen-heading">
              <h2 id="allergen-heading" className="flex items-center gap-2 text-sm font-extrabold text-amber-950"><AlertTriangle className="w-4 h-4 shrink-0"/> Allergen information</h2>
              <div className="grid gap-3 sm:grid-cols-2 text-xs leading-5">
                <div><p className="font-bold text-amber-950">Declared allergens</p><p className="text-amber-900" data-no-translate>{result.allergyCheck?.contains || 'Not readable or not found in the report.'}</p></div>
                <div><p className="font-bold text-amber-950">Allergens in visible ingredients</p><p className="text-amber-900" data-no-translate>{result.allergyCheck?.fromIngredients || 'Not readable or not found in the report.'}</p></div>
                <div><p className="font-bold text-amber-950">May contain / cross-contact</p><p className="text-amber-900" data-no-translate>{result.allergyCheck?.mayContain || 'Not readable or not found in the report.'}</p></div>
                <div><p className="font-bold text-amber-950">Evidence and confidence</p><p className="text-amber-900" data-no-translate>{result.allergyCheck?.evidence || 'Unconfirmed. Check the package label.'}</p></div>
              </div>
              <p className="text-[11px] leading-5 text-amber-900">Do not use an unreadable label or missing database entry as proof that a product is allergen-free.</p>
            </section>
            <div className="flex justify-end">
              <button onClick={toggleSpeech} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 text-xs font-bold text-stone-700 hover:bg-stone-50" aria-pressed={isSpeaking}>
                {isSpeaking ? <VolumeX className="w-4 h-4"/> : <Volume2 className="w-4 h-4"/>}{isSpeaking ? 'Stop speaking' : 'Listen to report'}
              </button>
            </div>
            <article data-no-translate className="text-sm leading-7 text-stone-700 space-y-4">
              {result.report.split(/\n{2,}/).filter(Boolean).map((paragraph, index) => {
                const clean = paragraph.replace(/^\s*#{1,6}\s*/, '');
                const isHeading = /^\d+[.)]\s|^[A-Z][^\n]{0,75}:$/.test(clean);
                return isHeading
                  ? <h2 key={index} className="pt-1 text-sm font-extrabold text-slate-900">{clean}</h2>
                  : <p key={index} className="whitespace-pre-wrap break-words">{clean}</p>;
              })}
            </article>
            {!!result.sources?.length && <aside className="border-t border-stone-200 pt-4 space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wide text-stone-500">Web sources</h2>
              <ul className="space-y-2">{result.sources.map((source) => <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-start gap-2 text-sm font-semibold text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-brand-950 break-all">
                  <ExternalLink className="mt-1 w-3.5 h-3.5 shrink-0"/><span className="break-words">{source.title}</span>
                </a>
              </li>)}</ul>
            </aside>}
            <p className="text-[11px] leading-5 text-stone-500">AI interpretation can misread packaging or find a similar product. Confirm ingredients, allergens, and nutrition against the physical package and linked sources.</p>
          </>}
        </div>
      </div>
    </section>
  );
}
