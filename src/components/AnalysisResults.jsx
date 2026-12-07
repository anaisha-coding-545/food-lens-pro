import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Share2, 
  Printer, 
  Check, 
  Tag, 
  RotateCcw,
  Bookmark,
  Swords,
  Barcode,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

import AllergenSection from './AllergenSection';
import HealthScoreGauge from './HealthScoreGauge';
import AdvantagesCard from './AdvantagesCard';
import DisadvantagesCard from './DisadvantagesCard';
import NutritionFacts from './NutritionFacts';
import NutriScoreBadge from './NutriScoreBadge';
import DietaryProfileBar from './DietaryProfileBar';
import FoodDuelModal from './FoodDuelModal';
import { soundFX } from '../utils/audio';

function isSafeHttpUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function AnalysisResults({ 
  product, 
  onAnalyzeAnother, 
  onRejectProduct,
  allProducts = [], 
  onSwitchProduct,
  selectedDietaryPrefs = [],
  onToggleDietaryPref
}) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [isDuelOpen, setIsDuelOpen] = useState(false);

  // Trigger celebration confetti & audio chime if product is rated Excellent (>=80)
  useEffect(() => {
    setConfirmed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (product.healthScore >= 80) {
      soundFX.playSuccessChime();
      try {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#34D399', '#FBBF24']
        });
      } catch (e) {
        // Confetti catch
      }
    }
  }, [product]);

  const handleShare = () => {
    const textToShare = `FoodLens Report for ${product.name} (${product.brand}): Health Score ${product.healthScore}/100 [${product.healthRating}], Nutri-Score ${product.nutriScore || 'N/A'}. Analyzed with FoodLens!`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToShare);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const normalizedAllergens = Array.isArray(product.allergens)
    ? { contains: product.allergens, may_contain: product.mayContain || [], source: product.dataSource ? 'open_food_facts' : 'unknown', confidence: product.allergens.length ? 'medium' : 'low' }
    : (product.allergens || { contains: [], may_contain: [], source: 'unknown', confidence: 'low' });
  const safeSources = (product.sources || []).filter((s) => isSafeHttpUrl(s?.url));

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">

      {product.dataSource && (
        <div className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs text-sky-950">
          Product facts from <a className="font-bold underline" href={product.sourceUrl} target="_blank" rel="noopener noreferrer">{product.dataSource}</a>
          {product.lastUpdated && ` · updated ${product.lastUpdated}`}. Nutrition is per 100g where available; completeness depends on the submitted product record. FoodLens health score is an estimate based on available nutrients.
        </div>
      )}
      
      {/* Top Navigation & Action Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        
        {/* Back / Analyze Another Button */}
        <button
          onClick={onAnalyzeAnother}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-2xl bg-white hover:bg-stone-100 text-slate-800 font-bold text-xs sm:text-sm border border-stone-200 shadow-sm active:scale-95 transition-all self-start"
        >
          <ArrowLeft className="w-4 h-4 text-brand-600" />
          <span>Analyze Another Product</span>
        </button>

        {/* Action utility buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 self-start sm:self-auto flex-wrap w-full sm:w-auto">
          
          {/* Food Duel Trigger */}
          <button
            onClick={() => setIsDuelOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all"
          >
            <Swords className="w-4 h-4" />
            <span className="hidden sm:inline">Food Duel (Compare)</span><span className="sm:hidden">Compare</span>
          </button>

          <button
            onClick={() => setSaved(!saved)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              saved 
                ? 'bg-brand-50 text-brand-800 border-brand-300' 
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-brand-600 text-brand-600' : 'text-stone-400'}`} />
            <span className="hidden min-[380px]:inline">{saved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-white text-stone-700 hover:text-stone-900 border border-stone-200 hover:bg-stone-50 text-xs font-semibold shadow-sm transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-brand-600" />
                <span className="text-brand-700 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-stone-400" />
                <span>Share</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-white text-stone-700 hover:text-stone-900 border border-stone-200 hover:bg-stone-50 text-xs font-semibold shadow-sm transition-all"
            title="Print or Save as PDF"
          >
            <Printer className="w-3.5 h-3.5 text-stone-400" />
                <span className="hidden sm:inline">Print Report</span>
          </button>
        </div>

      </div>

      {/* Product confirmation bar */}
      {onRejectProduct && (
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
                confirmed ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              Yes, correct
            </button>
            <button
              type="button"
              onClick={() => onRejectProduct(product.name || '')}
              className="min-h-9 px-3.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-800 border border-stone-200 hover:bg-stone-200 transition-all"
            >
              No, pick another product
            </button>
          </div>
        </div>
      )}

      {/* Main Product Header Card */}
      <div className="bg-white rounded-[32px] border border-stone-200/90 shadow-md p-6 sm:p-8 relative overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Product Image */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[280px] aspect-square rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/90 shadow-inner group">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-xl">
                Serving: {product.servingSize}
              </span>
              {product.barcode && (
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 text-[10px] font-mono px-2 py-0.5 rounded-lg border border-stone-200 flex items-center gap-1">
                  <Barcode className="w-3 h-3 text-stone-500" />
                  {product.barcode}
                </span>
              )}
            </div>
          </div>

          {/* Center: Product Information */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-50 text-brand-800 border border-brand-200">
                {product.category}
              </span>
              <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                {product.netWeight}
              </span>
            </div>

            <div>
              <p className="text-sm font-bold text-brand-700 tracking-wide uppercase">
                {product.brand}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mt-1">
                {product.name}
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              {product.summary}
            </p>

            {/* Nutri-Score & Tags Row */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              {product.nutriScore && ['A', 'B', 'C', 'D', 'E'].includes(product.nutriScore.toUpperCase()) && (
                <NutriScoreBadge score={product.nutriScore} />
              )}
              <span className="text-xs font-semibold text-stone-500 border border-stone-200 bg-stone-50 px-2.5 py-1 rounded-xl">
                Not medical advice.
              </span>
              {product.tags && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {product.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-stone-50 text-stone-600 border border-stone-200"
                    >
                      <Tag className="w-3 h-3 text-stone-400" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Health Score Gauge */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="w-full max-w-xs">
              <HealthScoreGauge score={product.healthScore} rating={product.healthRating} />
            </div>
          </div>

        </div>

      </div>

      {/* Allergen section at TOP above nutrients */}
      <AllergenSection allergens={normalizedAllergens} allergyAlert={product.allergy_alert} />

      {/* Dietary Goals & Preference Personalization */}
      <DietaryProfileBar 
        selectedPrefs={selectedDietaryPrefs} 
        onTogglePref={onToggleDietaryPref} 
        currentProduct={product} 
      />

      {/* Nutrition Facts, Ingredients, Traffic Light & Swaps */}
      <NutritionFacts product={product} />

      {/* Two Column Layout: Advantages vs Disadvantages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left: Advantages (Good Things) */}
        <AdvantagesCard advantages={product.advantages} />

        {/* Right: Disadvantages (Things to Watch) */}
        <DisadvantagesCard disadvantages={product.disadvantages} whoShouldAvoid={product.who_should_avoid} />

      </div>

      {/* Sources */}
      {safeSources.length > 0 && (
        <aside className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">Sources & Verification</h2>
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
                  <span className="break-words">{source.title || source.url}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-stone-500 pt-2 border-t border-stone-100">Not medical advice.</p>
        </aside>
      )}

      {/* Bottom CTA to scan another product */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-teal-700 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-extrabold tracking-tight">Check Another Food Product</h3>
          <p className="text-sm text-brand-100 max-w-lg">
            Have a different snack, cereal, beverage, or instant food at hand? Scan its packaging or barcode in real time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDuelOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-800/80 hover:bg-brand-900 border border-white/20 text-white font-bold text-sm shadow-md transition-all"
          >
            <Swords className="w-4 h-4 text-amber-300" />
            <span>Duel Another Food</span>
          </button>

          <button
            onClick={onAnalyzeAnother}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-brand-800 hover:bg-brand-50 active:scale-95 font-bold text-sm shadow-lg transition-all flex-shrink-0"
          >
            <RotateCcw className="w-4 h-4 text-brand-600" />
            <span>Analyze Another Product</span>
          </button>
        </div>
      </div>

      {/* Food Duel Modal */}
      <FoodDuelModal
        isOpen={isDuelOpen}
        onClose={() => setIsDuelOpen(false)}
        productA={product}
        allProducts={allProducts}
        onSelectForView={onSwitchProduct}
      />

    </div>
  );
}
