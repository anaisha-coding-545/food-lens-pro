import React from 'react';

export default function TrafficLightCard({ trafficLight, nutrition, multiplier = 1, servingSize }) {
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
      default:
        return {
          bg: 'bg-rose-500',
          text: 'text-white',
          label: 'HIGH',
          border: 'border-rose-600',
          badgeBg: 'bg-rose-50 text-rose-800 border-rose-200'
        };
    }
  };

  const parseVal = (valStr) => {
    if (!valStr) return 0;
    return parseFloat(valStr);
  };

  const cal = Math.round(nutrition.calories * multiplier);
  const fat = (parseVal(nutrition.totalFat) * multiplier).toFixed(1);
  const satFat = (parseVal(nutrition.saturatedFat) * multiplier).toFixed(1);
  const sugars = (parseVal(nutrition.sugars) * multiplier).toFixed(1);
  const sodiumVal = Math.round(parseVal(nutrition.sodium) * multiplier);

  const pillars = [
    {
      title: 'Energy',
      val: `${cal} kcal`,
      sub: `${Math.round((cal / 2000) * 100)}%`,
      color: trafficLight.calories || 'amber'
    },
    {
      title: 'Fat',
      val: `${fat}g`,
      sub: `${Math.round((parseVal(nutrition.fatDaily) || 10) * multiplier)}%`,
      color: trafficLight.fat || 'amber'
    },
    {
      title: 'Saturates',
      val: `${satFat}g`,
      sub: `${Math.round((parseVal(nutrition.satFatDaily) || 10) * multiplier)}%`,
      color: trafficLight.satFat || 'red'
    },
    {
      title: 'Sugars',
      val: `${sugars}g`,
      sub: `${Math.round((parseVal(nutrition.sugarsDaily) || 15) * multiplier)}%`,
      color: trafficLight.sugars || 'amber'
    },
    {
      title: 'Salt/Sodium',
      val: `${sodiumVal}mg`,
      sub: `${Math.round((parseVal(nutrition.sodiumDaily) || 10) * multiplier)}%`,
      color: trafficLight.salt || 'red'
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Front-of-Pack Nutrition Guidance (FSA Traffic Light)
        </span>
        <span className="text-[11px] font-semibold text-stone-400">
          {multiplier > 1 ? `x${multiplier} Portion` : 'Standard Portion'}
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
              
              <span className="text-[10px] sm:text-sm font-black text-slate-900 mt-1">
                {p.val}
              </span>

              {/* Color pill */}
              <div
                className={`mt-1.5 px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider w-full ${style.bg} ${style.text} shadow-sm`}
              >
                {style.label}
              </div>

              <span className="text-[9px] font-semibold text-stone-400 mt-1">
                {p.sub} RI
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
