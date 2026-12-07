import React from 'react';
import { X, Upload, Cpu, Award, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HowItWorksModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const steps = [
    {
      num: '01',
      title: 'Upload or Snap a Photo',
      desc: 'Take a clear picture of any packaged snack, drink, instant meal, or biscuit pack using your phone camera or upload from your gallery.',
      icon: Upload,
      color: 'from-emerald-500 to-brand-600',
    },
    {
      num: '02',
      title: 'Smart Ingredient & Label Scan',
      desc: 'Optical computer vision extracts the nutrition label: sugars, sodium, trans-fats, synthetic food colorings (TBHQ, MSG, azo dyes), and fiber.',
      icon: Cpu,
      color: 'from-teal-500 to-cyan-600',
    },
    {
      num: '03',
      title: 'Pros, Cons & Health Score',
      desc: 'View an instant 0–100 Health Score, straightforward advantages (good things), disadvantages (things to watch), and recommended clean swaps.',
      icon: Award,
      color: 'from-amber-500 to-brand-600',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-stone-200">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-stone-50/70">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">How FoodLens Works</h3>
            <p className="text-xs text-stone-500 font-medium">From food package snapshot to clear nutritional insights</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-black tracking-widest text-brand-600">
                        STEP {step.num}
                      </span>
                      <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${step.color} text-white flex items-center justify-center shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1.5">{step.title}</h4>
                    <p className="text-xs text-stone-600 leading-relaxed font-normal">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Key pillars */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
              Our 3 Guiding Principles
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-emerald-950 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                Unbiased, Science-Backed
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                Zero Marketing Jargon
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                Plain-English Food Literacy
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 bg-stone-50 border-t border-stone-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition-all"
          >
            Got it, Let’s Scan!
          </button>
        </div>

      </div>
    </div>
  );
}
