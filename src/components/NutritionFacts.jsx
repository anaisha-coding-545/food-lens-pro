import React, { useState } from 'react';
import { 
  BarChart3, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Info,
  Flame,
  Award,
  Sliders,
  PieChart
} from 'lucide-react';
import TrafficLightCard from './TrafficLightCard';

export default function NutritionFacts({ product }) {
  const [activeTab, setActiveTab] = useState('nutrition'); // 'nutrition' | 'ingredients' | 'swaps' | 'traffic'
  const [portionMode, setPortionMode] = useState('1'); // '1' | 'pack' | 'custom'
  const [customMultiplier, setCustomMultiplier] = useState(1);

  const { nutrition = {}, nutrients_per_100g, ingredients = [], betterSwaps = [], novaGroup, trafficLight } = product;

  // Determine active multiplier
  const multiplier = portionMode === '1' 
    ? 1 
    : portionMode === 'pack' 
    ? (product.servingsPerPack || 2) 
    : customMultiplier;

  const parseNum = (val) => {
    if (val === null || val === undefined || val === '' || val === 'N/A') return null;
    const n = typeof val === 'number' ? val : parseFloat(val);
    return Number.isFinite(n) ? n : null;
  };

  const has100g = Boolean(nutrients_per_100g);
  const rawCalories = has100g ? parseNum(nutrients_per_100g.calories_kcal) : parseNum(nutrition.calories);
  const rawProtein = has100g ? parseNum(nutrients_per_100g.protein_g) : parseNum(nutrition.protein);
  const rawCarbs = has100g ? parseNum(nutrients_per_100g.carbs_g) : parseNum(nutrition.carbs);
  const rawFiber = has100g ? parseNum(nutrients_per_100g.fiber_g) : parseNum(nutrition.dietaryFiber);
  const rawSugars = has100g ? parseNum(nutrients_per_100g.sugar_g) : parseNum(nutrition.sugars);
  const rawFat = has100g ? parseNum(nutrients_per_100g.fat_g) : parseNum(nutrition.totalFat);
  const rawSatFat = has100g ? parseNum(nutrients_per_100g.saturated_fat_g) : parseNum(nutrition.saturatedFat);
  const rawSalt = has100g ? parseNum(nutrients_per_100g.salt_g) : null;
  const rawSodium = has100g ? parseNum(nutrients_per_100g.sodium_mg) : parseNum(nutrition.sodium);

  const scaled = (val, decimals = 1) => (val == null ? null : Number((val * multiplier).toFixed(decimals)));

  const currentCalories = rawCalories != null ? Math.round(rawCalories * multiplier) : null;
  const currentProtein = scaled(rawProtein, 1);
  const currentCarbs = scaled(rawCarbs, 1);
  const currentFiber = scaled(rawFiber, 1);
  const currentSugars = scaled(rawSugars, 1);
  const currentFat = scaled(rawFat, 1);
  const currentSatFat = scaled(rawSatFat, 1);
  const currentSalt = scaled(rawSalt, 2);
  const currentSodium = rawSodium != null ? Math.round(rawSodium * multiplier) : null;

  // Macro calorie contributions (approx: 4kcal/g for protein & carb, 9kcal/g for fat)
  const proteinKcal = (currentProtein ?? 0) * 4;
  const carbKcal = (currentCarbs ?? 0) * 4;
  const fatKcal = (currentFat ?? 0) * 9;
  const hasMacros = currentProtein != null || currentCarbs != null || currentFat != null;
  const totalMacroKcal = Math.max(1, proteinKcal + carbKcal + fatKcal);

  const proteinPct = currentProtein != null && proteinKcal + carbKcal + fatKcal > 0 ? Math.round((proteinKcal / totalMacroKcal) * 100) : null;
  const carbPct = currentCarbs != null && proteinKcal + carbKcal + fatKcal > 0 ? Math.round((carbKcal / totalMacroKcal) * 100) : null;
  const fatPct = currentFat != null && proteinKcal + carbKcal + fatKcal > 0 ? Math.round((fatKcal / totalMacroKcal) * 100) : null;

  const dvText = (val, refDaily, fallbackDaily) => {
    if (val == null) return 'N/A';
    if (fallbackDaily != null) return `${Math.round(fallbackDaily * multiplier)}% DV`;
    return `${Math.round((val / refDaily) * 100)}% DV`;
  };

  const macroItems = [
    { 
      label: 'Calories / Energy', 
      value: currentCalories != null ? `${currentCalories} kcal` : 'N/A', 
      daily: dvText(currentCalories, 2000, nutrition.caloriesDaily), 
      warn: currentCalories != null && currentCalories > 350 
    },
    { 
      label: 'Protein', 
      value: currentProtein != null ? `${currentProtein.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentProtein, 50, nutrition.proteinDaily), 
      warn: false, 
      positive: currentProtein != null && currentProtein >= 10 
    },
    { 
      label: 'Total Carbohydrates', 
      value: currentCarbs != null ? `${currentCarbs.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentCarbs, 275, nutrition.carbsDaily), 
      warn: false 
    },
    { 
      label: 'Dietary Fiber', 
      value: currentFiber != null ? `${currentFiber.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentFiber, 28, nutrition.fiberDaily), 
      warn: false, 
      positive: currentFiber != null && currentFiber >= 4 
    },
    { 
      label: 'Total Sugars', 
      value: currentSugars != null ? `${currentSugars.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentSugars, 50, nutrition.sugarsDaily), 
      warn: currentSugars != null && currentSugars > 15 
    },
    { 
      label: 'Total Fat', 
      value: currentFat != null ? `${currentFat.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentFat, 78, nutrition.fatDaily), 
      warn: currentFat != null && currentFat > 15 
    },
    { 
      label: 'Saturated Fat', 
      value: currentSatFat != null ? `${currentSatFat.toFixed(1)}g` : 'N/A', 
      daily: dvText(currentSatFat, 20, nutrition.satFatDaily), 
      warn: currentSatFat != null && currentSatFat > 4 
    },
    { 
      label: has100g ? 'Salt' : 'Sodium / Salt', 
      value: has100g
        ? (currentSalt != null ? `${currentSalt.toFixed(2)}g` : 'N/A')
        : (currentSodium != null ? `${currentSodium}mg` : 'N/A'), 
      daily: has100g
        ? dvText(currentSalt, 6, null)
        : dvText(currentSodium, 2300, nutrition.sodiumDaily), 
      warn: has100g
        ? (currentSalt != null && currentSalt > 1.5)
        : (currentSodium != null && currentSodium > 400) 
    },
    ...(has100g ? [{
      label: 'Sodium (label value)',
      value: currentSodium != null ? `${currentSodium}mg` : 'N/A',
      daily: dvText(currentSodium, 2300, null),
      warn: false
    }] : []),
  ];

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-7 overflow-hidden space-y-6">
      
      {/* Header and tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Detailed Nutritional Analysis
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-700">
              {multiplier === 1 ? (has100g ? 'Per 100g' : `1 Serving (${product.servingSize})`) : `x${multiplier} Servings (${product.netWeight})`}
            </span>
          </h3>
          <p className="text-xs text-stone-500 font-medium">Nutrients per 100g, traffic-light thresholds & ingredients</p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-2xl self-start sm:self-auto flex-wrap">
          <button
            onClick={() => setActiveTab('nutrition')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'nutrition'
                ? 'bg-white text-brand-800 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Nutrition Table
          </button>
          <button
            onClick={() => setActiveTab('traffic')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'traffic'
                ? 'bg-white text-brand-800 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Traffic Light
          </button>
          <button
            onClick={() => setActiveTab('ingredients')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ingredients'
                ? 'bg-white text-brand-800 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Ingredients ({ingredients.length})
          </button>
          <button
            onClick={() => setActiveTab('swaps')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'swaps'
                ? 'bg-white text-brand-800 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Smart Swaps
          </button>
        </div>
      </div>

      {/* Interactive Portion Sizing Bar */}
      <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-brand-600 flex-shrink-0" />
          <div>
            <span className="text-xs font-bold text-slate-900">Serving Size Simulator:</span>
            <span className="text-xs text-stone-500 ml-1.5 hidden sm:inline">
              See what happens if you eat the whole pack!
            </span>
          </div>
        </div>

        {/* Portion selector buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPortionMode('1')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              portionMode === '1'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {has100g ? '100g Base' : '1 Serving'}
          </button>

          <button
            onClick={() => setPortionMode('pack')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              portionMode === 'pack'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            Entire Package ({product.servingsPerPack || 2}x)
          </button>
        </div>
      </div>

      {/* Tab 1: Nutrition Table */}
      {activeTab === 'nutrition' && (
        <div className="space-y-6">
          
          {/* Quick macro cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Energy</span>
              <span data-no-translate className="text-2xl font-extrabold text-slate-900">{currentCalories != null ? currentCalories : 'N/A'}</span>
              {currentCalories != null && <span className="text-xs font-semibold text-stone-500 ml-1">kcal</span>}
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">Protein</span>
              <span data-no-translate className="text-2xl font-extrabold text-emerald-900">{currentProtein != null ? `${currentProtein.toFixed(1)}g` : 'N/A'}</span>
              {proteinPct != null && <span className="text-xs font-semibold text-emerald-700 ml-1">({proteinPct}% cal)</span>}
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">Total Carbs</span>
              <span data-no-translate className="text-2xl font-extrabold text-amber-900">{currentCarbs != null ? `${currentCarbs.toFixed(1)}g` : 'N/A'}</span>
              {carbPct != null && <span className="text-xs font-semibold text-amber-700 ml-1">({carbPct}% cal)</span>}
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 block">Total Fat</span>
              <span data-no-translate className="text-2xl font-extrabold text-rose-900">{currentFat != null ? `${currentFat.toFixed(1)}g` : 'N/A'}</span>
              {fatPct != null && <span className="text-xs font-semibold text-rose-700 ml-1">({fatPct}% cal)</span>}
            </div>
          </div>

          {/* Macro Calorie Distribution Bar */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-stone-600">
              <span className="flex items-center gap-1.5">
                <PieChart className="w-3.5 h-3.5 text-stone-500" />
                Macronutrient Calorie Ratio
              </span>
              <span data-no-translate className="text-[11px] font-medium text-stone-400">
                {hasMacros && (proteinPct != null || carbPct != null || fatPct != null)
                  ? `Protein ${proteinPct ?? 'N/A'}% • Carbs ${carbPct ?? 'N/A'}% • Fat ${fatPct ?? 'N/A'}%`
                  : 'N/A'}
              </span>
            </div>

            <div className="h-3 w-full bg-stone-100 rounded-full flex overflow-hidden">
              <div style={{ width: `${proteinPct || 0}%` }} className="bg-emerald-500" title={`Protein ${proteinPct ?? 'N/A'}%`} />
              <div style={{ width: `${carbPct || 0}%` }} className="bg-amber-400" title={`Carbohydrates ${carbPct ?? 'N/A'}%`} />
              <div style={{ width: `${fatPct || 0}%` }} className="bg-rose-400" title={`Fats ${fatPct ?? 'N/A'}%`} />
            </div>
          </div>

          {/* Detailed table */}
          <div className="border border-stone-200 rounded-2xl overflow-hidden">
            <div className="bg-stone-50/80 px-2.5 sm:px-4 py-2.5 border-b border-stone-200 flex justify-between items-center text-[10px] sm:text-xs font-bold text-stone-600">
              <span>Nutrient</span>
              <div className="flex gap-2 sm:gap-8">
                <span className="w-14 sm:w-20 text-right">Amount</span>
                <span className="w-16 sm:w-24 text-right">% Daily Value*</span>
              </div>
            </div>

            <div className="divide-y divide-stone-100 text-sm">
              {macroItems.map((item, idx) => (
                <div 
                  key={idx}
                  className={`px-2.5 sm:px-4 py-3 flex justify-between items-center gap-1 transition-colors ${
                    item.warn ? 'bg-rose-50/40' : item.positive ? 'bg-emerald-50/30' : 'hover:bg-stone-50/50'
                  }`}
                >
                  <div className="flex items-center gap-1 sm:gap-2 min-w-0">
                    <span className="font-semibold text-xs sm:text-sm text-slate-800 truncate">{item.label}</span>
                    {item.warn && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                        High
                      </span>
                    )}
                    {item.positive && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        Optimal
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 sm:gap-8 items-center flex-shrink-0">
                    <span data-no-translate className="w-14 sm:w-20 text-right font-medium text-xs sm:text-sm text-slate-700">{item.value}</span>
                    <span data-no-translate className={`w-16 sm:w-24 text-right font-bold text-[10px] sm:text-xs ${item.warn ? 'text-rose-600' : 'text-stone-500'}`}>
                      {item.daily}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NOVA classification card */}
          {novaGroup && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-stone-50 to-stone-100/70 border border-stone-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-base ${
                  novaGroup.level === 1 ? 'bg-emerald-600 text-white' :
                  novaGroup.level === 2 ? 'bg-teal-600 text-white' :
                  novaGroup.level === 3 ? 'bg-amber-500 text-white' : 'bg-rose-600 text-white'
                }`}>
                  {novaGroup.level || '?'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500">NOVA Classification</span>
                    <span className="text-xs font-bold text-slate-900">• {novaGroup.label}</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-0.5">{novaGroup.desc}</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-[11px] text-stone-400 italic">
            * Percent Daily Values are based on a standard 2,000 calorie diet. N/A indicates the value was not reliably reported.
          </p>
        </div>
      )}

      {/* Tab 2: Traffic Light */}
      {activeTab === 'traffic' && (
        <div className="space-y-4">
          <TrafficLightCard 
            trafficLight={trafficLight} 
            nutrition={nutrition}
            nutrientsPer100g={nutrients_per_100g}
            multiplier={multiplier} 
            servingSize={product.servingSize} 
          />
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-600 space-y-1">
            <h5 className="font-bold text-slate-900">Understanding Traffic Light Labels:</h5>
            <p>• <strong>Green (Low):</strong> A healthier choice you can consume regularly.</p>
            <p>• <strong>Amber (Medium):</strong> An acceptable balance for most healthy diets.</p>
            <p>• <strong>Red (High):</strong> Watch portion size closely; regular high intake carries health risks.</p>
          </div>
        </div>
      )}

      {/* Tab 3: Ingredients */}
      {activeTab === 'ingredients' && (
        <div className="space-y-4">
          <p className="text-xs text-stone-600">
            Ingredients listed in descending order by predominance of weight. Click or hover on items to see safety details.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ingredients.map((ing, i) => {
              const isGood = ing.status === 'good';
              const isBad = ing.status === 'bad';

              return (
                <div 
                  key={i}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                    isBad ? 'bg-rose-50/50 border-rose-200' :
                    isGood ? 'bg-emerald-50/40 border-emerald-200' :
                    'bg-stone-50 border-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isBad ? (
                      <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                    ) : isGood ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <Info className="w-4 h-4 text-stone-400 flex-shrink-0" />
                    )}
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {ing.name}
                    </span>
                  </div>
                  
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${
                    isBad ? 'bg-rose-100 text-rose-700' :
                    isGood ? 'bg-emerald-100 text-emerald-800' :
                    'bg-stone-200/70 text-stone-700'
                  }`}>
                    {ing.note || (isGood ? 'Wholesome' : isBad ? 'Flagged' : 'Standard')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Smart Swaps */}
      {activeTab === 'swaps' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-brand-50 border border-brand-200 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-brand-600 flex-shrink-0" />
            <p className="text-xs text-brand-900 font-medium">
              FoodLens smart algorithm recommends healthier swaps with superior nutritional density and lower sodium/sugar ratios.
            </p>
          </div>

          <div className="space-y-3">
            {betterSwaps.length > 0 ? (
              betterSwaps.map((swap, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-2xl border border-stone-200 hover:border-brand-400 bg-white hover:bg-brand-50/20 transition-all flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{swap.name}</h4>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Score: {swap.healthScore}/100
                      </span>
                    </div>
                    <p className="text-xs text-stone-600">{swap.reason}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 flex-shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-stone-500">No alternate swaps needed for this product.</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
