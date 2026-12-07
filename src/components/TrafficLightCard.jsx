import React from 'react';

export default function TrafficLightCard({ trafficLight, nutrition, nutrientsPer100g, multiplier = 1, servingSize }) {
  if (!trafficLight) return null;

  const getColorStyles = (color) => {
    switch (color) {
      case 'green':
        return {
          bg: 'bg-emerald-500',
          text: 'text-white',
          label: 'LOW',
          border: 'border-emerald-600',
          badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200'
        };
      case 'amber':
        return {
          bg: 'bg-amber-400',
          text: 'text-slate-900',
          label: 'MED',
          border: 'border-amber-500',
          badgeBg: 'bg-amber-50 text-amber-800 border-amber-200'
        };
      case 'red':
        return {
          bg: 'bg-rose-500',
          text: 'text-white',
          label: 'HIGH',
          border: 'border-rose-600',
          badgeBg: 'bg-rose-50 text-rose-800 border-rose-200'
        };
      default:
        return {
          bg: 'bg-stone-300',
          text: 'text-stone-700',
          label: 'N/A',
          border: 'border-stone-400',
          badgeBg: 'bg-stone-100 text-stone-600 border-stone-200'
        };
    }
  };

  const parseVal = (val) => {
    if (val === null || val === undefined || val === '' || val === 'N/A') return null;
    const n = typeof val === 'number' ? val : parseFloat(val);
    return Number.isFinite(n) ? n : null;
  };

  const has100g = Boolean(nutrientsPer100g);
  const rawCal = has100g ? parseVal(nutrientsPer100g.calories_kcal) : parseVal(nutrition?.calories);
  const rawFat = has100g ? parseVal(nutrientsPer100g.fat_g) : parseVal(nutrition?.totalFat);
  const rawSatFat = has100g ? parseVal(nutrientsPer100g.saturated_fat_g) : parseVal(nutrition?.saturatedFat);
  const rawSugars = has100g ? parseVal(nutrientsPer100g.sugar_g) : parseVal(nutrition?.sugars);
  const rawSaltG = has100g ? parseVal(nutrientsPer100g.salt_g) : null;
  const rawSodiumMg = !has100g ? parseVal(nutrition?.sodium) : null;

  const cal = rawCal != null ? Math.round(rawCal * multiplier) : null;
  const fat = rawFat != null ? (rawFat * multiplier).toFixed(1) : null;
  const satFat = rawSatFat != null ? (rawSatFat * multiplier).toFixed(1) : null;
  const sugars = rawSugars != null ? (rawSugars * multiplier).toFixed(1) : null;
  const saltDisplay = rawSaltG != null
    ? `${(rawSaltG * multiplier).toFixed(2)}g`
    : rawSodiumMg != null
    ? `${Math.round(rawSodiumMg * multiplier)}mg`
    : 'N/A';

  const pillars = [
    {
      title: 'Energy',
      val: cal != null ? `${cal} kcal` : 'N/A',
      sub: cal != null ? `${Math.round((cal / 2000) * 100)}%` : 'N/A',
      color: cal != null ? (trafficLight.calories || 'amber') : 'unknown'
    },
    {
      title: 'Fat',
      val: fat != null ? `${fat}g` : 'N/A',
      sub: rawFat != null ? `${Math.round((rawFat * multiplier / 70) * 100)}%` : 'N/A',
      color: fat != null ? (trafficLight.fat || 'amber') : 'unknown'
    },
    {
      title: 'Saturates',
      val: satFat != null ? `${satFat}g` : 'N/A',
      sub: rawSatFat != null ? `${Math.round((rawSatFat * multiplier / 20) * 100)}%` : 'N/A',
      color: satFat != null ? (trafficLight.satFat || 'red') : 'unknown'
    },
    {
      title: 'Sugars',
      val: sugars != null ? `${sugars}g` : 'N/A',
      sub: rawSugars != null ? `${Math.round((rawSugars * multiplier / 90) * 100)}%` : 'N/A',
      color: sugars != null ? (trafficLight.sugars || 'amber') : 'unknown'
    },
    {
      title: has100g ? 'Salt' : 'Salt/Sodium',
      val: saltDisplay,
      sub: rawSaltG != null
        ? `${Math.round(((rawSaltG * multiplier) / 6) * 100)}%`
        : rawSodiumMg != null
        ? `${Math.round(((rawSodiumMg * multiplier) / 2300) * 100)}%`
        : 'N/A',
      color: saltDisplay !== 'N/A' ? (trafficLight.salt || 'red') : 'unknown'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Front-of-Pack Nutrition Guidance (FSA Traffic Light)
        </span>
        <span className="text-[11px] font-semibold text-stone-400">
          {multiplier > 1 ? `x${multiplier} Portion` : 'Per 100g'}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {pillars.map((p, idx) => {
          const style = getColorStyles(p.color);
          return (
            <div
              key={idx}
              className="flex min-w-0 flex-col items-center text-center p-1 sm:p-2.5 rounded-xl sm:rounded-2xl bg-stone-50 border border-stone-200/80 transition-transform hover:-translate-y-0.5"
            >
              <span className="text-[9px] sm:text-xs font-bold text-stone-600 truncate w-full">
                {p.title}
              </span>
              
              <span data-no-translate className="text-[10px] sm:text-sm font-black text-slate-900 mt-1">
                {p.val}
              </span>

              {/* Color pill */}
              <div
                className={`mt-1.5 px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider w-full ${style.bg} ${style.text} shadow-sm`}
              >
                {style.label}
              </div>

              <span data-no-translate className="text-[9px] font-semibold text-stone-400 mt-1">
                {p.sub === 'N/A' ? 'N/A' : `${p.sub} RI`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
