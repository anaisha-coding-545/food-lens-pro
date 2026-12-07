import React, { useEffect, useState } from 'react';
import { Award, ShieldAlert, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export default function HealthScoreGauge({ score, rating, size = 'default' }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const hasScore = Number.isFinite(score);

  // Smooth count up animation
  useEffect(() => {
    let start = 0;
    const end = hasScore ? Math.min(100, Math.max(0, score)) : 0;
    const duration = 1200;
    const stepTime = Math.max(10, Math.floor(duration / (end || 1)));
    
    setAnimatedScore(0);
    const timer = setInterval(() => {
      start += 1;
      if (start >= end) {
        setAnimatedScore(end);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [score, hasScore]);

  if (!hasScore) return (
    <div className="flex min-h-48 flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white p-6 text-center shadow-sm">
      <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Food Health Score</span>
      <span className="mt-4 text-xl font-extrabold text-stone-500">Not enough data</span>
      <span className="mt-1 text-xs text-stone-400">Nutrition information is unavailable.</span>
    </div>
  );

  // Determine color scheme based on score
  const getTheme = (val) => {
    if (val >= 80) {
      return {
        label: 'Excellent',
        subtext: 'Nutrient-rich, wholesome food choice with high natural value.',
        stroke: '#059669', // Emerald 600
        strokeBg: '#D1FAE5',
        badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dotColor: 'bg-emerald-500',
        ringColor: 'ring-emerald-500/20',
        icon: Award,
        gradientId: 'grad-excellent',
        startColor: '#34D399',
        stopColor: '#059669'
      };
    } else if (val >= 60) {
      return {
        label: 'Good',
        subtext: 'Favourable nutritional balance with minor areas to moderate.',
        stroke: '#10B981', // Brand green
        strokeBg: '#ECFDF5',
        badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
        dotColor: 'bg-teal-500',
        ringColor: 'ring-teal-500/20',
        icon: CheckCircle2,
        gradientId: 'grad-good',
        startColor: '#6EE7B7',
        stopColor: '#0D9488'
      };
    } else if (val >= 40) {
      return {
        label: 'Average',
        subtext: 'Moderate nutritional concerns; consume occasionally with balance.',
        stroke: '#F59E0B', // Amber 500
        strokeBg: '#FEF3C7',
        badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
        dotColor: 'bg-amber-500',
        ringColor: 'ring-amber-500/20',
        icon: AlertTriangle,
        gradientId: 'grad-average',
        startColor: '#FCD34D',
        stopColor: '#D97706'
      };
    } else {
      return {
        label: 'Poor',
        subtext: 'Significant concerns: high sodium, unhealthy fats, sugars, or additives.',
        stroke: '#E11D48', // Rose / Red
        strokeBg: '#FFE4E6',
        badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
        dotColor: 'bg-rose-500',
        ringColor: 'ring-rose-500/20',
        icon: ShieldAlert,
        gradientId: 'grad-poor',
        startColor: '#FB7185',
        stopColor: '#BE123C'
      };
    }
  };

  const theme = getTheme(score);
  const StatusIcon = theme.icon;

  // Circular calculations
  const radius = 62;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl border border-stone-200/90 shadow-sm relative overflow-hidden">
      
      {/* Background ambient light */}
      <div 
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ backgroundColor: theme.stroke }}
      />

      <div className="flex items-center justify-between w-full mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${theme.dotColor} animate-pulse`} />
          Food Health Score
        </span>
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${theme.badgeBg}`}>
          <StatusIcon className="w-3.5 h-3.5" />
          {theme.label}
        </span>
      </div>

      {/* Circular Progress Gauge */}
      <div className="relative my-2 flex items-center justify-center">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90 filter drop-shadow-sm"
        >
          <defs>
            <linearGradient id={theme.gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.startColor} />
              <stop offset="100%" stopColor={theme.stopColor} />
            </linearGradient>
          </defs>
          
          {/* Background track circle */}
          <circle
            stroke="#F1EFE9"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />

          {/* Animated progress circle */}
          <circle
            stroke={`url(#${theme.gradientId})`}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{
              strokeDashoffset,
              transition: 'stroke-dashoffset 0.8s ease-out',
              strokeLinecap: 'round'
            }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>

        {/* Inner Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">
              {animatedScore}
            </span>
            <span className="text-sm font-semibold text-stone-400 ml-0.5">/100</span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mt-[-2px]">
            Index
          </span>
        </div>
      </div>

      {/* Description & Verdict */}
      <div className="mt-3">
        <p className="text-xs text-stone-600 leading-relaxed font-medium max-w-xs">
          {theme.subtext}
        </p>
      </div>

      {/* Scale Bar Reference */}
      <div className="w-full mt-4 pt-3 border-t border-stone-100">
        <div className="h-1.5 w-full bg-stone-100 rounded-full flex overflow-hidden">
          <div className="w-[40%] bg-rose-400" title="Poor (0-39)" />
          <div className="w-[20%] bg-amber-400" title="Average (40-59)" />
          <div className="w-[20%] bg-teal-400" title="Good (60-79)" />
          <div className="w-[20%] bg-emerald-500" title="Excellent (80-100)" />
        </div>
        <div className="flex justify-between text-[10px] text-stone-400 font-semibold mt-1 px-0.5">
          <span>0 (Poor)</span>
          <span>40</span>
          <span>60</span>
          <span>80</span>
          <span>100 (Best)</span>
        </div>
      </div>

    </div>
  );
}
