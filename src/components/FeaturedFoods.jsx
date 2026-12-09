import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, LoaderCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { searchFood } from '../utils/openFoodFacts';

// Search specific brands instead of broad category phrases; broad queries often
// return catalog records without a usable package photo.
const featuredSearches = [
  { brand: 'Frooti', query: 'Frooti mango drink', terms: ['frooti'] },
  { brand: 'Coca-Cola', query: 'Coca-Cola drink', terms: ['coca-cola', 'coca cola'] },
  { brand: 'Cadbury', query: 'Cadbury Dairy Milk chocolate', terms: ['cadbury', 'dairy milk'] },
  { brand: 'KitKat', query: 'KitKat chocolate', terms: ['kitkat', 'kit kat'] },
  { brand: 'Maaza', query: 'Maaza mango drink', terms: ['maaza'] },
  { brand: "Lay's", query: "Lay's Classic chips", terms: ["lay's", 'lays'] },
  { brand: 'Oreo', query: 'Oreo Original cookies', terms: ['oreo'] },
  { brand: 'Pepsi', query: 'Pepsi cola drink', terms: ['pepsi'] },
  { brand: 'Snickers', query: 'Snickers chocolate bar', terms: ['snickers'] },
  { brand: 'Pringles', query: 'Pringles Original crisps', terms: ['pringles'] },
  { brand: 'Doritos', query: 'Doritos tortilla chips', terms: ['doritos'] }
];

export default function FeaturedFoods({ onSearchFood }) {
  const { language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setExpanded(false);
    Promise.allSettled(featuredSearches.map(async (item) => {
      const candidates = await searchFood(item.query, controller.signal, language);
      const match = candidates.find((product) => {
        if (!product.image || !product.name) return false;
        const identity = `${product.brand || ''} ${product.name}`.toLowerCase();
        return item.terms.some((term) => identity.includes(term));
      });
      const hasCatalogBrand = match?.brand && match.brand !== 'Brand not listed';
      return match ? { ...match, brand: hasCatalogBrand ? match.brand : item.brand, featuredSearch: item.query } : null;
    })).then((results) => {
      if (controller.signal.aborted) return;
      const unique = new Map();
      for (const result of results) {
        if (result.status !== 'fulfilled' || !result.value) continue;
        const product = result.value;
        unique.set(product.barcode || product.id, product);
      }
      const loaded = [...unique.values()];
      setProducts(loaded);
      if (!loaded.length) setError('The live catalog did not return pictured products. Check your connection and try again.');
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [language]);

  const visibleProducts = expanded ? products : products.slice(0, 4);
  return <section aria-labelledby="popular-products-heading" className="mx-auto w-full max-w-7xl space-y-5 pt-4">
    <div className="flex items-end justify-between gap-3">
      <div>
        <h2 id="popular-products-heading" className="text-xl font-extrabold text-slate-900 sm:text-2xl">Popular drinks, snacks & chocolates</h2>
        <p className="mt-1 text-sm text-stone-600">Explore real branded products and their available nutrition, ingredients, and allergen data.</p>
      </div>
      {loading && <LoaderCircle aria-label="Loading products" className="mb-1 h-5 w-5 shrink-0 animate-spin text-emerald-700"/>}
    </div>

    {error && !loading && <p role="status" className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-600">{error}</p>}
    {!!visibleProducts.length && <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {visibleProducts.map((product) => <button key={product.barcode || product.id} type="button" onClick={() => onSearchFood?.(`${product.brand} ${product.name}`)} className="group min-w-0 overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-600">
        <div className="flex aspect-square items-center justify-center bg-stone-50 p-3 sm:aspect-[4/3]">
          <img loading="lazy" src={product.image} alt={`${product.brand} ${product.name}`} className="h-full w-full object-contain mix-blend-multiply"/>
        </div>
        <div className="space-y-1 p-3">
          <p data-no-translate className="truncate text-[10px] font-bold uppercase tracking-wide text-emerald-800">{product.brand}</p>
          <p data-no-translate className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-slate-900">{product.name}</p>
          <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-emerald-800">View information <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"/></span>
        </div>
      </button>)}
    </div>}

    {products.length > 4 && <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} className="mx-auto inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-700 px-5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50">
      {expanded ? 'Show fewer' : 'See more'} {expanded ? <ChevronUp className="h-4 w-4"/> : <ChevronDown className="h-4 w-4"/>}
    </button>}
  </section>;
}
