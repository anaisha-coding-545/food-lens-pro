import React, { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';

const rules = [
  'If you skip sign up, your scan history will not be saved. You can sign up later in Settings.',
  'FoodLens gives food information, but it cannot guarantee that a product is safe for every person. Always check the package and allergy warnings; children should use it with an adult.',
  'Use the app responsibly. Do not use it to disrupt, harm, or misuse services.',
  'Review results carefully. Do not rely on information that seems irrelevant or incorrect.',
  'Children over 12 months may use FoodLens with adult supervision. Check that foods are appropriate for the child.'
];

export default function RulesPage({ onAccept, onDecline }) {
  const [choice, setChoice] = useState('');
  return <main className="flex-1 grid place-items-center px-4 py-10 sm:py-14">
    <section className="w-full max-w-2xl rounded-3xl border border-stone-200 bg-white p-6 sm:p-9 shadow-sm">
      <div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><ShieldCheck className="h-6 w-6"/></div><div><h1 className="text-2xl font-extrabold text-slate-900">Before you start</h1><p className="mt-1 text-sm text-stone-600">Please read and choose one option below.</p></div></div>
      <ol className="mt-7 space-y-3">
        {rules.map((rule, index) => <li key={rule} className="flex gap-3 rounded-2xl bg-stone-50 p-4 text-sm leading-6 text-stone-700"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-800">{index + 1}</span><span>{rule}</span></li>)}
      </ol>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" aria-pressed={choice === 'accept'} onClick={() => setChoice('accept')} className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 text-left text-sm font-bold ${choice === 'accept' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-300 text-stone-700'}`}><span className={`grid h-5 w-5 place-items-center rounded border ${choice === 'accept' ? 'border-emerald-700 bg-emerald-600 text-white' : 'border-stone-400'}`}>{choice === 'accept' && <Check className="h-4 w-4"/>}</span>I accept</button>
        <button type="button" aria-pressed={choice === 'decline'} onClick={() => { setChoice('decline'); window.setTimeout(onDecline, 250); }} className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 text-left text-sm font-bold ${choice === 'decline' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-300 text-stone-700'}`}><span className={`grid h-5 w-5 place-items-center rounded border ${choice === 'decline' ? 'border-emerald-700 bg-emerald-600 text-white' : 'border-stone-400'}`}>{choice === 'decline' && <Check className="h-4 w-4"/>}</span>I don't accept</button>
      </div>
      {choice && <button onClick={choice === 'accept' ? onAccept : onDecline} className="mt-4 min-h-12 w-full rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800">{choice === 'accept' ? 'Continue to FoodLens' : 'Return to sign up'}</button>}
    </section>
  </main>;
}
