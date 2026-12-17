import { ArrowDownRight, Building2, Clock, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { PointerEvent, useState } from 'react';
import { COMPANY_INFO } from '../data/microtopData';
import { LiveScheduleStatus } from '../utils/schedule';
import BlueprintCanvas from './BlueprintCanvas';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
}

const MARQUEE_ITEMS = [
  'Revizie completă & Filtre',
  'Discuri & Plăcuțe frână',
  'Kit ambreiaj & Volantă',
  'Suspensie & Direcție',
  'Baterii 12V & Iluminat',
  'Identificare după seria VIN',
  'Magazin Bd. Nicolae Iorga nr. 1–2',
  'Service Auto Șos. Bucium nr. 3',
  'Depozit Poitiers & Chișinăului',
];

export default function Hero({ scheduleStatus }: HeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * 14 * 10) / 10,
      y: Math.round(relY * 10 * 10) / 10,
    });
  }

  function handlePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      id="acasa"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-white/10 bg-carbon text-white"
    >
      <BlueprintCanvas />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-carbon-soft/90 px-3.5 py-1.5 text-xs text-white">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-emerald-400' : 'bg-crimson'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">{scheduleStatus.statusLabel}</span>
            <span className="text-[#C9CDD4]">· {scheduleStatus.detailLabel}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {COMPANY_INFO.headline}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#D0D4DC] sm:mt-5 sm:text-lg">
            {COMPANY_INFO.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#formular-oferta"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-carbon sm:w-auto"
            >
              <span>Solicită piesă după VIN / talon</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.mainPhoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-carbon-soft px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 sm:w-auto"
            >
              <Phone className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
              <span className="tabular-data">Magazin: {COMPANY_INFO.mainPhoneDisplay}</span>
            </a>
          </div>

          {/* Grounded Trust Facts */}
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:gap-5">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#C9CDD4]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                <span>Experiență</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                Din 1994
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#C9CDD4]">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                <span>Rețea Iași</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                4 Locații
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[#C9CDD4]">
                <Wrench className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                <span>Service</span>
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white sm:text-xl">
                Bucium nr. 3
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Carbon Graphite Engineering Showcase */}
        <div className="lg:col-span-6">
          <div
            className="rounded-2xl border border-white/15 bg-carbon-soft/90 p-3.5 shadow-2xl backdrop-blur-sm sm:p-5"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="space-y-3.5 sm:space-y-4">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-carbon">
                <img
                  src="./images/studio-brakes-oil.jpg"
                  alt="Disc de frână perforat, plăcuțe, filtru și ulei sintetic la Micro Top Iași"
                  width={1408}
                  height={792}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="overflow-hidden rounded-xl border border-white/10 sm:col-span-5">
                  <img
                    src="./images/store/centru1.jpg"
                    alt="Magazin Micro Top Bd. Nicolae Iorga nr. 1–2 Iași"
                    width={1400}
                    height={1050}
                    className="h-32 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-carbon/90 p-3.5 sm:col-span-7">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Magazin &amp; Stoc Local în Iași
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C9CDD4]">
                      Bd. Nicolae Iorga nr. 1–2 · Aprovizionare din depozitele Poitiers nr. 50 și
                      Calea Chișinăului nr. 1.
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#E2E4E9]">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                      L–V 08–18 · Sâm 08–16
                    </span>
                    <span className="tabular-data text-[#C9CDD4]">{COMPANY_INFO.cui}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous CSS Capability Strip */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-t border-white/10 bg-carbon-soft/80 py-3">
        <div className="marquee-track flex items-center gap-8 text-xs font-medium text-[#D0D4DC] sm:text-sm">
          {MARQUEE_ITEMS.map((item) => (
            <span key={`m1-${item}`} className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={`m2-${item}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
