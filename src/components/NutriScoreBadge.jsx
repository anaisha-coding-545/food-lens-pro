import React from 'react';

export default function NutriScoreBadge({ score = 'B', size = 'default' }) {
  const grades = [
    { grade: 'A', bg: 'bg-[#038141]', text: 'text-white', activeBorder: 'ring-4 ring-[#038141]/30' },
    { grade: 'B', bg: 'bg-[#85BB2F]', text: 'text-white', activeBorder: 'ring-4 ring-[#85BB2F]/30' },
    { grade: 'C', bg: 'bg-[#FECB02]', text: 'text-slate-900', activeBorder: 'ring-4 ring-[#FECB02]/30' },
    { grade: 'D', bg: 'bg-[#EE8100]', text: 'text-white', activeBorder: 'ring-4 ring-[#EE8100]/30' },
    { grade: 'E', bg: 'bg-[#E63E11]', text: 'text-white', activeBorder: 'ring-4 ring-[#E63E11]/30' },
  ];

  const currentGrade = score.toUpperCase();

  return (
    <div className="inline-flex flex-col items-start">
      <span className="text-[10px] font-black uppercase tracking-wider text-stone-500 mb-1">
        Official Nutri-Score
      </span>
      <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200 shadow-inner">
        {grades.map((item) => {
          const isActive = item.grade === currentGrade;
          return (
            <div
              key={item.grade}
              className={`flex items-center justify-center font-black rounded-lg transition-all duration-200 ${
                isActive
                  ? `${item.bg} ${item.text} scale-110 z-10 shadow-md ${item.activeBorder} ${
                      size === 'sm' ? 'w-6 h-7 text-xs' : 'w-7 h-9 text-sm'
                    }`
                  : `bg-stone-200/60 text-stone-400 opacity-60 ${
                      size === 'sm' ? 'w-5 h-6 text-[10px]' : 'w-6 h-7 text-xs'
                    }`
              }`}
            >
              {item.grade}
            </div>
          );
        })}
      </div>
    </div>
  );
}
