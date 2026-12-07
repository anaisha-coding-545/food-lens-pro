import React, { useState } from 'react';
import { Apple, ArrowRight, UserRound, Mail, LockKeyhole } from 'lucide-react';

export default function SignupPage({ onComplete, onSkip, language = 'en' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setError('Enter your name and a valid email address.');
      return;
    }
    onComplete({ name: name.trim(), email: cleanEmail, createdAt: new Date().toISOString() });
  }

  return <main className="flex-1 grid place-items-center px-4 py-10 sm:py-16">
    <section className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-6 sm:p-9 shadow-sm">
      <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Apple className="h-7 w-7"/></div>
      <h1 className="text-center text-3xl font-extrabold text-slate-900">Create your FoodLens profile</h1>
      <p className="mt-2 text-center text-sm leading-6 text-stone-600">Sign up to save your scan history on this device. You can also skip and use FoodLens without saved history.</p>
      <form onSubmit={submit} className="mt-7 space-y-4">
        <label className="block text-sm font-semibold text-slate-800">Name<div className="relative mt-1.5"><UserRound className="absolute left-3 top-3.5 h-4 w-4 text-stone-400"/><input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100" placeholder="Your name"/></div></label>
        <label className="block text-sm font-semibold text-slate-800">Email<div className="relative mt-1.5"><Mail className="absolute left-3 top-3.5 h-4 w-4 text-stone-400"/><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100" placeholder="you@example.com"/></div></label>
        <p className="flex gap-2 rounded-xl bg-stone-50 p-3 text-xs leading-5 text-stone-600"><LockKeyhole className="mt-0.5 h-4 w-4 shrink-0"/>Your profile and history are stored in this browser. This demo does not create a cloud account.</p>
        {error && <p role="alert" className="text-sm font-medium text-rose-700">{error}</p>}
        <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800">Continue <ArrowRight className="h-4 w-4"/></button>
      </form>
      <button onClick={onSkip} className="mt-3 min-h-11 w-full rounded-xl border border-stone-200 px-4 text-sm font-bold text-stone-700 hover:bg-stone-50">Skip for now</button>
      <p className="mt-4 text-center text-[11px] text-stone-500" lang={language}>You can create a profile later from Settings.</p>
    </section>
  </main>;
}
