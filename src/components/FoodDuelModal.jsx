import React, { useState } from 'react';
import { X, Swords, Trophy, ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import NutriScoreBadge from './NutriScoreBadge';

export default function FoodDuelModal({ isOpen, onClose, productA, allProducts = [], onSelectForView }) {
  const [selectedProductBId, setSelectedProductBId] = useState(() => {
    const candidate = allProducts.find(p => p.id !== productA.id);
    return candidate ? candidate.id : allProducts[0]?.id;
  });

  if (!isOpen || !productA) return null;

  const productB = allProducts.find(p => p.id === selectedProductBId) || allProducts[0];

  const scoreA = productA.healthScore || 50;
  const scoreB = productB?.healthScore || 50;
  const isAWinner = scoreA >= scoreB;
  const isTie = scoreA === scoreB;

  const parseNum = (val) => parseFloat(val) || 0;

  const comparisonRows = [
    {
      label: 'Health Score',
      valA: `${scoreA}/100`,
      valB: `${scoreB}/100`,
      betterA: scoreA > scoreB,
      betterB: scoreB > scoreA,
    },
    {
      label: 'Energy (Calories)',
      valA: `${productA.nutrition.calories} kcal`,
      valB: `${productB?.nutrition.calories} kcal`,
      betterA: productA.nutrition.calories < productB?.nutrition.calories,
      betterB: productB?.nutrition.calories < productA.nutrition.calories,
    },
    {
      label: 'Sugars',
      valA: productA.nutrition.sugars,
      valB: productB?.nutrition.sugars,
      betterA: parseNum(productA.nutrition.sugars) < parseNum(productB?.nutrition.sugars),
      betterB: parseNum(productB?.nutrition.sugars) < parseNum(productA.nutrition.sugars),
    },
    {
      label: 'Sodium / Salt',
      valA: productA.nutrition.sodium,
      valB: productB?.nutrition.sodium,
      betterA: parseNum(productA.nutrition.sodium) < parseNum(productB?.nutrition.sodium),
      betterB: parseNum(productB?.nutrition.sodium) < parseNum(productA.nutrition.sodium),
    },
    {
      label: 'Saturated Fat',
      valA: productA.nutrition.saturatedFat,
      valB: productB?.nutrition.saturatedFat,
      betterA: parseNum(productA.nutrition.saturatedFat) < parseNum(productB?.nutrition.saturatedFat),
      betterB: parseNum(productB?.nutrition.saturatedFat) < parseNum(productA.nutrition.saturatedFat),
    },
    {
      label: 'Dietary Fiber',
      valA: productA.nutrition.dietaryFiber,
      valB: productB?.nutrition.dietaryFiber,
      betterA: parseNum(productA.nutrition.dietaryFiber) > parseNum(productB?.nutrition.dietaryFiber),
      betterB: parseNum(productB?.nutrition.dietaryFiber) > parseNum(productA.nutrition.dietaryFiber),
    },
    {
      label: 'Protein Content',
      valA: productA.nutrition.protein,
      valB: productB?.nutrition.protein,
      betterA: parseNum(productA.nutrition.protein) > parseNum(productB?.nutrition.protein),
      betterB: parseNum(productB?.nutrition.protein) > parseNum(productA.nutrition.protein),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-6">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-stone-100 bg-[#FAF8F5]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">FoodLens Duel</h3>
              <p className="text-xs text-stone-500 font-medium">Head-to-head nutritional battle & comparison</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Duel Stage Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-b from-[#FAF8F5] to-white border-b border-stone-200">
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            
            {/* Product A */}
            <div className="md:col-span-5 p-4 rounded-3xl bg-white border border-stone-200 shadow-sm relative overflow-hidden">
              {isAWinner && !isTie && (
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Trophy className="w-3 h-3 text-amber-300" />
                  Winner
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <img 
                  src={productA.image} 
                  alt={productA.name} 
                  className="w-16 h-16 rounded-2xl object-cover border border-stone-200 shadow-inner flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-brand-700 uppercase">{productA.brand}</span>
                  <h4 className="text-sm font-extrabold text-slate-900 truncate">{productA.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-black text-slate-900 bg-stone-100 px-2 py-0.5 rounded-lg">
                      Score: {scoreA}/100
                    </span>
                    <NutriScoreBadge score={productA.nutriScore || 'B'} size="sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* VS Badge */}
            <div className="md:col-span-1 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shadow-lg border-2 border-white">
                VS
              </div>
            </div>

            {/* Product B (Selectable) */}
            <div className="md:col-span-5 p-4 rounded-3xl bg-white border border-stone-200 shadow-sm relative overflow-hidden">
              {!isAWinner && !isTie && (
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Trophy className="w-3 h-3 text-amber-300" />
                  Winner
                </div>
              )}

              {/* Selector dropdown */}
              <div className="mb-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
                  Choose Opponent to Compare:
                </label>
                <select
                  value={selectedProductBId}
                  onChange={(e) => setSelectedProductBId(e.target.value)}
                  className="w-full text-xs font-bold text-slate-800 bg-stone-50 border border-stone-200 rounded-xl p-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {allProducts.filter(p => p.id !== productA.id).map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.brand}) - Score: {p.healthScore}
                    </option>
                  ))}
                </select>
              </div>

              {productB && (
                <div className="flex items-center gap-3">
                  <img 
                    src={productB.image} 
                    alt={productB.name} 
                    className="w-14 h-14 rounded-2xl object-cover border border-stone-200 shadow-inner flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-brand-700 uppercase">{productB.brand}</span>
                    <h4 className="text-sm font-extrabold text-slate-900 truncate">{productB.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-black text-slate-900 bg-stone-100 px-2 py-0.5 rounded-lg">
                        Score: {scoreB}/100
                      </span>
                      <NutriScoreBadge score={productB.nutriScore || 'B'} size="sm" />
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Comparison Metrics Table */}
        <div className="p-6 sm:p-8 space-y-3">
          <div className="border border-stone-200 rounded-2xl overflow-hidden divide-y divide-stone-100 text-sm">
            {comparisonRows.map((row, idx) => (
              <div 
                key={idx}
                className="grid grid-cols-11 p-3 items-center hover:bg-stone-50 transition-colors"
              >
                {/* Metric A */}
                <div className={`col-span-4 text-center font-bold text-xs sm:text-sm ${
                  row.betterA ? 'text-emerald-700 font-extrabold' : 'text-stone-600'
                }`}>
                  <span className={row.betterA ? 'bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200' : ''}>
                    {row.valA}
                  </span>
                </div>

                {/* Label */}
                <div className="col-span-3 text-center text-[11px] sm:text-xs font-bold text-stone-500 uppercase tracking-wider">
                  {row.label}
                </div>

                {/* Metric B */}
                <div className={`col-span-4 text-center font-bold text-xs sm:text-sm ${
                  row.betterB ? 'text-emerald-700 font-extrabold' : 'text-stone-600'
                }`}>
                  <span className={row.betterB ? 'bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200' : ''}>
                    {row.valB}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Verdict Box */}
          <div className="p-4 rounded-2xl bg-brand-50 border border-brand-200 text-center">
            <h4 className="text-xs font-black uppercase tracking-wider text-brand-900 mb-1">
              FoodLens Nutritional Duel Verdict
            </h4>
            <p className="text-xs text-brand-950 font-medium">
              {scoreA > scoreB
                ? `🥇 "${productA.name}" is significantly healthier (+${scoreA - scoreB} pts higher), packing superior macronutrients with fewer harmful additives.`
                : scoreB > scoreA
                ? `🥇 "${productB.name}" wins the duel (+${scoreB - scoreA} pts higher) with a cleaner profile and lower sodium/sugar penalty.`
                : `🤝 Both items share an identical FoodLens health score (${scoreA}/100)!`}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
          <button
            onClick={() => {
              if (productB) {
                onSelectForView(productB);
                onClose();
              }
            }}
            className="text-xs font-bold text-brand-700 hover:text-brand-900 inline-flex items-center gap-1"
          >
            Switch Analysis to {productB?.name} <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors"
          >
            Close Duel
          </button>
        </div>

      </div>
    </div>
  );
}
