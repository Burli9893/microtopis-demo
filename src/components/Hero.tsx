import { ArrowDownRight, Building2, Clock, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { COMPANY_INFO } from '../data/microtopData';
import { LiveScheduleStatus } from '../utils/schedule';
import BlueprintCanvas from './BlueprintCanvas';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
}

export default function Hero({ scheduleStatus }: HeroProps) {
  return (
    <section
      id="acasa"
      className="border-b border-border-stone bg-alabaster py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-stone bg-sheet px-3.5 py-1.5 text-xs text-ink-main">
            <span
              className={`h-2 w-2 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-crimson'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">{scheduleStatus.statusLabel}</span>
            <span className="text-ink-muted">· {scheduleStatus.detailLabel}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink-main sm:text-5xl">
            {COMPANY_INFO.headline}
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            {COMPANY_INFO.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>Solicită piesă după VIN / talon</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.mainPhoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border-stone bg-sheet px-5 py-3 text-sm font-semibold text-ink-main transition-colors hover:border-ink-muted sm:w-auto"
            >
              <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span className="tabular-data">Magazin: {COMPANY_INFO.mainPhoneDisplay}</span>
            </a>
          </div>

          {/* Grounded Trust Facts (no generic icon-card repetition) */}
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border-stone pt-6">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>Experiență</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                Din 1994
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Building2 className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>Rețea Iași</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                4 Locații
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Wrench className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>Service</span>
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                Bucium nr. 3
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Carbon Graphite Engineering Showcase */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-carbon-soft bg-carbon p-4 text-white shadow-xl sm:p-5">
            <BlueprintCanvas />

            <div className="relative z-10 space-y-4">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-carbon-soft">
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
                    className="h-28 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-carbon-soft/90 p-3.5 sm:col-span-7">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Magazin &amp; Stoc Local în Iași
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C9CDD4]">
                      Bd. Nicolae Iorga nr. 1–2 · Aprovizionare din depozitele Poitiers nr. 50 și
                      Calea Chișinăului nr. 1.
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#E2E4E9]">
                      <Clock className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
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
    </section>
  );
}
