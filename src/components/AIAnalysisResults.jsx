import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Barcode,
  Check,
  ExternalLink,
  HelpCircle,
  LoaderCircle,
  Printer,
  RotateCcw,
  Search,
  Share2,
  Sparkles,
  Swords,
  Volume2,
  VolumeX
} from 'lucide-react';
import AllergenSection from './AllergenSection';
import AdvantagesCard from './AdvantagesCard';
import DisadvantagesCard from './DisadvantagesCard';
import DietaryProfileBar from './DietaryProfileBar';
import FoodDuelModal from './FoodDuelModal';
import HealthScoreGauge from './HealthScoreGauge';
import NutriScoreBadge from './NutriScoreBadge';
import NutritionFacts from './NutritionFacts';
import { soundFX } from '../utils/audio';

const localeFor = { en: 'en-US', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', es: 'es-ES', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN' };

function isSafeHttpUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function AIAnalysisResults({
  image,
  fileName,
  product,
  result,
  loading,
  error,
  onBack,
  onRetry,
  onRejectProduct,
  onScanBarcode,
  allProducts = [],
  onSwitchProduct,
  selectedDietaryPrefs = [],
  onToggleDietaryPref,
  language = 'en'
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDuelOpen, setIsDuelOpen] = useState(false);

  useEffect(() => {
    setConfirmed(false);
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    return () => window.speechSynthesis?.cancel();
  }, [language, result, product?.id]);

  useEffect(() => {
    if (!product || loading || error) return;
    if (product.healthScore >= 80) {
      soundFX.playSuccessChime();
      try {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#34D399', '#FBBF24']
        });
      } catch {}
    }
  }, [product?.id, loading, error]);

  const activeProduct = product;
  const activeAllergens = result?.allergens || activeProduct?.allergens || { contains: [], may_contain: [], source: 'unknown', confidence: 'low' };
  const activeAlert = result?.allergy_alert || activeProduct?.allergy_alert || { danger: [], caution: [] };
  const activeAdvantages = result?.advantages ?? activeProduct?.advantages ?? [];
  const activeDisadvantages = result?.disadvantages ?? activeProduct?.disadvantages ?? [];
  const activeWhoAvoid = result?.who_should_avoid ?? activeProduct?.who_should_avoid ?? [];
  const safeSources = (result?.sources ?? activeProduct?.sources ?? []).filter((s) => isSafeHttpUrl(s?.url));

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window) || !activeProduct) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const parts = [
      `${activeProduct.brand ? `${activeProduct.brand} ` : ''}${activeProduct.name}`,
      activeAlert.danger?.length ? `Allergen alert! Contains: ${activeAlert.danger.join(', ')}` : '',
      activeAlert.caution?.length ? `May contain your allergen: ${activeAlert.caution.join(', ')}` : '',
      activeAllergens.contains?.length ? `Contains: ${activeAllergens.contains.join(', ')}` : '',
      activeAllergens.may_contain?.length ? `May contain: ${activeAllergens.may_contain.join(', ')}` : '',
      activeAdvantages.length ? `Advantages: ${activeAdvantages.map((a) => (typeof a === 'string' ? a : a.title)).join('. ')}` : '',
      activeDisadvantages.length ? `Disadvantages: ${activeDisadvantages.map((d) => (typeof d === 'string' ? d : d.title)).join('. ')}` : '',
      activeWhoAvoid.length ? `Who should avoid: ${activeWhoAvoid.join('. ')}` : ''
    ].filter(Boolean);
    const utterance = new SpeechSynthesisUtterance(parts.join('. '));
    utterance.lang = localeFor[language] || 'en-US';
    const matchingVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith(utterance.lang.toLowerCase()));
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleShare = () => {
    if (!activeProduct) return;
    const textToShare = `FoodLens Report for ${activeProduct.name}${activeProduct.brand ? ` (${activeProduct.brand})` : ''}: Health Score ${activeProduct.healthScore}/100.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToShare);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const displayImage = image || activeProduct?.image || '';
  const hasNutriScore = activeProduct?.nutriScore && ['A', 'B', 'C', 'D', 'E'].includes(activeProduct.nutriScore.toUpperCase());

  return (
    <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Top toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/80">
        <button
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 text-sm font-bold text-slate-800 shadow-sm hover:bg-stone-50 self-start"
        >
          <ArrowLeft className="w-4 h-4 text-brand-600" />
          <span>Analyze Another Product</span>
        </button>

        {activeProduct && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={toggleSpeech}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-bold text-stone-700 hover:bg-stone-50"
              aria-pressed={isSpeaking}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeaking ? 'Stop speaking' : 'Listen to report'}</span>
            </button>

            <button
              onClick={() => setIsDuelOpen(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 text-xs font-bold text-white shadow-sm"
            >
              <Swords className="w-4 h-4" />
              <span>Food Duel</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-brand-600" /> : <Share2 className="w-3.5 h-3.5 text-stone-400" />}
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <Printer className="w-3.5 h-3.5 text-stone-400" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        )}
      </div>

      {/* Loading notice (when not covered by ScanningOverlay) */}
      {loading && (
        <div className="rounded-2xl bg-brand-50 border border-brand-200 p-5 flex gap-3 items-center text-sm text-brand-900">
          <LoaderCircle className="w-5 h-5 shrink-0 animate-spin" />
          <span>Analyzing packaging, allergens, nutrients, and web sources…</span>
        </div>
      )}

      {/* Friendly error notice (still shows fallback OFF data below when available) */}
      {error && (
        <div role="alert" className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="font-bold">{error}</p>
            {activeProduct && (
              <p className="text-xs text-rose-800">Showing available Open Food Facts product data below.</p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {onScanBarcode && (
              <button onClick={onScanBarcode} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-brand-700 px-3.5 text-xs font-bold text-white hover:bg-brand-800">
                <Barcode className="w-3.5 h-3.5" /><span>Scan barcode</span>
              </button>
            )}
            {onRetry && (
              <button
                onClick={onRetry}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-rose-700 px-3.5 text-xs font-bold text-white hover:bg-rose-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry analysis</span>
              </button>
            )}
            {onRejectProduct && (
              <button
                onClick={() => onRejectProduct(activeProduct?.name || '')}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-3.5 text-xs font-bold text-rose-900 hover:bg-rose-100"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search manually</span>
              </button>
            )}
          </div>
        </div>
      )}

          {activeProduct && (
        <>
          {/* Product Confirmation Bar */}
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
              <HelpCircle className="w-4 h-4 text-brand-600 shrink-0" />
              <span>Is this the correct product?</span>
              {confirmed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                  <Check className="w-3 h-3" />
                  <span>Confirmed</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmed(true)}
                className={`min-h-9 px-3.5 rounded-xl text-xs font-bold border transition-all ${
                  confirmed
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                Yes, correct
              </button>
              {onRejectProduct && (
                <button
                  type="button"
                  onClick={() => onRejectProduct(activeProduct.name || '')}
                  className="min-h-9 px-3.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-800 border border-stone-200 hover:bg-stone-200 transition-all"
                >
                  No, pick another product
                </button>
              )}
            </div>
          </div>

          {/* 1. Product Identification Card */}
          {['identified_data_incomplete', 'identification_uncertain'].includes(activeProduct.analysisState) && (
            <div role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
              <p className="font-bold">{activeProduct.analysisState === 'identification_uncertain' ? 'Product identification is uncertain.' : 'Product identified, but verified nutrition information is unavailable.'}</p>
              <p className="mt-1 text-xs">Identification confidence: {activeProduct.identificationConfidence || 'unknown'}. {activeProduct.dataSource === 'Open Food Facts' ? 'The product matched, but its nutrition record is incomplete.' : 'No matching Open Food Facts record was verified.'} Check the package label or provide a clearer back label.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {onScanBarcode && <button onClick={onScanBarcode} className="rounded-lg bg-amber-900 px-3 py-2 text-xs font-bold text-white">Scan barcode</button>}
                {onRejectProduct && <button onClick={() => onRejectProduct(activeProduct.name || '')} className="rounded-lg border border-amber-400 bg-white px-3 py-2 text-xs font-bold">Search manually</button>}
                {onBack && <button onClick={onBack} className="rounded-lg border border-amber-400 bg-white px-3 py-2 text-xs font-bold">Upload another label photo</button>}
              </div>
            </div>
          )}
          <div className="bg-white rounded-[32px] border border-stone-200/90 shadow-md p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-full max-w-[280px] aspect-square rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/90 shadow-inner">
                  {displayImage ? (
                    <img src={displayImage} alt={activeProduct.name} className="w-full h-full object-contain bg-stone-100" />
                  ) : (
                    <div className="grid h-full w-full place-items-center p-6 text-center text-xs text-stone-500">
                      No product image available.
                    </div>
                  )}
                  {activeProduct.servingSize && (
                    <span data-no-translate className="absolute bottom-3 left-3 bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-xl">
                      Serving: {activeProduct.servingSize}
                    </span>
                  )}
                  {activeProduct.barcode && (
                    <span data-no-translate className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 text-[10px] font-mono px-2 py-0.5 rounded-lg border border-stone-200 flex items-center gap-1">
                      <Barcode className="w-3 h-3 text-stone-500" />
                      {activeProduct.barcode}
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 text-brand-800 border border-brand-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Product Identification</span>
                  </span>
                  {activeProduct.netWeight && activeProduct.netWeight !== 'Not listed' && (
                    <span data-no-translate className="text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                      {activeProduct.netWeight}
                    </span>
                  )}
                </div>

                <div>
                  {activeProduct.brand && (
                    <p data-no-translate className="text-sm font-bold text-brand-700 tracking-wide uppercase">
                      {activeProduct.brand}
                    </p>
                  )}
                  <h1 data-no-translate className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mt-1">
                    {activeProduct.name}
                  </h1>
                  {fileName && (
                    <p data-no-translate className="text-xs text-stone-400 mt-1 truncate">{fileName}</p>
                  )}
                </div>

                {activeProduct.summary && (
                  <p data-no-translate className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {activeProduct.summary}
                  </p>
                )}

                <div className="flex items-center gap-4 flex-wrap pt-1">
                  {hasNutriScore && <NutriScoreBadge score={activeProduct.nutriScore} />}
                  <span className="text-xs font-semibold text-stone-500 border border-stone-200 bg-stone-50 px-2.5 py-1 rounded-xl">
                    Not medical advice.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-3 flex justify-center">
                <div className="w-full max-w-xs">
                  {activeProduct.healthScore != null ? <><HealthScoreGauge score={activeProduct.healthScore} rating={activeProduct.healthRating} /><p className="mt-2 text-center text-[11px] text-stone-500">{activeProduct.healthScoreBasis || 'FoodLens estimate; not an official Nutri-Score.'}</p></> : <p className="rounded-xl bg-stone-50 p-4 text-center text-sm text-stone-600">FoodLens score unavailable: not enough verified nutrition data.</p>}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Allergens (Highest Priority - TOP above nutrients) */}
          <AllergenSection allergens={activeAllergens} allergyAlert={activeAlert} />

          {/* Personal Dietary Goals Bar */}
          <DietaryProfileBar
            selectedPrefs={selectedDietaryPrefs}
            onTogglePref={onToggleDietaryPref}
            currentProduct={activeProduct}
          />

          {/* 3. Nutrients */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 text-xs text-stone-700">
            <p><strong>Product identification:</strong> {activeProduct.identificationConfidence || 'not reported'} confidence.</p>
            <p className="mt-1"><strong>Nutrition data:</strong> {activeProduct.dataVerification || activeProduct.dataSource || 'Source not reported'}.</p>
            {activeProduct.nutritionConflicts?.length > 0 && (
              <div role="status" className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-950">
                <p className="font-bold">Package label and Open Food Facts differ. The displayed value uses the package image when readable.</p>
                <ul className="mt-1 list-inside list-disc">
                  {activeProduct.nutritionConflicts.map((item) => <li key={item.nutrient}>{item.nutrient}: package {item.label_value} vs database {item.open_food_facts_value} {item.unit}</li>)}
                </ul>
              </div>
            )}
          </div>
          <NutritionFacts product={activeProduct} />

          {/* 4. Advantages & Disadvantages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <AdvantagesCard advantages={activeAdvantages} />
            <DisadvantagesCard disadvantages={activeDisadvantages} whoShouldAvoid={activeWhoAvoid} />
          </div>

          {/* 5. Web Sources */}
          <aside className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">Sources & Verification</h2>
            {safeSources.length > 0 ? (
              <ul className="space-y-2">
                {safeSources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-start gap-2 text-sm font-semibold text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-brand-950 break-all"
                    >
                      <ExternalLink className="mt-1 w-3.5 h-3.5 shrink-0" />
                      <span data-no-translate className="break-words">{source.title || source.url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-stone-500">No external web source URLs were returned for this product.</p>
            )}
            <p className="text-xs text-stone-500 pt-2 border-t border-stone-100">
              Not medical advice. Always verify ingredients, allergens, and nutrition facts on the physical package label.
            </p>
          </aside>

          {/* Food Duel Modal */}
          <FoodDuelModal
            isOpen={isDuelOpen}
            onClose={() => setIsDuelOpen(false)}
            productA={activeProduct}
            allProducts={allProducts}
            onSelectForView={onSwitchProduct}
          />
        </>
      )}
    </section>
  );
}
