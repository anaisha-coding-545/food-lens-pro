import React from 'react';
import { X, History, Trash2, ArrowRight, Bookmark, Sparkles } from 'lucide-react';
import NutriScoreBadge from './NutriScoreBadge';

export default function ScanHistoryDrawer({ 
  isOpen, 
  onClose, 
  history = [], 
  onClearHistory, 
  onSelectProduct,
  historyIsSaved = false
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-over panel */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-stone-200 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Scan History & Saved</h3>
              <p className="text-[11px] text-stone-500">{history.length} products analyzed</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-stone-200 text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of scanned products */}
        <div className="p-5 flex-1 overflow-y-auto space-y-3">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400">
              <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                <History className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-800">No Scanned Items Yet</h4>
              <p className="text-xs text-stone-500 mt-1 max-w-xs">
                Upload food packaging or choose a demo item to build your personal food analysis history.
              </p>
            </div>
          ) : (
            history.map((item, idx) => {
              const scoreGood = item.healthScore >= 80;
              const scoreAvg = item.healthScore >= 60;
              const scoreMed = item.healthScore >= 40;
              const scoreBadge = scoreGood
                ? 'bg-emerald-100 text-emerald-800'
                : scoreAvg
                ? 'bg-teal-100 text-teal-800'
                : scoreMed
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800';

              return (
                <div
                  key={idx}
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="group p-3.5 rounded-2xl bg-[#FAF8F5] hover:bg-white border border-stone-200 hover:border-brand-400 hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover border border-stone-200 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
                        {item.brand}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-brand-700 transition-colors">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${scoreBadge}`}>
                          Score: {item.healthScore}/100
                        </span>
                        {item.nutriScore && (
                          <span className="text-[10px] font-black uppercase text-stone-500">
                            Nutri-Score: {item.nutriScore}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Bottom Toolbar */}
        {history.length > 0 && (
          <div className="p-4 px-5 border-t border-stone-100 bg-[#FAF8F5] flex items-center justify-between">
            <button
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
            <span className="text-[11px] text-stone-400 font-medium">{historyIsSaved ? 'Saved on this device' : 'Session only · not saved'}</span>
          </div>
        )}

      </div>
    </div>
  );
}
