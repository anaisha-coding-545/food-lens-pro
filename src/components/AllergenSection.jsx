import React from 'react';
import { AlertTriangle, ShieldAlert, Info } from 'lucide-react';

export default function AllergenSection({ allergens, allergyAlert }) {
  const contains = Array.isArray(allergens?.contains) ? allergens.contains : [];
  const mayContain = Array.isArray(allergens?.may_contain) ? allergens.may_contain : [];
  const confidence = allergens?.confidence || 'low';
  const source = allergens?.source || 'unknown';
  const danger = Array.isArray(allergyAlert?.danger) ? allergyAlert.danger : [];
  const caution = Array.isArray(allergyAlert?.caution) ? allergyAlert.caution : [];
  const isUncertain = confidence === 'low' || (contains.length === 0 && mayContain.length === 0);

  return (
    <section
      aria-labelledby="allergen-priority-heading"
      className="rounded-3xl border-2 border-amber-300 bg-white p-5 sm:p-6 shadow-sm space-y-4"
    >
      {/* Personal allergy alert banner */}
      {danger.length > 0 ? (
        <div
          role="alert"
          className="rounded-2xl border-2 border-rose-600 bg-rose-600 text-white p-4 sm:p-5 flex items-start gap-3 shadow-md"
        >
          <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-base sm:text-lg font-extrabold leading-snug">
              <span>This product contains your allergen: </span>
              <span className="underline decoration-white/60 underline-offset-2">{danger.join(', ')}</span>
            </p>
            {caution.length > 0 && (
              <p className="text-xs sm:text-sm text-rose-100 font-semibold">
                <span>Also may contain: </span>
                <span>{caution.join(', ')}</span>
              </p>
            )}
          </div>
        </div>
      ) : caution.length > 0 ? (
        <div
          role="alert"
          className="rounded-2xl border-2 border-amber-500 bg-amber-100 text-amber-950 p-4 sm:p-5 flex items-start gap-3 shadow-sm"
        >
          <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-amber-700" />
          <div className="space-y-1">
            <p className="text-base sm:text-lg font-extrabold leading-snug">
              <span>This product may contain your allergen: </span>
              <span className="underline decoration-amber-700/60 underline-offset-2">{caution.join(', ')}</span>
            </p>
          </div>
        </div>
      ) : null}

      {/* Allergen section header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="allergen-priority-heading" className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>Allergen Information</span>
        </h2>
        <div className="flex items-center gap-2 text-[11px] font-bold text-stone-600">
          <span className="px-2.5 py-0.5 rounded-full bg-stone-100 border border-stone-200">
            <span>Source: </span>
            <span className="uppercase">{source.replace(/_/g, ' ')}</span>
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full border ${
              confidence === 'high'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : confidence === 'medium'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            <span>Confidence: </span>
            <span className="uppercase">{confidence}</span>
          </span>
        </div>
      </div>

      {/* Uncertain / missing notice */}
      {isUncertain && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-amber-950">
          <Info className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Allergen information is not certain.</span>
        </div>
      )}

      {/* Contains & May contain chips */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-3.5 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-rose-900">Contains</p>
          {contains.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {contains.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300 capitalize"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-500 font-medium">None reported in available records.</p>
          )}
        </div>

        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">May contain</p>
          {mayContain.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {mayContain.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 capitalize"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-500 font-medium">None reported in available records.</p>
          )}
        </div>
      </div>

      {/* Mandatory allergen disclaimer */}
      <p className="text-xs leading-relaxed font-semibold text-amber-950 bg-amber-50/70 border border-amber-200 rounded-xl px-3.5 py-2.5">
        This information comes from AI and public databases and may be wrong. Always read the package label yourself before buying or eating.
      </p>
    </section>
  );
}
