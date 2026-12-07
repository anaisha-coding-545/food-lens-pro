import React from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Wheat, 
  Dumbbell, 
  Heart, 
  ShieldCheck, 
  Zap, 
  Droplets,
  Activity,
  PlusCircle,
  ThumbsUp
} from 'lucide-react';

const iconMap = {
  Wheat: Wheat,
  Dumbbell: Dumbbell,
  Heart: Heart,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck,
  Zap: Zap,
  Droplets: Droplets,
  Activity: Activity,
  PlusCircle: PlusCircle,
  CheckCircle: CheckCircle2,
  CheckCircle2: CheckCircle2,
};

export default function AdvantagesCard({ advantages = [] }) {
  return (
    <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 relative overflow-hidden transition-all duration-200 hover:shadow-md">
      
      {/* Decorative top border accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600" />

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
            <ThumbsUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              Advantages
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Good Things
              </span>
            </h3>
            <p className="text-xs text-stone-500 font-medium">Positive nutritional assets & wholesome ingredients</p>
          </div>
        </div>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-100">
          {advantages.length} Benefits Found
        </span>
      </div>

      {/* List of advantages */}
      <div className="space-y-3.5">
        {advantages.length === 0 ? (
          <div className="p-5 text-center rounded-2xl bg-stone-50 border border-stone-200/80">
            <p className="text-xs font-medium text-stone-500">No specific nutritional advantages were reported for this product.</p>
          </div>
        ) : (
          advantages.map((rawItem, index) => {
            const isString = typeof rawItem === 'string';
            const item = isString ? { title: rawItem, description: '', icon: 'CheckCircle2', category: '' } : (rawItem || {});
            const IconComponent = (item.icon && iconMap[item.icon]) ? iconMap[item.icon] : CheckCircle2;
            
            return (
              <div 
                key={index}
                className="group p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-emerald-50/50 to-[#FAF8F5] border border-emerald-100/80 hover:border-emerald-300 transition-all duration-150 flex items-start gap-3.5"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex-shrink-0 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200 mt-0.5">
                  <IconComponent className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h4 {...(isString ? { 'data-no-translate': true } : {})} className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                      {item.title}
                    </h4>
                    {item.category && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white border border-emerald-200/60 text-emerald-700">
                        {item.category}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-xs text-stone-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Summary footer badge */}
      <div className="mt-5 pt-4 border-t border-emerald-50 flex items-center gap-2 text-xs text-emerald-700 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
        <span>Nutritional highlights based on available product data and web sources.</span>
      </div>
    </div>
  );
}
