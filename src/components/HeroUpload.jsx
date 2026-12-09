import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Camera, 
  Sparkles, 
  ArrowRight, 
  X, 
  RefreshCw, 
  CheckCircle, 
  FileImage,
  Barcode,
  Search
} from 'lucide-react';
import { soundFX } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/uiTranslation';
import FeaturedFoods from './FeaturedFoods';

export default function HeroUpload({ 
  uploadedImage, 
  productName,
  onImageSelected, 
  onRemoveImage, 
  onTriggerCamera, 
  onTriggerBarcode,
  onAnalyze,
  onSearchFood
}) {
  const { language } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const [foodSearch, setFoodSearch] = useState('');
  const fileInputRef = useRef(null);

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = async (file) => {
    if (!file || !file.size) {
      alert('The selected file is empty. Choose a product photo.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      alert('Choose an image smaller than 15 MB.');
      return;
    }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      alert('Please choose a JPG, PNG, or WEBP image.');
      return;
    }
    soundFX.playClick();
    try {
      if (typeof createImageBitmap === 'function') {
        const bitmap = await createImageBitmap(file);
        if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 80_000_000) {
          bitmap.close?.();
          alert('This image has invalid or unsupported dimensions. Choose a smaller photo.');
          return;
        }
        const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close?.();
        const compressed = await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not prepare image.')), 'image/jpeg', 0.84));
        const reader = new FileReader();
        reader.onload = () => onImageSelected(reader.result, file.name);
        reader.onerror = () => alert('Could not read the selected image. Try another file.');
        reader.readAsDataURL(compressed);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => onImageSelected(reader.result, file.name);
      reader.onerror = () => alert('Could not read the selected image. Try another file.');
      reader.readAsDataURL(file);
    } catch {
      alert('Could not prepare the selected image. Try a JPG or PNG photo.');
    }
  };

  return (
    <section className="relative pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Ambient background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-brand-300/15 via-emerald-200/20 to-amber-200/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hero Headline & Subtitle */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs font-bold uppercase tracking-wider mb-5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-spin" />
          <span>{t('home.eyebrow', language)}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          {t('home.heroPrefix', language)} <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-emerald-600 to-teal-700">{t('home.heroAccent', language)}</span>
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-stone-600 font-normal leading-relaxed max-w-2xl mx-auto">
          {t('home.heroDescription', language)}
        </p>

        {/* Value pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-xs font-semibold text-stone-500">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-brand-600" />
            {t('home.prosCons', language)}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-brand-600" />
            {t('home.scorePill', language)}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-brand-600" />
            {t('home.scannerPill', language)}
          </span>
        </div>
      </div>

      {/* Main Upload Box / Center Stage */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-[32px] border border-stone-200/90 shadow-xl shadow-stone-200/50 p-6 sm:p-9 transition-all duration-200">
          
          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {!uploadedImage ? (
            /* Upload Drop Area */
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-200 flex flex-col items-center justify-center cursor-pointer ${
                isDragging 
                  ? 'border-brand-500 bg-brand-50/60 scale-[1.01]' 
                  : 'border-stone-200 hover:border-brand-400 bg-stone-50/50 hover:bg-stone-50'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              {/* Central Icon */}
              <div className="w-16 h-16 rounded-3xl bg-brand-100/70 border border-brand-200 flex items-center justify-center text-brand-700 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8" />
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                {t('home.dropTitle', language)}
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mb-6 max-w-sm">
                {t('home.dropDescription', language)}
              </p>

              {/* Action Buttons: 3 Input Channels (File, Camera, Barcode) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full" onClick={(e) => e.stopPropagation()}>
                
                {/* Upload Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-bold text-xs shadow-md shadow-brand-600/20 transition-all"
                >
                  <FileImage className="w-4 h-4" />
                  <span>{t('home.chooseImage', language)}</span>
                </button>

                {/* Camera Button */}
                <button
                  type="button"
                  onClick={onTriggerCamera}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-white hover:bg-stone-100 active:scale-95 text-slate-800 font-bold text-xs border border-stone-200 shadow-sm transition-all"
                >
                  <Camera className="w-4 h-4 text-brand-600" />
                  <span>{t('home.liveCamera', language)}</span>
                </button>

                {/* Barcode Scanner Button */}
                <button
                  type="button"
                  onClick={onTriggerBarcode}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 active:scale-95 text-white font-bold text-xs shadow-md transition-all"
                >
                  <Barcode className="w-4 h-4 text-brand-400" />
                  <span>{t('home.scanBarcode', language)}</span>
                </button>

              </div>

              <div className="mt-5 text-[11px] text-stone-400 font-medium">
                {t('home.supportedImages', language)}
              </div>
            </div>
          ) : (
            /* Uploaded Image Preview Mode */
            <div className="space-y-6">
              
              <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-900 max-h-80 flex items-center justify-center shadow-inner">
                <img
                  src={uploadedImage}
                  alt={t('home.productPreview', language)}
                  className="w-full max-h-80 object-contain mx-auto"
                />

                {/* Overlay badge with product name */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                  <span className="truncate max-w-[200px]">{productName || t('home.uploadedFood', language)}</span>
                </div>

                {/* Remove button */}
                <button
                  onClick={onRemoveImage}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-black/70 hover:bg-rose-600 text-white backdrop-blur-md transition-colors"
                  title={t('home.removeImage', language)}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Action Buttons for Preview */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Replace Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:w-1/3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-sm transition-colors"
                >
                  <RefreshCw className="w-4 h-4 text-stone-600" />
                  <span>{t('home.replacePhoto', language)}</span>
                </button>

                {/* Prominent Analyze Button */}
                <button
                  type="button"
                  onClick={onAnalyze}
                  className="w-full sm:w-2/3 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-teal-600 hover:from-brand-700 hover:to-teal-700 active:scale-95 text-white font-extrabold text-base shadow-lg shadow-brand-500/30 transition-all group"
                >
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>{t('home.scanFood', language)}</span>
                  <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          )}

        </div>
      </div>

      <form onSubmit={(event) => { event.preventDefault(); if (foodSearch.trim()) onSearchFood?.(foodSearch.trim()); }} className="mx-auto flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm sm:flex-row">
        <input value={foodSearch} onChange={(event) => setFoodSearch(event.target.value)} placeholder={t('home.searchPlaceholder', language)} aria-label={t('home.searchFood', language)} className="min-h-12 min-w-0 flex-1 rounded-xl border border-stone-200 bg-stone-50 px-4 text-base text-slate-900 placeholder:text-stone-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm" />
        <button type="submit" disabled={!foodSearch.trim()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 text-sm font-bold text-white hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"><Search className="h-4 w-4"/>{t('home.searchFood', language)}</button>
      </form>

      <FeaturedFoods onSearchFood={onSearchFood} />

    </section>
  );
}
