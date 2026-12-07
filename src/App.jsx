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
import { APP_LANGUAGES, localizeRenderedApp, TRANSLATION_WARNINGS } from './utils/uiTranslation';

import { SAMPLE_PRODUCTS } from './data/sampleProducts';
import { createFoodAnalysis, detectBarcodeInImage, lookupBarcode, readLabelTextInImage, searchFoodWeb } from './utils/openFoodFacts';

export default function App() {
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('foodlens_profile') || 'null'); } catch { return null; }
  });
  const [onboardingStep, setOnboardingStep] = useState(() => {
    try { return localStorage.getItem('foodlens_onboarding_complete') === 'true' ? 'app' : 'signup'; } catch { return 'signup'; }
  });
  const [activeView, setActiveView] = useState('home'); // 'home' | 'results' | 'ai' | 'settings'
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('foodlens_language');
      return APP_LANGUAGES.some((item) => item.id === saved) ? saved : 'en';
    } catch { return 'en'; }
  });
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

  // User Dietary Preferences persisted in localStorage
  const [selectedDietaryPrefs, setSelectedDietaryPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem('foodlens_dietary_prefs');
      return saved ? JSON.parse(saved) : ['low-sugar', 'low-sodium'];
    } catch (e) {
      return ['low-sugar', 'low-sodium'];
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      if (profile) localStorage.setItem('foodlens_history', JSON.stringify(history));
      else localStorage.removeItem('foodlens_history');
    } catch (e) {}
  }, [history, profile]);

  useEffect(() => {
    try {
      localStorage.setItem('foodlens_dietary_prefs', JSON.stringify(selectedDietaryPrefs));
    } catch (e) {}
  }, [selectedDietaryPrefs]);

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
    if (!APP_LANGUAGES.some((item) => item.id === nextLanguage)) return;
    try { localStorage.setItem('foodlens_language', nextLanguage); } catch { /* Keep selection for this session. */ }
    setTranslationError('');
    setLanguage(nextLanguage);
    if (activeView === 'ai' && selectedProduct) handleBarcodeFound(selectedProduct, nextLanguage);
    else if (activeView === 'ai' && uploadedImage) resolveProductImage(uploadedImage, uploadedImageName, nextLanguage);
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
    setActiveView('ai');
    try {
      const detected = await detectBarcodeInImage(dataUrl);
      const barcode = /^\d{8,14}$/.test(detected || '') ? detected : detected?.match(/(?:product\/|\/)(\d{8,14})(?:\.html)?(?:[/?#]|$)/i)?.[1];
      if (!barcode) {
        const labelText = await readLabelTextInImage(dataUrl);
        const candidates = labelText.split(/\r?\n/).map((line) => line.replace(/[^\p{L}\p{N}&' -]/gu, ' ').trim()).filter((line) => line.length >= 3 && line.length <= 48 && !/\d{3,}|nutrition|ingredients|energy|protein|carbohydrate|sugar|fat|sodium|per 100/i.test(line));
        const labelQuery = candidates.slice(0, 4).join(' ');
        if (labelQuery) {
          if (requestId === analysisRequestId.current) {
            setAiAnalysisError('No barcode was readable. Searching the product wording detected on the package; check the match before using its information.');
            setRequestedFoodSearch(labelQuery);
            setIsBarcodeOpen(true);
          }
          return;
        }
        throw new Error('No readable barcode or package wording was found. Without an image-recognition service, FoodLens can identify package photos only when it can read a barcode or label text. Search by the printed product name.');
      }
      const product = await lookupBarcode(barcode, undefined, requestedLanguage);
      if (!product) {
        const labelText = await readLabelTextInImage(dataUrl);
        const candidates = labelText.split(/\r?\n/).map((line) => line.replace(/[^\p{L}\p{N}&' -]/gu, ' ').trim()).filter((line) => line.length >= 3 && line.length <= 48 && !/\d{3,}|nutrition|ingredients|energy|protein|carbohydrate|sugar|fat|sodium|per 100/i.test(line));
        const labelQuery = candidates.slice(0, 4).join(' ');
        if (labelQuery && requestId === analysisRequestId.current) {
          setAiAnalysisError('This barcode is not in the product catalogue. Searching the package wording detected in the photo; verify any match against the label.');
          setRequestedFoodSearch(labelQuery);
          setIsBarcodeOpen(true);
          return;
        }
        throw new Error('This barcode is not listed in Open Food Facts. Search by the product name or check the barcode and try again.');
      }
      const web = await searchFoodWeb(product.name, requestedLanguage).catch(() => ({ sources: [] }));
      const result = createFoodAnalysis(product, requestedLanguage, web.sources);
      if (requestId === analysisRequestId.current) {
        setAiAnalysis(result);
        addToHistory(product);
      }
    } catch (error) {
      if (requestId === analysisRequestId.current) setAiAnalysisError(error.message || 'Food analysis failed.');
    } finally {
      if (requestId === analysisRequestId.current) setIsAiAnalyzing(false);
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

  // Handle barcode scanned
  const handleBarcodeFound = async (product, requestedLanguage = language) => {
    const localizedProduct = product.barcode
      ? await lookupBarcode(product.barcode, undefined, requestedLanguage).catch(() => product)
      : product;
    setUploadedImage(localizedProduct.image || product.image || null);
    setUploadedImageName(localizedProduct.name || product.name);
    setSelectedProduct(localizedProduct);
    addToHistory(localizedProduct);
    setAiAnalysis(null);
    setAiAnalysisError('');
    setIsAiAnalyzing(true);
    setActiveView('ai');
    try {
      const web = await searchFoodWeb(localizedProduct.name, requestedLanguage).catch(() => ({ sources: [] }));
      setAiAnalysis(createFoodAnalysis(localizedProduct, requestedLanguage, web.sources));
    } catch (error) {
      setAiAnalysisError(error.message || 'Could not prepare the product report.');
    } finally { setIsAiAnalyzing(false); }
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
  };

  // Trigger analysis sequence
  const handleStartAnalysis = () => {
    if (!selectedProduct) {
      setIsBarcodeOpen(true);
      return;
    }
    if (selectedProduct) {
      addToHistory(selectedProduct);
    }
    setIsScanning(true);
  };

  // When scan animation completes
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          <SettingsPage language={language} onChangeLanguage={handleChangeLanguage} onSignup={handleSignupLater} profile={profile} />
        ) : activeView === 'ai' ? (
          <AIAnalysisResults
            image={uploadedImage}
            fileName={uploadedImageName}
            result={aiAnalysis}
            loading={isAiAnalyzing}
            error={aiAnalysisError}
            language={language}
            onBack={handleResetToHome}
            onRetry={() => resolveProductImage(uploadedImage, uploadedImageName)}
          />
        ) : (
          <AnalysisResults
            product={selectedProduct || SAMPLE_PRODUCTS[0]}
            onAnalyzeAnother={handleResetToHome}
            allProducts={SAMPLE_PRODUCTS}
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
