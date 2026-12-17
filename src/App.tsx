import { useEffect, useState } from 'react';
import AboutAndLocations from './components/AboutAndLocations';
import ContactSection from './components/ContactSection';
import CookieBanner, { CookiePreferences } from './components/CookieBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import LegalModal, { LegalTab } from './components/LegalModal';
import MobileActionBar from './components/MobileActionBar';
import ProductsSection from './components/ProductsSection';
import StoreGallerySection from './components/StoreGallerySection';
import { AutoPartCategory, COMPANY_INFO } from './data/microtopData';
import { useScrollProgress } from './hooks/useReveal';
import { getLiveScheduleStatus } from './utils/schedule';

const COOKIE_STORAGE_KEY = 'microtopis_cookie_consent_v1';

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  maps: false,
  analytics: false,
  savedAt: '',
};

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(DEFAULT_PREFS);
  const [showBanner, setShowBanner] = useState(false);
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState(() => getLiveScheduleStatus());
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        setCookiePrefs({
          necessary: true,
          maps: Boolean(parsed.maps),
          analytics: Boolean(parsed.analytics),
          savedAt: parsed.savedAt || new Date().toISOString(),
        });
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    const timer = window.setInterval(() => {
      setScheduleStatus(getLiveScheduleStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  function savePreferences(next: CookiePreferences) {
    setCookiePrefs(next);
    setShowBanner(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  }

  function handleAllowMaps() {
    savePreferences({
      ...cookiePrefs,
      necessary: true,
      maps: true,
      savedAt: new Date().toISOString(),
    });
  }

  function handleSelectCategory(cat: AutoPartCategory) {
    setSelectedCategoryId(cat.id);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-alabaster pb-16 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-crimson focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Sari la conținutul principal
      </a>

      <Header scheduleStatus={scheduleStatus} scrollProgress={scrollProgress} />

      <main id="main-content">
        <Hero scheduleStatus={scheduleStatus} />
        <ProductsSection
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={handleSelectCategory}
        />
        <AboutAndLocations />
        <StoreGallerySection />
        <ContactSection
          selectedCategoryId={selectedCategoryId}
          onSelectCategoryId={setSelectedCategoryId}
          mapsAllowed={cookiePrefs.maps}
          onAllowMaps={handleAllowMaps}
          onOpenPrivacy={() => setLegalTab('gdpr')}
          scheduleStatus={scheduleStatus}
        />
      </main>

      <footer className="border-t border-white/10 bg-carbon py-10 text-xs text-[#C9CDD4]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#acasa"
              aria-label="Înapoi sus — Micro Top Iași"
              className="shrink-0 rounded-xl bg-white px-2.5 py-1.5 shadow-sm"
            >
              <img
                src="./images/logo-clean.png"
                alt="Micro Top Piese Auto Iași"
                width={132}
                height={33}
                className="h-8 w-auto object-contain"
              />
            </a>
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-white">
                {COMPANY_INFO.legalName} · {COMPANY_INFO.city}
              </p>
              <p>
                {COMPANY_INFO.mainAddress} · CUI {COMPANY_INFO.cui} · Tel.{' '}
                {COMPANY_INFO.mainPhoneDisplay}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalTab('gdpr')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('termeni')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Termeni &amp; Condiții
            </button>
            <button
              type="button"
              onClick={() => setShowCookieSettings(true)}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Setări cookie-uri
            </button>
            <a
              href="https://anpc.ro/"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              ANPC / SAL
            </a>
          </div>
        </div>
      </footer>

      <MobileActionBar />

      <CookieBanner
        openBanner={showBanner}
        openSettings={showCookieSettings}
        preferences={cookiePrefs}
        onSavePreferences={savePreferences}
        onCloseSettings={() => setShowCookieSettings(false)}
        onOpenSettings={() => setShowCookieSettings(true)}
        onOpenPrivacy={() => setLegalTab('gdpr')}
      />

      <LegalModal tab={legalTab} onChangeTab={setLegalTab} />
    </div>
  );
}
