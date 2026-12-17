import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STORE_GALLERY, StorePhoto } from '../data/microtopData';
import { useReveal } from '../hooks/useReveal';

type GalleryGroup = 'toate' | StorePhoto['group'];

const GALLERY_FILTERS: Array<{ id: GalleryGroup; label: string }> = [
  { id: 'toate', label: `Toate (${STORE_GALLERY.length})` },
  { id: 'iorga', label: 'Magazin Nicolae Iorga' },
  { id: 'poitiers', label: 'Depozit Poitiers' },
  { id: 'bucium', label: 'Service Bucium & Echipă' },
  { id: 'chisinau', label: 'Depozit Chișinăului' },
];

export default function StoreGallerySection() {
  const [filter, setFilter] = useState<GalleryGroup>('toate');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const photos =
    filter === 'toate' ? STORE_GALLERY : STORE_GALLERY.filter((p) => p.group === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;

  return (
    <section
      id="galerie"
      ref={ref}
      className="border-b border-border-stone bg-sheet py-16 text-ink-main sm:py-20"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-border-stone pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Imagini reale din magazine, depozite și service
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              Stoc real pe rafturi și rampă de service proprie în Iași — apasă pe orice fotografie
              pentru a o mări.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează galeria magazinelor"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(f.id);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-carbon text-white'
                      : 'border border-border-stone bg-alabaster text-ink-muted hover:text-ink-main'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-stone bg-rail text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-carbon/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-carbon/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="absolute inset-x-3 bottom-2.5 block text-xs font-semibold text-white">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-carbon p-3 text-white sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-semibold">{activePhoto.caption}</p>
                <p className="text-xs text-[#C9CDD4]">{activePhoto.alt}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Închide fotografia"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-carbon-soft"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden rounded-xl bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length))
                }
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white hover:bg-carbon-soft"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Înapoi
              </button>
              <span className="tabular-data text-xs text-[#C9CDD4]">
                {(activeIndex ?? 0) + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i === null ? 0 : (i + 1) % photos.length))}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white hover:bg-carbon-soft"
              >
                Următoarea
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
