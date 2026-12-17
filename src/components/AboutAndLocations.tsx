import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO, LOCATIONS } from '../data/microtopData';
import { useReveal } from '../hooks/useReveal';

export default function AboutAndLocations() {
  const [activeLocId, setActiveLocId] = useState(LOCATIONS[0].id);
  const { ref: aboutRef, visible: aboutVisible } = useReveal<HTMLElement>();
  const { ref: locRef, visible: locVisible } = useReveal<HTMLElement>();

  const activeLocation = LOCATIONS.find((l) => l.id === activeLocId) ?? LOCATIONS[0];

  return (
    <>
      {/* Despre Noi (preserved real heritage + team & fleet photos) */}
      <section
        id="despre"
        ref={aboutRef}
        className="border-b border-white/10 bg-carbon py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 reveal-block ${
            aboutVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Peste 30 de ani de activitate și grijă pentru client
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#D0D4DC] sm:text-base">
              {COMPANY_INFO.aboutParagraphs.map((p) => (
                <p key={p.slice(0, 28)}>{p}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="tabular-data font-display text-2xl font-bold text-white">1994</p>
                <p className="mt-1 text-xs text-[#AEB4C0]">Anul înființării · {COMPANY_INFO.cui}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">Stoc + Service</p>
                <p className="mt-1 text-xs text-[#AEB4C0]">
                  Magazin, 2 depozite și atelier în Șos. Bucium
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-carbon-soft sm:col-span-7">
              <img
                src="./images/store/echipa.jpg"
                alt="Echipa Micro Top Piese Auto Iași"
                width={1400}
                height={933}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-72"
              />
              <p className="px-4 py-2.5 text-xs text-[#D0D4DC]">
                Echipa Micro Top — consultanță și personal instruit continuu
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-carbon-soft sm:col-span-5">
              <img
                src="./images/store/masina1.jpg"
                alt="Mașină de distribuție piese Micro Top Iași"
                width={852}
                height={640}
                loading="lazy"
                className="h-52 w-full object-cover sm:h-72"
              />
              <p className="px-4 py-2.5 text-xs text-[#D0D4DC]">
                Livrare între depozite și service
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4 Puncte de Lucru Switcher */}
      <section
        id="locatii"
        ref={locRef}
        className="border-b border-border-stone bg-alabaster py-16 text-ink-main sm:py-20"
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${locVisible ? 'is-visible' : ''}`}
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Punctele noastre de lucru din Iași
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              Patru locații reale care acoperă rapid întreg orașul: magazinul central, două
              depozite de piese și service-ul auto din Bucium.
            </p>
          </div>

          {/* Interactive Location Tabs */}
          <div
            role="tablist"
            aria-label="Selectează punctul de lucru Micro Top"
            className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
          >
            {LOCATIONS.map((loc) => {
              const active = loc.id === activeLocation.id;
              const compactLabel =
                loc.id === 'magazin'
                  ? 'Magazin Iorga'
                  : loc.id === 'service'
                    ? 'Service Bucium'
                    : loc.id === 'poitiers'
                      ? 'Depozit Poitiers'
                      : 'Depozit Chișinău';
              return (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLocId(loc.id)}
                  className={`min-h-[44px] whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                    active
                      ? 'bg-crimson text-white'
                      : 'border border-border-stone bg-sheet text-ink-main hover:border-ink-muted'
                  }`}
                >
                  {compactLabel}
                </button>
              );
            })}
          </div>

          {/* Active Location Showcase Panel */}
          <div className="mt-6 grid items-center gap-6 rounded-2xl border border-border-stone bg-sheet p-5 shadow-sm sm:p-7 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-border-stone bg-rail lg:col-span-6">
              <img
                src={activeLocation.photo}
                alt={activeLocation.photoAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="space-y-4 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-ink-main">
                {activeLocation.shortTitle}
              </h3>

              <p className="flex items-start gap-2.5 text-base font-medium text-ink-main">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                <span>{activeLocation.address}</span>
              </p>

              <p className="text-sm leading-relaxed text-ink-muted">{activeLocation.roleNote}</p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {activeLocation.phones.map((ph) => (
                  <a
                    key={ph.display}
                    href={ph.href}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-carbon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-carbon-soft"
                  >
                    <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
                    <span className="tabular-data">{ph.display}</span>
                  </a>
                ))}
                <a
                  href={activeLocation.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-stone bg-alabaster px-4 py-2.5 text-sm font-semibold text-ink-main transition-colors hover:border-crimson"
                >
                  <span>Indicații Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
