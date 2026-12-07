import React from 'react';
import { SlidersHorizontal, Check, AlertCircle, Sparkles, ShieldAlert, HeartPulse } from 'lucide-react';

export const DIETARY_PREFERENCES = [
  { id: 'low-sugar', label: 'Sugar Watch / Low Sugar', icon: '🩸', desc: 'Flags products with >5g sugar' },
  { id: 'low-sodium', label: 'Low Sodium (<200mg)', icon: '🧂', desc: 'Flags products with high salt' },
  { id: 'vegan', label: '100% Plant-Based (Vegan)', icon: '🌱', desc: 'Flags dairy, whey, or gelatin' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾', desc: 'Flags wheat flour and gluten' },
  { id: 'high-protein', label: 'High Protein (>10g)', icon: '💪', desc: 'Highlights rich protein items' },
];

export default function DietaryProfileBar({ selectedPrefs, onTogglePref, currentProduct }) {
  // Generate real-time warnings or endorsements based on active preferences
  const getPersonalizedInsights = () => {
    if (!currentProduct || selectedPrefs.length === 0) return [];

    const insights = [];
    const nutrition = currentProduct.nutrition;
    const sugarNum = parseFloat(nutrition.sugars) || 0;
    const sodiumNum = parseFloat(nutrition.sodium) || 0;
    const proteinNum = parseFloat(nutrition.protein) || 0;
    const isVegan = currentProduct.dietarySuitability?.includes('vegan');
    const isGlutenFree = currentProduct.dietarySuitability?.includes('gluten-free');

    if (selectedPrefs.includes('low-sugar')) {
      if (sugarNum > 10) {
        insights.push({
          type: 'danger',
          text: `High Sugar Alert: Contains ${sugarNum}g sugar (${Math.round((sugarNum/25)*100)}% of sugar threshold). May impact blood glucose.`
        });
      } else {
        insights.push({
          type: 'success',
          text: `Sugar Watch Friendly: Only ${sugarNum}g sugar per serving fits your goal.`
        });
      }
    }

    if (selectedPrefs.includes('low-sodium')) {
      if (sodiumNum > 250) {
        insights.push({
          type: 'danger',
          text: `Sodium Alert: Packs ${sodiumNum}mg sodium, surpassing your low-salt threshold.`
        });
      } else {
        insights.push({
          type: 'success',
          text: `Low Sodium Match: Only ${sodiumNum}mg sodium fits heart-healthy targets.`
        });
      }
    }

    if (selectedPrefs.includes('vegan')) {
      if (isVegan) {
        insights.push({
          type: 'success',
          text: 'Vegan Verified: Completely free of animal products, dairy, or egg derivatives.'
        });
      } else {
        insights.push({
          type: 'danger',
          text: 'Non-Vegan Warning: Contains animal-derived dairy, honey, or milk solids.'
        });
      }
    }

    if (selectedPrefs.includes('gluten-free')) {
      if (isGlutenFree) {
        insights.push({
          type: 'success',
          text: 'Gluten-Free Match: Safe for celiac & wheat-sensitive diets.'
        });
      } else {
        insights.push({
          type: 'danger',
          text: 'Contains Gluten / Refined Wheat: Contains maida or oat traces.'
        });
      }
    }

    if (selectedPrefs.includes('high-protein')) {
      if (proteinNum >= 7) {
        insights.push({
          type: 'success',
          text: `Muscle Fuel Match: Packed with ${proteinNum}g protein per serving.`
        });
      } else {
        insights.push({
          type: 'neutral',
          text: `Low Protein (${proteinNum}g): Consider pairing with a whole protein source.`
        });
      }
    }

    return insights;
  };

  const activeInsights = getPersonalizedInsights();

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-sm space-y-4">
      
      {/* Title & Preferences chips */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-700">
            <HeartPulse className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Personal Health Goals & Dietary Filters
            </h4>
            <p className="text-[11px] text-stone-500">Tap to toggle your personalized warnings</p>
          </div>
        </div>

        {selectedPrefs.length > 0 && (
          <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200 self-start sm:self-auto">
            {selectedPrefs.length} Active Goals
          </span>
        )}
      </div>

      {/* Preference buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        {DIETARY_PREFERENCES.map((pref) => {
          const isActive = selectedPrefs.includes(pref.id);
          return (
            <button
              key={pref.id}
              onClick={() => onTogglePref(pref.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-brand-600 text-white shadow-sm ring-2 ring-brand-500/20 scale-[1.02]'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              <span>{pref.icon}</span>
              <span>{pref.label}</span>
              {isActive && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>
          );
        })}
      </div>

      {/* Dynamic Feedback Banner */}
      {activeInsights.length > 0 && (
        <div className="pt-3 border-t border-stone-100 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
            Personalized Compatibility Verdict:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeInsights.map((insight, idx) => {
              const isDanger = insight.type === 'danger';
              const isSuccess = insight.type === 'success';

              return (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl text-xs font-medium flex items-start gap-2 border ${
                    isDanger
                      ? 'bg-rose-50 text-rose-900 border-rose-200'
                      : isSuccess
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                      : 'bg-amber-50 text-amber-900 border-amber-200'
                  }`}
                >
                  {isDanger ? (
                    <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{insight.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
