import React, { useEffect, useRef, useState } from 'react';
import { X, Barcode, Search, ScanLine, Camera, LoaderCircle, BookOpen, Sparkles, ExternalLink, Globe2, ChevronDown, ChevronUp } from 'lucide-react';
import { isClearlyNonFood, lookupBarcode, searchFood, searchFoodWeb } from '../utils/openFoodFacts';
import { soundFX } from '../utils/audio';

export default function BarcodeScannerModal({ isOpen, onClose, onBarcodeFound, initialQuery = '', language = 'en' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [webResearch, setWebResearch] = useState(null);
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [expandedTopics, setExpandedTopics] = useState({});
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (!isOpen) stopCamera();
    return () => stopCamera();
  }, [isOpen]);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setScanning(false);
  }

  async function startCamera() {
    setError('');
    if (!('BarcodeDetector' in window)) {
      setError('Live barcode scanning is not supported by this browser. Enter the barcode below to look it up.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setScanning(true);
      const desiredFormats = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'];
      const supported = await window.BarcodeDetector.getSupportedFormats?.();
      const formats = supported ? desiredFormats.filter((format) => supported.includes(format)) : desiredFormats;
      const detector = new window.BarcodeDetector({ formats });
      const poll = async () => {
        if (!streamRef.current || !videoRef.current) return;
        try {
          const codes = await detector.detect(videoRef.current);
          if (codes[0]?.rawValue) {
            stopCamera();
            setQuery(codes[0].rawValue);
            await findFood(codes[0].rawValue);
            return;
          }
        } catch { /* Keep scanning while the camera is focused. */ }
        if (streamRef.current) window.setTimeout(poll, 250);
      };
      window.setTimeout(poll, 300);
    } catch {
      setError('Camera could not start. Check browser permission, or enter the barcode below.');
    }
  }

  async function findFood(value = query) {
    const term = value.trim();
    if (!term) return;
    setBusy(true); setError(''); setResults([]); setWebResearch(null); soundFX.playScanBeep();
    try {
      const qrBarcode = term.match(/(?:product\/|\/)(\d{8,14})(?:\.html)?(?:[/?#]|$)/i)?.[1];
      const barcode = /^\d{8,14}$/.test(term) ? term : qrBarcode;
      if (barcode) {
        const product = await lookupBarcode(barcode, undefined, language);
        if (!product) {
          throw new Error('No product record was found for this barcode. Search for the printed product name or check the barcode and try again.');
        }
        soundFX.playSuccessChime(); onBarcodeFound(product); onClose();
      } else {
        if (isClearlyNonFood(term)) throw new Error('This is not a food item. Search or scan a food or beverage product.');
        const searchTerm = /^https?:\/\//i.test(term) ? (new URL(term).searchParams.get('q') || new URL(term).pathname.split('/').filter(Boolean).pop() || term) : term;
        const catalogue = await searchFood(searchTerm, undefined, language).then((products) => ({ products })).catch((dbError) => ({ products: [], error: dbError.message }));
        if (catalogue.products.length) {
          setResults(catalogue.products);
          setWebResearch(await searchFoodWeb(searchTerm, language).catch((webError) => ({ error: webError.message, report: '', sources: [] })));
        } else {
          const web = await searchFoodWeb(searchTerm, language);
          if (!web.report) throw new Error(catalogue.error || 'No matching products were found. Try a more specific food name.');
          setWebResearch(web);
        }
      }
    } catch (e) { setError(e.message || 'Could not reach Open Food Facts. Check your connection and retry.'); }
    finally { setBusy(false); }
  }

  useEffect(() => {
    if (isOpen && initialQuery.trim()) {
      setQuery(initialQuery);
      void findFood(initialQuery);
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-stone-900 text-white rounded-3xl shadow-2xl border border-stone-800">
        <div className="flex items-center justify-between p-5 border-b border-stone-800">
          <div className="flex items-center gap-3"><Barcode className="w-5 h-5 text-brand-400"/><div><h3 className="text-sm font-bold">Find a food product</h3><p className="text-[11px] text-stone-400">Live lookup from Open Food Facts</p></div></div>
          <button onClick={() => { stopCamera(); onClose(); }} className="p-2 rounded-xl hover:bg-stone-800" aria-label="Close"><X className="w-5 h-5"/></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden flex items-center justify-center">
            <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${scanning ? '' : 'hidden'}`} />
            {!scanning && <div className="text-center text-stone-500"><ScanLine className="w-10 h-10 mx-auto mb-2"/><p className="text-xs">Scan a food barcode or QR code with your camera</p></div>}
            {scanning && <div className="absolute inset-8 border-2 border-brand-400/80 rounded-xl pointer-events-none"/>}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={scanning ? stopCamera : startCamera} className="min-h-11 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-semibold inline-flex justify-center gap-2 items-center"><Camera className="w-4 h-4"/>{scanning ? 'Stop camera' : 'Use camera'}</button>
            <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && findFood()} placeholder="Barcode or product name" className="min-h-11 min-w-0 flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-2.5 text-base sm:text-xs focus:outline-none focus:border-brand-500" />
            <button disabled={busy || !query.trim()} onClick={() => findFood()} className="min-h-11 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-xs font-bold inline-flex justify-center items-center gap-2">{busy ? <LoaderCircle className="w-4 h-4 animate-spin"/> : <Search className="w-4 h-4"/>}Find</button>
          </div>
          {error && <p className="text-xs text-rose-300">{error}</p>}
          {(busy || webResearch) && <section className="space-y-4 rounded-2xl border border-stone-700/80 bg-stone-800/60 p-4 sm:p-5">
            <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-brand-400"/><h4 className="text-sm font-bold text-brand-300">Web product search</h4></div>
            {busy && !webResearch ? <div className="grid animate-pulse gap-3 sm:grid-cols-2"><div className="h-28 rounded-2xl bg-stone-700/70 sm:col-span-2"/><div className="h-24 rounded-xl bg-stone-700/50"/><div className="h-24 rounded-xl bg-stone-700/50"/></div> : webResearch?.error ? <p className="text-xs text-stone-400">{webResearch.error}</p> : <>
              {webResearch?.report && <div className="grid gap-3 sm:grid-cols-2">{webResearch.report.split(/\n\n+/).map((block, index) => { const colon = block.indexOf(': '); const title = colon > 0 ? block.slice(0, colon) : 'Web summary'; const summary = colon > 0 ? block.slice(colon + 2) : block; const source = webResearch.sources?.find((item) => item.title === title); const expanded = Boolean(expandedTopics[index]); const best = index === 0; return <article key={`${title}-${index}`} className={`${best ? 'sm:col-span-2 border-brand-500/30 bg-gradient-to-br from-brand-950/70 to-stone-800 p-4' : 'border-stone-700 bg-stone-800/80 p-3.5'} rounded-2xl border shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5`}><div className="mb-2 flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2 text-xs font-bold text-brand-200">{best ? <Sparkles className="h-4 w-4"/> : <BookOpen className="h-3.5 w-3.5"/>}{best ? 'Best match' : 'Product topic'}</span><span data-no-translate className="max-w-[60%] truncate rounded-full border border-stone-600 bg-stone-900/70 px-2.5 py-1 text-[10px] text-stone-300">{title}</span></div><p data-no-translate className="text-xs leading-5 text-stone-200" style={expanded ? {} : { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' }}>{summary}</p>{summary.length > 100 && <button onClick={() => setExpandedTopics((previous) => ({ ...previous, [index]: !previous[index] }))} className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-300">{expanded ? <>Read less<ChevronUp className="h-3 w-3"/></> : <>Read more<ChevronDown className="h-3 w-3"/></>}</button>}{source && <a data-no-translate href={source.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-stone-600 bg-stone-900/70 px-2.5 py-1 text-[10px] text-stone-300 hover:border-brand-500/50"><Globe2 className="h-3 w-3 shrink-0 text-brand-400"/><span className="truncate">Wikipedia</span><ExternalLink className="h-3 w-3 shrink-0"/></a>}</article>; })}</div>}
              <div className="flex flex-wrap gap-2 border-t border-stone-700/70 pt-3">{(webResearch?.sources || []).filter((source) => /google|bing/i.test(source.title)).map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-stone-700 bg-stone-900/80 px-3 py-1.5 text-[10px] font-medium text-stone-300 transition hover:border-brand-500/40 hover:text-brand-200"><Search className="h-3 w-3 text-brand-400"/>{/^google/i.test(source.title) ? 'Google search' : 'Bing search'}<ExternalLink className="h-3 w-3"/></a>)}</div>
            </>}</section>}
          {!!results.length && <div className="space-y-2 max-h-64 overflow-y-auto">{results.map((product) => <button key={product.id} onClick={() => { soundFX.playSuccessChime(); onBarcodeFound(product); onClose(); }} className="w-full p-3 rounded-xl bg-stone-800 hover:bg-stone-700 flex gap-3 text-left items-center">{product.image && <img src={product.image} alt="" className="w-12 h-12 rounded-lg object-cover"/>}<span className="min-w-0 flex-1"><strong data-no-translate className="block text-xs truncate">{product.name}</strong><small data-no-translate className="text-stone-400">{product.brand} · {product.barcode}</small></span>{product.nutriScore && product.nutriScore !== '—' && <span className="text-xs text-brand-300">Nutri-Score {product.nutriScore}</span>}</button>)}</div>}
          <p className="text-[10px] text-stone-500">Product data is community contributed and may be incomplete. Nutrition values are shown per 100g when available.</p>
        </div>
      </div>
    </div>
  );
}
