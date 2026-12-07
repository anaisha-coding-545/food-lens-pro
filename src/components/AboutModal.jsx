import React from 'react';
import { X, Heart, Shield, Sparkles, Apple, CheckCircle } from 'lucide-react';

export default function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-stone-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-stone-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm">
              <Apple className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">About FoodLens</h3>
              <p className="text-xs text-stone-500 font-medium">Smart Food Product Analyzer</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5 text-sm text-stone-600 leading-relaxed">
          <p>
            Modern food aisles are filled with deceptive packaging—bold buzzwords like <span className="font-semibold text-slate-800">"All Natural"</span>, <span className="font-semibold text-slate-800">"Real Fruit"</span>, or <span className="font-semibold text-slate-800">"Immunity Booster"</span> that often conceal excessive added sugars, saturated palm oil, and high chemical preservatives.
          </p>

          <div className="p-4 rounded-2xl bg-brand-50 border border-brand-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-900 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Our Mission
            </h4>
            <p className="text-xs text-brand-950 leading-relaxed font-normal">
              Empower everyday grocery shoppers and families to make informed, healthier dietary choices by presenting transparent, easy-to-understand advantages and disadvantages for any food product.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              How the FoodLens Health Index is Computed:
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <span><strong>Nutritional Balance:</strong> Assesses protein, dietary fiber, essential vitamins, and healthy unsaturated lipids.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <span><strong>Negative Penalties:</strong> Penalizes excessive sodium (&gt;20% DV), free sugars, and saturated palm fats.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <span><strong>Additives & NOVA Level:</strong> Flags synthetic dyes, MSG, and chemical stabilizers like TBHQ (E319).</span>
              </li>
            </ul>
          </div>

          <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-400">
            Disclaimer: FoodLens is designed for educational and informational purposes. Consult a certified clinical dietitian or medical specialist for personalized medical dietary advice.
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 bg-stone-50 border-t border-stone-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
