import { ArrowRight, Check, Info } from 'lucide-react';
import { useState } from 'react';
import {
  AutoPartCategory,
  PART_CATEGORIES,
  ProductGroup,
  STUDIO_SHOWCASE,
} from '../data/microtopData';
import { useReveal } from '../hooks/useReveal';

interface ProductsSectionProps {
  selectedCategoryId: string;
  onSelectCategory: (cat: AutoPartCategory) => void;
}

const FILTER_TABS: Array<{ id: ProductGroup; label: string }> = [
  { id: 'toate', label: `Toate categoriile (${PART_CATEGORIES.length})` },
  { id: 'revizie', label: 'Revizie, Ulei & Filtre' },
  { id: 'franare', label: 'Frânare, Ambreiaj & Direcție' },
  { id: 'caroserie', label: 'Faruri, Caroserie & Roți' },
];

const VIN_STEPS = [
  {
    step: '1',
    title: 'Spune modelul sau seria VIN',
    detail: 'Ne transmiți seria de șasiu din talon ca să evităm nepotrivirile.',
  },
  {
    step: '2',
    title: 'Verificăm stocul în Iași',
    detail: 'Confirmăm disponibilitatea din magazin și depozitele Poitiers / Chișinăului.',
  },
  {
    step: '3',
    title: 'Ridici sau montezi în service',
    detail: 'Ridicare din Bd. Nicolae Iorga nr. 1–2 sau montaj programat în Bucium nr. 3.',
  },
];

export default function ProductsSection({
  selectedCategoryId,
  onSelectCategory,
}: ProductsSectionProps) {
  const [group, setGroup] = useState<ProductGroup>('toate');
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    group === 'toate' ? PART_CATEGORIES : PART_CATEGORIES.filter((c) => c.group === group);

  return (
    <section
      id="categorii"
      ref={ref}
      className="border-b border-border-stone bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        {/* 3 Studio Editorial Anchors replacing old internet stock images */}
        <div className="grid gap-5 md:grid-cols-3">
          {STUDIO_SHOWCASE.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border-stone bg-carbon text-white"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={1408}
                height={792}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-4 sm:p-5">
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD4]">{item.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 3-Step VIN-to-Pickup Process Strip */}
        <ol
          aria-label="Cum comanzi piese auto la Micro Top Iași"
          className="mt-10 grid divide-y divide-border-stone overflow-hidden rounded-2xl border border-border-stone bg-alabaster md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {VIN_STEPS.map((item) => (
            <li key={item.step} className="flex items-start gap-3.5 p-4 sm:p-5">
              <span className="tabular-data inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-carbon text-xs font-bold text-white">
                {item.step}
              </span>
              <div>
                <p className="font-display text-sm font-bold text-ink-main">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Filter Header */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-b border-border-stone pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Categorii principale de piese și consumabile
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Alege categoria de care ai nevoie sau solicită identificarea exactă a piesei după
              seria de șasiu (VIN) direct de la consilierii noștri din Iași.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează categoriile de piese"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {FILTER_TABS.map((t) => {
              const active = group === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(t.id)}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-carbon text-white'
                      : 'border border-border-stone bg-alabaster text-ink-muted hover:border-ink-main hover:text-ink-main'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column technical specification list */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((cat) => {
            const selected = selectedCategoryId === cat.id;
            return (
              <article
                key={cat.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  selected
                    ? 'border-crimson bg-crimson-soft/40'
                    : 'border-border-stone bg-alabaster/60 hover:border-ink-muted/50 hover:bg-sheet'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-ink-main">{cat.name}</h3>
                    <span className="shrink-0 rounded-md border border-border-stone bg-sheet px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                      Pe stoc / Comandă
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cat.summary}</p>
                  <p className="mt-2 text-xs font-medium text-ink-main">{cat.examples}</p>
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-border-stone/70 pt-3">
                  <a
                    href="#formular-oferta"
                    onClick={() => onSelectCategory(cat)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-carbon text-white'
                        : 'border border-border-stone bg-sheet text-crimson-deep hover:border-crimson hover:bg-crimson hover:text-white'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Selectat pentru ofertă
                      </>
                    ) : (
                      <>
                        <span>Solicită preț &amp; disponibilitate</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Presentation-only clarity note */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border-stone bg-rail px-5 py-4 text-xs leading-relaxed text-ink-muted sm:items-center sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-crimson sm:mt-0" aria-hidden="true" />
          <span>
            Acest demo prezintă categoriile de piese și solicitarea rapidă de ofertă. La cerere, în
            versiunea finală pentru <strong>microtopis.ro</strong> se poate integra și modul de
            comandă online directă cu coș de cumpărături.
          </span>
        </div>
      </div>
    </section>
  );
}
