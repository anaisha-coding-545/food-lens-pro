import React from 'react';
import { 
  AlertTriangle, 
  Flame, 
  ShieldAlert, 
  Clock, 
  HelpCircle,
  Eye,
  AlertOctagon,
  XCircle
} from 'lucide-react';

export default function DisadvantagesCard({ disadvantages = [], whoShouldAvoid = [] }) {
  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'high':
        return {
          bg: 'bg-rose-100 text-rose-800 border-rose-200',
          dot: 'bg-rose-500',
          label: 'High Concern',
          border: 'border-rose-200/90 hover:border-rose-300',
          containerBg: 'from-rose-50/60 to-white'
        };
      case 'medium':
        return {
          bg: 'bg-amber-100 text-amber-800 border-amber-200',
          dot: 'bg-amber-500',
          label: 'Moderate',
          border: 'border-amber-200/80 hover:border-amber-300',
          containerBg: 'from-amber-50/50 to-white'
        };
      case 'low':
      default:
        return {
          bg: 'bg-stone-100 text-stone-700 border-stone-200',
          dot: 'bg-stone-400',
          label: 'Notice',
          border: 'border-stone-200/80 hover:border-stone-300',
          containerBg: 'from-stone-50/40 to-white'
        };
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-rose-100 shadow-sm p-6 sm:p-7 relative overflow-hidden transition-all duration-200 hover:shadow-md">
      
      {/* Decorative top border accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-rose-500 to-red-600" />

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-sm">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              Disadvantages
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
                Things to Watch
              </span>
            </h3>
            <p className="text-xs text-stone-500 font-medium">Excess sodium, sugars, unhealthy fats, additives & concerns</p>
          </div>
        </div>

        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-100">
          {disadvantages.length} Flagged Points
        </span>
      </div>

      {/* List of disadvantages */}
      <div className="space-y-3.5">
        {disadvantages.length === 0 ? (
          <div className="p-5 text-center rounded-2xl bg-stone-50 border border-stone-200/80">
            <p className="text-xs font-medium text-stone-500">No specific nutritional disadvantages were reported in this record.</p>
          </div>
        ) : (
          disadvantages.map((rawItem, index) => {
            const isString = typeof rawItem === 'string';
            const item = isString ? { title: rawItem, description: '', severity: 'medium', category: '' } : (rawItem || {});
            const badge = getSeverityBadge(item.severity);
            
            return (
              <div 
                key={index}
                className={`group p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br ${badge.containerBg} border ${badge.border} transition-all duration-150 flex items-start gap-3.5`}
              >
                <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex-shrink-0 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-200 mt-0.5">
                  <ShieldAlert className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h4 {...(isString ? { 'data-no-translate': true } : {})} className="text-sm font-bold text-slate-900 group-hover:text-rose-950 transition-colors">
                      {item.title}
                    </h4>
                    
                    {item.category && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-600">
                        {item.category}
                      </span>
                    )}

                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border flex items-center gap-1 ${badge.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                      {badge.label}
                    </span>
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

      {/* Who should avoid section */}
      {whoShouldAvoid.length > 0 && (
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
          <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-950">
            <AlertOctagon className="w-4 h-4 text-amber-700 flex-shrink-0" />
            Who should avoid or limit
          </h4>
          <ul className="space-y-1.5 text-xs text-amber-950 list-disc pl-5">
            {whoShouldAvoid.map((entry, idx) => (
              <li key={idx} data-no-translate>{entry}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Summary note */}
      <div className="mt-5 pt-4 border-t border-rose-50 flex items-center gap-2 text-xs text-rose-700 font-medium">
        <Eye className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
        <span>Regular high consumption of flagged items may negatively impact long-term metabolic health.</span>
      </div>

    </div>
  );
}
