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

  const { nutrition, ingredients = [], betterSwaps = [], novaGroup, trafficLight } = product;

  // Determine active multiplier
  const multiplier = portionMode === '1' 
    ? 1 
    : portionMode === 'pack' 
    ? (product.servingsPerPack || 2) 
    : customMultiplier;

  const parseNum = (valStr) => {
    if (!valStr) return 0;
    return parseFloat(valStr);
  };

  // Dynamically recalculated nutrients based on portion multiplier
  const currentCalories = Math.round(nutrition.calories * multiplier);
  const currentProtein = (parseNum(nutrition.protein) * multiplier).toFixed(1);
  const currentCarbs = (parseNum(nutrition.carbs) * multiplier).toFixed(1);
  const currentFiber = (parseNum(nutrition.dietaryFiber) * multiplier).toFixed(1);
  const currentSugars = (parseNum(nutrition.sugars) * multiplier).toFixed(1);
  const currentFat = (parseNum(nutrition.totalFat) * multiplier).toFixed(1);
  const currentSatFat = (parseNum(nutrition.saturatedFat) * multiplier).toFixed(1);
  const currentSodium = Math.round(parseNum(nutrition.sodium) * multiplier);

  // Macro calorie contributions (approx: 4kcal/g for protein & carb, 9kcal/g for fat)
  const proteinKcal = parseNum(currentProtein) * 4;
  const carbKcal = parseNum(currentCarbs) * 4;
  const fatKcal = parseNum(currentFat) * 9;
  const totalMacroKcal = Math.max(1, proteinKcal + carbKcal + fatKcal);

  const proteinPct = Math.round((proteinKcal / totalMacroKcal) * 100);
  const carbPct = Math.round((carbKcal / totalMacroKcal) * 100);
  const fatPct = Math.round((fatKcal / totalMacroKcal) * 100);

  const macroItems = [
    { 
      label: 'Calories / Energy', 
      value: `${currentCalories} kcal`, 
      daily: `${Math.round(((nutrition.caloriesDaily || 10) * multiplier))}% DV`, 
      warn: currentCalories > 350 
    },
    { 
      label: 'Protein', 
      value: `${currentProtein}g`, 
      daily: `${Math.round(((nutrition.proteinDaily || 12) * multiplier))}% DV`, 
      warn: false, 
      positive: parseNum(currentProtein) >= 10 
    },
    { 
      label: 'Total Carbohydrates', 
      value: `${currentCarbs}g`, 
      daily: `${Math.round(((nutrition.carbsDaily || 8) * multiplier))}% DV`, 
      warn: false 
    },
    { 
      label: 'Dietary Fiber', 
      value: `${currentFiber}g`, 
      daily: `${Math.round(((nutrition.fiberDaily || 8) * multiplier))}% DV`, 
      warn: false, 
      positive: parseNum(currentFiber) >= 4 
    },
    { 
      label: 'Total Sugars', 
      value: `${currentSugars}g`, 
      daily: `${Math.round(((nutrition.sugarsDaily || 15) * multiplier))}% DV`, 
      warn: parseNum(currentSugars) > 15 
    },
    { 
      label: 'Total Fat', 
      value: `${currentFat}g`, 
      daily: `${Math.round(((nutrition.fatDaily || 10) * multiplier))}% DV`, 
      warn: parseNum(currentFat) > 15 
    },
    { 
      label: 'Saturated Fat', 
      value: `${currentSatFat}g`, 
      daily: `${Math.round(((nutrition.satFatDaily || 10) * multiplier))}% DV`, 
      warn: parseNum(currentSatFat) > 4 
    },
    { 
      label: 'Sodium / Salt', 
      value: `${currentSodium}mg`, 
      daily: `${Math.round(((nutrition.sodiumDaily || 10) * multiplier))}% DV`, 
      warn: currentSodium > 400 
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-7 overflow-hidden space-y-6">
      
      {/* Header and tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Detailed Nutritional Analysis
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-700">
              {multiplier === 1 ? `1 Serving (${product.servingSize})` : `x${multiplier} Servings (${product.netWeight})`}
            </span>
          </h3>
          <p className="text-xs text-stone-500 font-medium">Interactive portion calculator, ingredients safety & smart swaps</p>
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
            1 Serving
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
              <span className="text-2xl font-extrabold text-slate-900">{currentCalories}</span>
              <span className="text-xs font-semibold text-stone-500 ml-1">kcal</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">Protein</span>
              <span className="text-2xl font-extrabold text-emerald-900">{currentProtein}g</span>
              <span className="text-xs font-semibold text-emerald-700 ml-1">({proteinPct}% cal)</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">Total Carbs</span>
              <span className="text-2xl font-extrabold text-amber-900">{currentCarbs}g</span>
              <span className="text-xs font-semibold text-amber-700 ml-1">({carbPct}% cal)</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 block">Total Fat</span>
              <span className="text-2xl font-extrabold text-rose-900">{currentFat}g</span>
              <span className="text-xs font-semibold text-rose-700 ml-1">({fatPct}% cal)</span>
            </div>
          </div>

          {/* Macro Calorie Distribution Bar */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-stone-600">
              <span className="flex items-center gap-1.5">
                <PieChart className="w-3.5 h-3.5 text-stone-500" />
                Macronutrient Calorie Ratio
              </span>
              <span className="text-[11px] font-medium text-stone-400">
                Protein {proteinPct}% • Carbs {carbPct}% • Fat {fatPct}%
              </span>
            </div>

            <div className="h-3 w-full bg-stone-100 rounded-full flex overflow-hidden">
              <div style={{ width: `${proteinPct}%` }} className="bg-emerald-500" title={`Protein ${proteinPct}%`} />
              <div style={{ width: `${carbPct}%` }} className="bg-amber-400" title={`Carbohydrates ${carbPct}%`} />
              <div style={{ width: `${fatPct}%` }} className="bg-rose-400" title={`Fats ${fatPct}%`} />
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
                    <span className="w-14 sm:w-20 text-right font-medium text-xs sm:text-sm text-slate-700">{item.value}</span>
                    <span className={`w-16 sm:w-24 text-right font-bold text-[10px] sm:text-xs ${item.warn ? 'text-rose-600' : 'text-stone-500'}`}>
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
                  {novaGroup.level}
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
            * Percent Daily Values are based on a standard 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
          </p>
        </div>
      )}

      {/* Tab 2: Traffic Light */}
      {activeTab === 'traffic' && (
        <div className="space-y-4">
          <TrafficLightCard 
            trafficLight={trafficLight} 
            nutrition={nutrition} 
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
