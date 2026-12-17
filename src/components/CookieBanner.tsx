import { Cookie, Settings2, X } from 'lucide-react';
import { useState } from 'react';

export interface CookiePreferences {
  necessary: true;
  maps: boolean;
  analytics: boolean;
  savedAt: string;
}

interface CookieBannerProps {
  openBanner: boolean;
  openSettings: boolean;
  preferences: CookiePreferences;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onCloseSettings: () => void;
  onOpenSettings: () => void;
  onOpenPrivacy: () => void;
}

export default function CookieBanner({
  openBanner,
  openSettings,
  preferences,
  onSavePreferences,
  onCloseSettings,
  onOpenSettings,
  onOpenPrivacy,
}: CookieBannerProps) {
  const [mapsEnabled, setMapsEnabled] = useState(preferences.maps);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(preferences.analytics);

  function acceptAll() {
    onSavePreferences({
      necessary: true,
      maps: true,
      analytics: true,
      savedAt: new Date().toISOString(),
    });
  }

  function essentialOnly() {
    onSavePreferences({
      necessary: true,
      maps: false,
      analytics: false,
      savedAt: new Date().toISOString(),
    });
  }

  function saveCustom() {
    onSavePreferences({
      necessary: true,
      maps: mapsEnabled,
      analytics: analyticsEnabled,
      savedAt: new Date().toISOString(),
    });
    onCloseSettings();
  }

  return (
    <>
      {openBanner && !openSettings ? (
        <aside
          aria-label="Preferințe cookie-uri"
          className="fixed inset-x-3 bottom-[76px] z-50 mx-auto max-w-4xl rounded-2xl border border-white/15 bg-carbon/95 p-4 text-white shadow-2xl backdrop-blur-md sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#D0D4DC] sm:text-sm">
                <p className="font-semibold text-white">Confidențialitate &amp; Cookie-uri</p>
                <p className="mt-1">
                  Folosim stocare esențială pentru funcționarea site-ului și, doar cu acordul tău,
                  Google Maps pentru localizarea punctelor de lucru. Vezi{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-semibold text-white underline hover:text-crimson"
                  >
                    Politica GDPR
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:shrink-0">
              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white hover:bg-carbon-soft"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Setări
              </button>
              <button
                type="button"
                onClick={essentialOnly}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-carbon-soft"
              >
                Doar esențiale
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex min-h-[42px] items-center rounded-xl bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
              >
                Acceptă toate
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {openSettings ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Panou preferințe cookie-uri"
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/80 p-4 backdrop-blur-sm"
          onClick={onCloseSettings}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border-stone bg-sheet p-5 text-ink-main shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-stone pb-3">
              <div className="flex items-center gap-2">
                <Cookie className="h-5 w-5 text-crimson" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold">Preferințe Cookie-uri</h2>
              </div>
              <button
                type="button"
                onClick={onCloseSettings}
                aria-label="Închide setările cookie"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-stone text-ink-muted hover:text-ink-main"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-border-stone bg-alabaster p-3.5">
                <div>
                  <p className="font-semibold text-ink-main">Strict necesare</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Salvează preferința ta de confidențialitate și categoria selectată în formular.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-open-green/10 px-2.5 py-0.5 text-xs font-semibold text-open-green">
                  Activ
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-border-stone bg-sheet p-3.5">
                <div>
                  <p className="font-semibold text-ink-main">Hărți externe (Google Maps)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Permite afișarea hărții interactive pentru magazin și service în Iași.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={mapsEnabled}
                  onChange={(e) => setMapsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#C4161C]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-border-stone bg-sheet p-3.5">
                <div>
                  <p className="font-semibold text-ink-main">Statistici anonime (Demo)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Disponibile opțional pe versiunea finală de producție.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#C4161C]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-border-stone pt-4">
              <button
                type="button"
                onClick={essentialOnly}
                className="min-h-[44px] rounded-xl border border-border-stone px-4 py-2 text-xs font-semibold text-ink-main hover:bg-alabaster"
              >
                Refuză opționalele
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="min-h-[44px] rounded-xl bg-crimson px-5 py-2 text-xs font-semibold text-white hover:bg-crimson-hover"
              >
                Salvează preferințele
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
