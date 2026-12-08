import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import HeroUpload from './components/HeroUpload';
import AnalysisResults from './components/AnalysisResults';
import ScanningOverlay from './components/ScanningOverlay';
import CameraModal from './components/CameraModal';
import BarcodeScannerModal from './components/BarcodeScannerModal';
import ScanHistoryDrawer from './components/ScanHistoryDrawer';
import HowItWorksModal from './components/HowItWorksModal';
import AboutModal from './components/AboutModal';
import Footer from './components/Footer';
import AIAnalysisResults from './components/AIAnalysisResults';
import SettingsPage from './components/SettingsPage';
import SignupPage from './components/SignupPage';
import RulesPage from './components/RulesPage';
import { localizeRenderedApp, TRANSLATION_WARNINGS } from './utils/uiTranslation';
import { useLanguage } from './context/LanguageContext';

import { SAMPLE_PRODUCTS } from './data/sampleProducts';
import {
  analyzeProductWithApi,
  buildAnalyzedProduct,
  buildFallbackProductFromOff,
  computeAllergyAlert,
  detectBarcodeInImage,
  lookupBarcode,
  matchProductResults,
  searchFood,
} from './utils/openFoodFacts';

function readDietaryStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem('foodlens_dietary_prefs') || 'null');
    if (Array.isArray(saved)) return { goals: saved, allergies: [] };
    if (saved && typeof saved === 'object') {
      return {
        goals: Array.isArray(saved.goals) ? saved.goals : ['low-sugar', 'low-sodium'],
        allergies: Array.isArray(saved.allergies) ? saved.allergies : []
      };
    }
  } catch {}
  return { goals: ['low-sugar', 'low-sodium'], allergies: [] };
}

