import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { COMPANY_INFO, LOCATIONS, PART_CATEGORIES } from '../data/microtopData';
import { useReveal } from '../hooks/useReveal';
import { LiveScheduleStatus, WEEKLY_SCHEDULE } from '../utils/schedule';

interface ContactSectionProps {
  selectedCategoryId: string;
  onSelectCategoryId: (id: string) => void;
  mapsAllowed: boolean;
  onAllowMaps: () => void;
  onOpenPrivacy: () => void;
  scheduleStatus: LiveScheduleStatus;
}

export default function ContactSection({
  selectedCategoryId,
  onSelectCategoryId,
  mapsAllowed,
  onAllowMaps,
  onOpenPrivacy,
  scheduleStatus,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [mapTarget, setMapTarget] = useState<'magazin' | 'service'>('magazin');
  const [name, setName] = useState('');
  const [contactPhoneOrEmail, setContactPhoneOrEmail] = useState('');
  const [carModel, setCarModel] = useState('');
  const [vin, setVin] = useState('');
  const [message, setMessage] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<{
    name: string;
    categoryName: string;
  } | null>(null);

  useEffect(() => {
    setDemoSubmitted(null);
  }, [selectedCategoryId]);

  const selectedCategoryName =
    PART_CATEGORIES.find((c) => c.id === selectedCategoryId)?.name ??
    'Piesă auto / Identificare după seria VIN';

  const activeMapLoc = LOCATIONS.find((l) => l.id === mapTarget) ?? LOCATIONS[0];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Te rugăm să completezi numele tău.');
      return;
    }
    if (!contactPhoneOrEmail.trim() || contactPhoneOrEmail.trim().length < 6) {
      setError('Te rugăm să introduci un număr de telefon sau email valid.');
      return;
    }
    if (!gdprAccepted) {
      setError('Bifează acordul GDPR pentru prelucrarea datelor de contact.');
      return;
    }

    setDemoSubmitted({
      name: name.trim(),
      categoryName: selectedCategoryName,
    });
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-alabaster py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-border-stone pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Contact, Orar &amp; Cerere ofertă piese
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
            Contactați-ne chiar azi pentru detalii despre piesele din stoc sau pentru programări la
            service-ul nostru din Șos. Bucium nr. 3.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Live Schedule + Phones + GDPR-gated Maps */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-border-stone bg-sheet p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-stone pb-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-crimson" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink-main">
                    Program activitate magazin
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    scheduleStatus.isOpen
                      ? 'bg-open-green/10 text-open-green'
                      : 'bg-crimson-soft text-crimson-deep'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      scheduleStatus.isOpen ? 'bg-open-green' : 'bg-crimson'
                    }`}
                    aria-hidden="true"
                  />
                  {scheduleStatus.statusLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-border-stone/70 text-sm">
                {WEEKLY_SCHEDULE.map((d) => {
                  const isToday = d.key === scheduleStatus.todayKey;
                  return (
                    <div
                      key={d.key}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-semibold text-ink-main' : 'text-ink-muted'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{d.label}</span>
                        {isToday ? (
                          <span className="rounded bg-crimson-soft px-2 py-0.5 text-xs font-semibold text-crimson-deep">
                            Astăzi
                          </span>
                        ) : null}
                      </dt>
                      <dd className="tabular-data">{d.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="rounded-2xl border border-border-stone bg-sheet p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink-main">
                Date directe de contact
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink-main">Magazin Bd. Nicolae Iorga nr. 1–2</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      Tel:{' '}
                      <a href={COMPANY_INFO.mainPhoneHref} className="tabular-data font-semibold text-ink-main hover:text-crimson">
                        {COMPANY_INFO.mainPhoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink-main">Service Auto Șos. Bucium nr. 3</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      Tel:{' '}
                      <a href={COMPANY_INFO.servicePhoneMobileHref} className="tabular-data font-semibold text-ink-main hover:text-crimson">
                        {COMPANY_INFO.servicePhoneMobileDisplay}
                      </a>{' '}
                      /{' '}
                      <a href={COMPANY_INFO.servicePhoneFixedHref} className="tabular-data font-semibold text-ink-main hover:text-crimson">
                        {COMPANY_INFO.servicePhoneFixedDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="break-all font-medium text-ink-main hover:text-crimson">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </dl>
            </div>

            {/* GDPR-safe Google Maps Switcher */}
            <div className="overflow-hidden rounded-2xl border border-border-stone bg-sheet">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-stone bg-rail px-4 py-2.5">
                <span className="text-xs font-semibold text-ink-main">Hartă Google Maps Iași</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMapTarget('magazin')}
                    className={`min-h-[36px] whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      mapTarget === 'magazin'
                        ? 'bg-carbon text-white'
                        : 'bg-sheet text-ink-muted hover:text-ink-main'
                    }`}
                  >
                    Nicolae Iorga
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapTarget('service')}
                    className={`min-h-[36px] whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      mapTarget === 'service'
                        ? 'bg-carbon text-white'
                        : 'bg-sheet text-ink-muted hover:text-ink-main'
                    }`}
                  >
                    Service Bucium
                  </button>
                </div>
              </div>

              {mapsAllowed ? (
                <div>
                  <iframe
                    title={`Hartă ${activeMapLoc.shortTitle}`}
                    src={activeMapLoc.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-60 w-full border-0"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-stone px-4 py-2.5 text-xs text-ink-muted">
                    <span className="break-words">{activeMapLoc.address}</span>
                    <a
                      href={activeMapLoc.mapsQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-crimson-deep hover:underline"
                    >
                      Deschide în Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 bg-carbon p-5 text-white sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                      Hartă externă protejată GDPR
                    </p>
                    <p className="text-xs leading-relaxed text-[#C9CDD4]">
                      Harta Google Maps ({activeMapLoc.address}) se încarcă exclusiv la cererea ta.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onAllowMaps}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-xl bg-crimson px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-crimson-hover sm:w-auto"
                  >
                    Încarcă harta
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Demo Quote / Contact Form */}
          <div className="lg:col-span-6">
            <div
              id="formular-oferta"
              className="scroll-mt-28 rounded-2xl border border-border-stone bg-sheet p-5 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-stone pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-main">
                    Formular cerere ofertă / contact
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Mod Demo — solicitarea este simulată local, fără trimitere către server.
                  </p>
                </div>
                <span className="rounded-full bg-crimson-soft px-3 py-1 text-xs font-semibold text-crimson-deep">
                  Mod Demo
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="mt-cat" className="block text-sm font-semibold text-ink-main">
                    Categorie piesă / solicitare
                  </label>
                  <select
                    id="mt-cat"
                    value={selectedCategoryId}
                    onChange={(e) => onSelectCategoryId(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                  >
                    <option value="">Alege categoria de piesă (opțional)...</option>
                    {PART_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="mt-name" className="block text-sm font-semibold text-ink-main">
                      Nume / Firmă
                    </label>
                    <input
                      id="mt-name"
                      type="text"
                      placeholder="Ex. Ionuț Marinescu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="mt-contact" className="block text-sm font-semibold text-ink-main">
                      Telefon sau Email
                    </label>
                    <input
                      id="mt-contact"
                      type="text"
                      placeholder="07xx xxx xxx / email@..."
                      value={contactPhoneOrEmail}
                      onChange={(e) => setContactPhoneOrEmail(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="mt-car" className="block text-sm font-semibold text-ink-main">
                      Mașină (marcă, model, an)
                    </label>
                    <input
                      id="mt-car"
                      type="text"
                      placeholder="Ex. VW Passat B8 2.0 TDI 2018"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="mt-vin" className="block text-sm font-semibold text-ink-main">
                      Serie șasiu / VIN (opțional)
                    </label>
                    <input
                      id="mt-vin"
                      type="text"
                      maxLength={17}
                      placeholder="17 caractere din talon…"
                      value={vin}
                      onChange={(e) => setVin(e.target.value.toUpperCase())}
                      className="tabular-data mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mt-msg" className="block text-sm font-semibold text-ink-main">
                    Piese dorite / observații
                  </label>
                  <textarea
                    id="mt-msg"
                    rows={3}
                    placeholder="Ex. Set plăcuțe față + discuri + ulei 5W30…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-sm text-ink-main focus:border-crimson focus:bg-sheet focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border-stone bg-alabaster p-3 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#C4161C]"
                  />
                  <span>
                    Sunt de acord cu prelucrarea datelor de contact pentru verificarea stocului,
                    conform{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-crimson-deep underline hover:text-ink-main"
                    >
                      Politicii GDPR
                    </button>
                    .
                  </span>
                </label>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-crimson/30 bg-crimson-soft px-3.5 py-2.5 text-xs font-medium text-crimson-deep"
                  >
                    {error}
                  </p>
                ) : null}

                {demoSubmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-open-green/35 bg-[#EAF7F0] p-4 text-xs leading-relaxed text-[#124F30]"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-open-green" aria-hidden="true" />
                      Simulare Demo reușită pentru {demoSubmitted.name}
                    </p>
                    <p className="mt-1.5">
                      Categorie selectată: <strong>{demoSubmitted.categoryName}</strong>.
                    </p>
                    <p className="mt-1 text-[#1B5E3A]">
                      Pe site-ul final <strong>microtopis.ro</strong>, această cerere se trimite
                      direct către adresa <strong>{COMPANY_INFO.email}</strong> sau pe WhatsApp-ul
                      magazinului.
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Trimite cererea de ofertă (Demo)</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
