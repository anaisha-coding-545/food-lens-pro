import React, { useEffect, useState } from 'react';
import { Sparkles, Scan, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import { soundFX } from '../utils/audio';

export default function ScanningOverlay({ imageUrl, onComplete, isWaiting = false }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(15);

  const steps = [
    { label: "Scanning food packaging & contours...", detail: "Computer vision boundary detection" },
    { label: "Checking allergens & nutrition label...", detail: "Matching personal allergy profile & Open Food Facts" },
    { label: "Searching web sources for verification...", detail: "Analyzing pros, cons, and dietary notes" },
    { label: "Synthesizing FoodLens report...", detail: "Preparing complete safety & nutrition view" },
  ];

  useEffect(() => {
    soundFX.playScanBeep();

    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          soundFX.playScanBeep();
          return prev + 1;
        }
        return prev;
      });
    }, isWaiting ? 1200 : 550);

    const progressInterval = setInterval(() => {
      setProgressPercent((prev) => {
        const cap = isWaiting ? 92 : 100;
        if (prev >= cap) {
          if (!isWaiting) clearInterval(progressInterval);
          return cap;
        }
        return Math.min(cap, prev + (isWaiting ? 3 : 4));
      });
    }, isWaiting ? 180 : 70);

    let finishTimeout;
    if (!isWaiting && typeof onComplete === 'function') {
      finishTimeout = setTimeout(() => {
        soundFX.playSuccessChime();
        onComplete();
      }, 2200);
    }

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
      if (finishTimeout) clearTimeout(finishTimeout);
    };
  }, [onComplete, isWaiting]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden text-center">
        
        {/* Glow backdrop */}
        <div className="absolute -top-20 -left-20 w-44 h-44 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Product preview with scanner beam */}
        <div className="relative w-44 h-44 mx-auto rounded-2xl overflow-hidden border-2 border-brand-500/60 shadow-lg shadow-brand-500/20 mb-6 bg-black flex items-center justify-center">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Scanning food" 
              className="w-full h-full object-cover filter brightness-90 contrast-105"
            />
          ) : (
            <Scan className="w-12 h-12 text-brand-400 animate-pulse" />
          )}
          {/* Laser beam overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-400/25 to-brand-500/10 pointer-events-none" />
          <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent laser-scanner shadow-[0_0_15px_#10B981]" />
          
          {/* HUD corners */}
          <div className="absolute top-2 left-2 text-[10px] font-mono text-brand-400 font-bold tracking-wider">
            [AI DEEP SCAN]
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-brand-300">
            {progressPercent}%
          </div>
        </div>

        {/* Title */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center">
            <Scan className="w-3.5 h-3.5 animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-stone-100">Analyzing Food Item</h3>
        </div>

        {/* Active Step status */}
        <div className="h-12 flex flex-col items-center justify-center mb-4">
          <p className="text-sm font-semibold text-brand-300 animate-pulse">
            {steps[currentStepIndex].label}
          </p>
          <p className="text-xs text-stone-400 mt-0.5">
            {steps[currentStepIndex].detail}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-stone-800 rounded-full h-2 mb-4 overflow-hidden p-0.5 border border-stone-700">
          <div 
            className="h-full bg-gradient-to-r from-brand-500 to-teal-400 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Steps bullet checklist */}
        <div className="grid grid-cols-4 gap-1.5 pt-2">
          {steps.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx <= currentStepIndex ? 'bg-brand-500' : 'bg-stone-800'
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