export default function App() {
  const { language, setLanguage } = useLanguage();
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('foodlens_profile') || 'null'); } catch { return null; }
  });
  const [onboardingStep, setOnboardingStep] = useState(() => {
    try { return localStorage.getItem('foodlens_onboarding_complete') === 'true' ? 'app' : 'signup'; } catch { return 'signup'; }
  });
  const [activeView, setActiveView] = useState('home'); // 'home' | 'results' | 'ai' | 'settings'
  const [translationError, setTranslationError] = useState('');
  const appRootRef = useRef(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageName, setUploadedImageName] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [aiAnalysisError, setAiAnalysisError] = useState('');
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const analysisRequestId = useRef(0);

  // Scan History & Bookmarks persisted in localStorage
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('foodlens_profile') && localStorage.getItem('foodlens_history');
      const demoIds = new Set(SAMPLE_PRODUCTS.map((product) => product.id));
      return saved ? JSON.parse(saved).filter((product) => !demoIds.has(product.id)) : [];
    } catch (e) {
      return [];
    }
  });

  // User Dietary Preferences & Allergies persisted in foodlens_dietary_prefs
  const [initialDietary] = useState(() => readDietaryStorage());
  const [selectedDietaryPrefs, setSelectedDietaryPrefs] = useState(initialDietary.goals);
  const [userAllergies, setUserAllergies] = useState(initialDietary.allergies);

  // Save changes to localStorage
  useEffect(() => {
    try {
      if (profile) localStorage.setItem('foodlens_history', JSON.stringify(history));
      else localStorage.removeItem('foodlens_history');
    } catch (e) {}
  }, [history, profile]);

  useEffect(() => {
    try {
      localStorage.setItem('foodlens_dietary_prefs', JSON.stringify({
        goals: selectedDietaryPrefs,
        allergies: userAllergies
      }));
    } catch (e) {}
  }, [selectedDietaryPrefs, userAllergies]);

  // Modals & Overlay state
  const [isScanning, setIsScanning] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isBarcodeOpen, setIsBarcodeOpen] = useState(false);
  const [requestedFoodSearch, setRequestedFoodSearch] = useState('');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => localizeRenderedApp(appRootRef.current, language, setTranslationError), [language]);

  const handleChangeLanguage = (nextLanguage) => {
    setTranslationError('');
    setLanguage(nextLanguage);
    if (selectedProduct) {
      const returnView = activeView;
      const refresh = selectedProduct.barcode || selectedProduct.dataSource === 'Open Food Facts'
        ? handleBarcodeFound({ ...selectedProduct, rawAnalysis: null }, nextLanguage)
        : uploadedImage
          ? resolveProductImage(uploadedImage, uploadedImageName, nextLanguage)
          : null;
      // Keep Settings open while refreshing the report language in the background.
      if (refresh) void Promise.resolve(refresh).finally(() => setActiveView(returnView));
    }
  };

  // Helper to append a product to history without duplicates
  const addToHistory = (product) => {
    setHistory((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 20); // Keep last 20
    });
  };

  const handleToggleDietaryPref = (prefId) => {
    setSelectedDietaryPrefs((prev) =>
      prev.includes(prefId) ? prev.filter((id) => id !== prefId) : [...prev, prefId]
    );
  };

  const handleToggleAllergy = (allergen) => {
    setUserAllergies((prev) => {
      const next = prev.includes(allergen) ? prev.filter((item) => item !== allergen) : [...prev, allergen];
      if (selectedProduct?.allergens) {
        const nextAlert = computeAllergyAlert(next, selectedProduct.allergens);
        setSelectedProduct((curr) => (curr ? { ...curr, allergy_alert: nextAlert } : curr));
        setAiAnalysis((curr) => (curr ? { ...curr, allergy_alert: nextAlert } : curr));
      }
      return next;
    });
  };

  const handleClearAllData = () => {
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith('foodlens_'))
        .forEach((key) => localStorage.removeItem(key));
    } catch {}
    setProfile(null);
    setHistory([]);
    setSelectedDietaryPrefs(['low-sugar', 'low-sodium']);
    setUserAllergies([]);
    setTranslationError('');
    setLanguage('en');
  };

  // Analyze uploaded or captured packaging on the server. The API key stays server-side.
  const resolveProductImage = async (dataUrl, fileName, requestedLanguage = language) => {
    const requestId = ++analysisRequestId.current;
    setUploadedImage(dataUrl);
    setUploadedImageName(fileName);
    setSelectedProduct(null);
    setIsBarcodeOpen(false);
    setAiAnalysis(null);
    setAiAnalysisError('');
    setIsAiAnalyzing(true);
    setIsScanning(true);

    let offProduct = null;
    try {
      const detected = await detectBarcodeInImage(dataUrl).catch(() => null);
      const barcode = /^\d{8,14}$/.test(detected || '')
        ? detected
        : detected?.match(/(?:product\/|\/)(\d{8,14})(?:\.html)?(?:[/?#]|$)/i)?.[1];

      if (barcode) {
        offProduct = await lookupBarcode(barcode, undefined, requestedLanguage).catch(() => null);
      }

      const analysis = await analyzeProductWithApi({
        imageDataUrl: dataUrl,
        ...(offProduct ? { offProduct } : {}),
        userAllergies,
        language: requestedLanguage
      });

      if (requestId !== analysisRequestId.current) return;
      if (!analysis?.name) {
        throw new Error('Product identification is uncertain. Try a clearer photo, scan the barcode, or search by name.');
      }
      // Search OFF using progressively broader identity queries, then reject weak keyword-only matches.
      let offMatch = offProduct;
      if (!offMatch && analysis.name) {
        const queries = [...new Set([analysis.name, `${analysis.brand || ''} ${analysis.name || ''}`.trim(), `${analysis.brand || ''} ${analysis.variant || ''} ${analysis.product || ''}`.trim()].filter(Boolean))];
        const candidates = [];
        for (const query of queries) {
          try { candidates.push(...await searchFood(query, undefined, requestedLanguage)); } catch { /* Continue with the next query. */ }
          const best = matchProductResults(candidates, analysis);
          if (best && best.confidence >= 0.72) { offMatch = { ...best.product, matchConfidence: best.confidence }; break; }
        }
        if (!offMatch) {
          const best = matchProductResults(candidates, analysis);
          if (best) offMatch = { ...best.product, matchConfidence: best.confidence };
        }
      }
      const finalProduct = buildAnalyzedProduct({
        analysis,
        offProduct: offMatch,
        image: dataUrl || offProduct?.image || '',
        fileName,
        language: requestedLanguage,
        userAllergies
      });
      setAiAnalysis(analysis);
      setSelectedProduct(finalProduct);
      finalProduct.identificationConfidence = analysis.identification_confidence || 'medium';
      const packageNutritionCount = Object.values(analysis.nutrients_per_100g || {}).filter((value) => value != null).length;
      finalProduct.dataVerification = offMatch
        ? (packageNutritionCount ? 'Open Food Facts + package label' : 'Open Food Facts')
        : (packageNutritionCount ? 'Package image / OCR' : 'AI interpretation');
      finalProduct.nutritionConflicts = analysis.nutrition_conflicts || [];
      const verifiedNutritionCount = Object.values(offMatch?.reportedNutrition || {}).filter((value) => value != null).length;
      finalProduct.analysisState = analysis.identified === false || analysis.identification_confidence === 'low'
        ? 'identification_uncertain'
        : offMatch && verifiedNutritionCount >= 3 ? 'verified_match' : 'identified_data_incomplete';
      if (offMatch) {
        finalProduct.dataSource = packageNutritionCount ? 'Open Food Facts + package label' : 'Open Food Facts';
        finalProduct.sourceUrl = offMatch.sourceUrl;
      }
      addToHistory(finalProduct);
      setActiveView('ai');
    } catch (error) {
      if (requestId !== analysisRequestId.current) return;
      const friendlyError = error?.message || 'Product analysis failed. Check your connection and retry.';
      if (offProduct) {
        const fallbackProduct = buildFallbackProductFromOff(
          offProduct,
          userAllergies,
          dataUrl || offProduct.image,
          fileName,
          requestedLanguage
        );
        setSelectedProduct(fallbackProduct);
        setAiAnalysis(fallbackProduct.rawAnalysis);
        setAiAnalysisError(`AI analysis failed: ${friendlyError} Showing available Open Food Facts data.`);
        addToHistory(fallbackProduct);
        setActiveView('ai');
      } else {
        setSelectedProduct(null);
        setAiAnalysis(null);
        setAiAnalysisError(friendlyError);
        setActiveView('ai');
      }
    } finally {
      if (requestId === analysisRequestId.current) {
        setIsAiAnalyzing(false);
        setIsScanning(false);
      }
    }
  };

  const handleImageSelected = (dataUrl, fileName) => resolveProductImage(dataUrl, fileName);

  // Handle capture from CameraModal
  const handleCapturePhoto = (dataUrl, label = 'Live Camera Snapshot') => {
    resolveProductImage(dataUrl, label);
  };

  const handleFoodNameSearch = (name) => {
    setRequestedFoodSearch(name);
    setIsBarcodeOpen(true);
  };

  // Handle barcode scanned or product chosen from search/history
  const handleBarcodeFound = async (product, requestedLanguage = language) => {
    if (product?.rawAnalysis && product.analysisLanguage === requestedLanguage) {
      const updatedAlert = computeAllergyAlert(userAllergies, product.rawAnalysis.allergens || product.allergens);
      const refreshed = { ...product, allergy_alert: updatedAlert };
      setUploadedImage(refreshed.image || null);
      setUploadedImageName(refreshed.name || '');
      setSelectedProduct(refreshed);
      setAiAnalysis({ ...product.rawAnalysis, allergy_alert: updatedAlert });
      setAiAnalysisError('');
      setIsAiAnalyzing(false);
      setIsScanning(false);
      setActiveView('ai');
      return;
    }

    const requestId = ++analysisRequestId.current;
    setIsScanning(true);
    setIsAiAnalyzing(true);
    setAiAnalysis(null);
    setAiAnalysisError('');

    const localizedProduct = product.barcode
      ? await lookupBarcode(product.barcode, undefined, requestedLanguage).catch(() => product)
      : product;

    if (requestId !== analysisRequestId.current) return;
    setUploadedImage(localizedProduct.image || product.image || null);
    setUploadedImageName(localizedProduct.name || product.name);

    try {
      const analysis = await analyzeProductWithApi({
        offProduct: localizedProduct,
        userAllergies,
        language: requestedLanguage
      });
      if (requestId !== analysisRequestId.current) return;
      const finalProduct = buildAnalyzedProduct({
        analysis,
        offProduct: localizedProduct,
        image: localizedProduct.image || product.image || '',
        fileName: localizedProduct.name || product.name,
        language: requestedLanguage,
        userAllergies
      });
      setAiAnalysis(analysis);
      setSelectedProduct(finalProduct);
      addToHistory(finalProduct);
      setActiveView('ai');
    } catch (error) {
      if (requestId !== analysisRequestId.current) return;
      const fallbackProduct = buildFallbackProductFromOff(
        localizedProduct,
        userAllergies,
        localizedProduct.image || product.image || '',
        localizedProduct.name || product.name,
        requestedLanguage
      );
      setSelectedProduct(fallbackProduct);
      setAiAnalysis(fallbackProduct.rawAnalysis);
      setAiAnalysisError('We couldn\'t identify this product. Try a clearer photo, scan the barcode, or search by name. Showing the matched Open Food Facts record.');
      addToHistory(fallbackProduct);
      setActiveView('ai');
    } finally {
      if (requestId === analysisRequestId.current) {
        setIsAiAnalyzing(false);
        setIsScanning(false);
      }
    }
  };

  // Remove uploaded image
  const handleRemoveImage = () => {
    analysisRequestId.current += 1;
    setUploadedImage(null);
    setUploadedImageName('');
    setSelectedProduct(null);
    setAiAnalysis(null);
    setAiAnalysisError('');
    setIsAiAnalyzing(false);
    setIsScanning(false);
  };

  // Trigger analysis sequence
  const handleStartAnalysis = () => {
    if (uploadedImage) {
      resolveProductImage(uploadedImage, uploadedImageName);
      return;
    }
    if (!selectedProduct) {
      setIsBarcodeOpen(true);
      return;
    }
    addToHistory(selectedProduct);
    setIsScanning(true);
  };

  // When scan animation completes (used for synchronous legacy flow only)
  const handleScanningComplete = () => {
    setIsScanning(false);
    setActiveView('results');
  };

  // Reset to Home
  const handleResetToHome = () => {
    analysisRequestId.current += 1;
    setActiveView('home');
    setUploadedImage(null);
    setUploadedImageName('');
    setSelectedProduct(null);
    setAiAnalysis(null);
    setAiAnalysisError('');
    setIsAiAnalyzing(false);
    setIsScanning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRejectProduct = (searchHint = '') => {
    setRequestedFoodSearch(searchHint);
    setIsBarcodeOpen(true);
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('foodlens_history');
    } catch (e) {}
  };

  const handleSignup = (nextProfile) => {
    try { localStorage.setItem('foodlens_profile', JSON.stringify(nextProfile)); } catch {}
    setProfile(nextProfile);
    setOnboardingStep('rules');
  };

  const handleSkipSignup = () => {
    try { localStorage.removeItem('foodlens_profile'); localStorage.removeItem('foodlens_history'); } catch {}
    setProfile(null);
    setHistory([]);
    setOnboardingStep('rules');
  };

  const handleAcceptRules = () => {
    try { localStorage.setItem('foodlens_onboarding_complete', 'true'); } catch {}
    setOnboardingStep('app');
  };

  const handleSignupLater = () => setOnboardingStep('signup-later');
  const handleSignupLaterComplete = (nextProfile) => {
    try { localStorage.setItem('foodlens_profile', JSON.stringify(nextProfile)); } catch {}
    setProfile(nextProfile);
    setOnboardingStep('app');
  };

  const handleSwitchProductInResults = (newProd) => {
    setSelectedProduct(newProd);
    setUploadedImage(newProd.image);
    setUploadedImageName(newProd.name);
    if (newProd.rawAnalysis) setAiAnalysis(newProd.rawAnalysis);
    addToHistory(newProd);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={appRootRef} className="min-h-screen flex flex-col bg-[#FAF8F5] text-slate-800 font-sans selection:bg-brand-500 selection:text-white">
      {onboardingStep === 'signup' && <SignupPage onComplete={handleSignup} onSkip={handleSkipSignup} language={language} />}
      {onboardingStep === 'signup-later' && <SignupPage onComplete={handleSignupLaterComplete} onSkip={() => setOnboardingStep('app')} language={language} />}
      {onboardingStep === 'rules' && <RulesPage onAccept={handleAcceptRules} onDecline={() => { try { localStorage.removeItem('foodlens_profile'); localStorage.removeItem('foodlens_history'); } catch {} setProfile(null); setHistory([]); setOnboardingStep('signup'); }} />}
      {onboardingStep === 'app' && <>
      
      {/* Navigation Bar */}
      <Navbar
        activeView={activeView}
        onResetToHome={handleResetToHome}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
        onOpenBarcode={() => setIsBarcodeOpen(true)}
          onOpenSettings={() => setActiveView('settings')}
          language={language}
      />

      {translationError && language !== 'en' && (
        <div data-no-translate role="alert" className="mx-auto mt-3 w-[calc(100%-2rem)] max-w-7xl rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950">
          {TRANSLATION_WARNINGS[language] || TRANSLATION_WARNINGS.en}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'home' ? (
          <HeroUpload
            uploadedImage={uploadedImage}
            productName={uploadedImageName}
            onImageSelected={handleImageSelected}
            onRemoveImage={handleRemoveImage}
            onTriggerCamera={() => setIsCameraOpen(true)}
            onTriggerBarcode={() => setIsBarcodeOpen(true)}
            onAnalyze={handleStartAnalysis}
            onSearchFood={handleFoodNameSearch}
          />
        ) : activeView === 'settings' ? (
          <SettingsPage
            language={language}
            onChangeLanguage={handleChangeLanguage}
            onSignup={handleSignupLater}
            profile={profile}
            userAllergies={userAllergies}
            onToggleAllergy={handleToggleAllergy}
            onClearAllData={handleClearAllData}
          />
        ) : activeView === 'ai' ? (
          <AIAnalysisResults
            image={uploadedImage}
            fileName={uploadedImageName}
            product={selectedProduct}
            result={aiAnalysis}
            loading={isAiAnalyzing}
            error={aiAnalysisError}
            language={language}
            onBack={handleResetToHome}
            onRetry={() => {
              if (uploadedImage && !selectedProduct?.barcode) {
                resolveProductImage(uploadedImage, uploadedImageName);
              } else if (selectedProduct) {
                handleBarcodeFound({ ...selectedProduct, rawAnalysis: null });
              }
            }}
            onRejectProduct={handleRejectProduct}
            onScanBarcode={() => { setRequestedFoodSearch(''); setIsBarcodeOpen(true); }}
            allProducts={[...history.filter((h) => h.id !== selectedProduct?.id), ...SAMPLE_PRODUCTS]}
            onSwitchProduct={handleSwitchProductInResults}
            selectedDietaryPrefs={selectedDietaryPrefs}
            onToggleDietaryPref={handleToggleDietaryPref}
          />
        ) : (
          <AnalysisResults
            product={selectedProduct || SAMPLE_PRODUCTS[0]}
            onAnalyzeAnother={handleResetToHome}
            onRejectProduct={handleRejectProduct}
            allProducts={[...history.filter((h) => h.id !== selectedProduct?.id), ...SAMPLE_PRODUCTS]}
            onSwitchProduct={handleSwitchProductInResults}
            selectedDietaryPrefs={selectedDietaryPrefs}
            onToggleDietaryPref={handleToggleDietaryPref}
          />
        )}
      </main>

      {/* Scanning Laser Animation Overlay */}
      {isScanning && (
        <ScanningOverlay
          imageUrl={uploadedImage || selectedProduct?.image}
          isWaiting={isAiAnalyzing}
          onComplete={handleScanningComplete}
        />
      )}

      {/* Camera Capture Modal */}
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapturePhoto={handleCapturePhoto}
      />

      {/* Barcode Scanner Modal */}
      <BarcodeScannerModal
        isOpen={isBarcodeOpen}
        initialQuery={requestedFoodSearch}
        language={language}
        onClose={() => { setIsBarcodeOpen(false); setRequestedFoodSearch(''); }}
        onBarcodeFound={handleBarcodeFound}
      />

      {/* Scan History Slide-over Drawer */}
      <ScanHistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        historyIsSaved={Boolean(profile)}
        onClearHistory={handleClearHistory}
        onSelectProduct={(prod) => {
          handleBarcodeFound(prod);
        }}
      />

      {/* How It Works Modal */}
      <HowItWorksModal
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Footer */}
      <Footer
        onResetToHome={handleResetToHome}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />
      </>}

    </div>
  );
}
