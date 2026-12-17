import { ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/microtopData';

export type LegalTab = 'gdpr' | 'termeni' | null;

interface LegalModalProps {
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export default function LegalModal({ tab, onChangeTab }: LegalModalProps) {
  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tab === 'gdpr' ? 'Politică GDPR' : 'Termeni și Condiții'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/80 p-4 backdrop-blur-sm"
      onClick={() => onChangeTab(null)}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-stone bg-sheet p-5 text-ink-main shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border-stone pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-crimson" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold">
              {tab === 'gdpr'
                ? 'Politică de Confidențialitate (GDPR)'
                : 'Termeni & Condiții de Utilizare'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onChangeTab(null)}
            aria-label="Închide fereastra legală"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-stone text-ink-muted hover:text-ink-main"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex gap-2 border-b border-border-stone pb-3">
          <button
            type="button"
            onClick={() => onChangeTab('gdpr')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'gdpr' ? 'bg-carbon text-white' : 'bg-alabaster text-ink-muted'
            }`}
          >
            Confidențialitate &amp; GDPR
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('termeni')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'termeni' ? 'bg-carbon text-white' : 'bg-alabaster text-ink-muted'
            }`}
          >
            Termeni &amp; Condiții
          </button>
        </div>

        {tab === 'gdpr' ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <p className="rounded-xl bg-alabaster p-3 text-xs text-ink-main">
              <strong>Notă Demo:</strong> Această pagină reprezintă o previzualizare redesenată
              pentru {COMPANY_INFO.legalName}. Formularul funcționează exclusiv local în browser și
              nu trimite date către server.
            </p>
            <h3 className="font-display text-base font-bold text-ink-main">
              1. Identitatea operatorului
            </h3>
            <p>
              {COMPANY_INFO.legalName}, CUI <strong>{COMPANY_INFO.cui}</strong>, cu magazin în{' '}
              {COMPANY_INFO.mainAddress} (email: {COMPANY_INFO.email}, tel:{' '}
              {COMPANY_INFO.mainPhoneDisplay}).
            </p>
            <h3 className="font-display text-base font-bold text-ink-main">
              2. Date colectate &amp; Scopul prelucrării
            </h3>
            <p>
              În versiunea finală, datele completate în formular (nume, telefon/email, model auto,
              serie șasiu VIN) sunt utilizate conform Regulamentului (UE) 2016/679 exclusiv pentru
              identificarea compatibilității pieselor auto, comunicarea ofertelor de preț/stoc și
              programările de service.
            </p>
            <h3 className="font-display text-base font-bold text-ink-main">
              3. Drepturile persoanei vizate
            </h3>
            <p>
              Beneficiezi de dreptul de acces, rectificare, ștergere, restricționare, portabilitate
              și plângere la ANSPDCP. Solicitările se pot transmite la{' '}
              <span className="font-semibold text-ink-main">{COMPANY_INFO.email}</span>.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <h3 className="font-display text-base font-bold text-ink-main">
              1. Scopul paginii demonstrative
            </h3>
            <p>
              Acest site este o propunere demo de prezentare pentru {COMPANY_INFO.legalName}.
              Disponibilitatea pieselor, prețurile și termenele de livrare se confirmă exclusiv de
              către consilierii de vânzări ai magazinului.
            </p>
            <h3 className="font-display text-base font-bold text-ink-main">
              2. Comenzi online viitoare &amp; Service
            </h3>
            <p>
              Site-ul actual nu procesează plăți sau comenzi online automate. La solicitarea
              companiei, platforma poate fi extinsă cu coș de cumpărături, filtrare pe marcă/model și
              comenzi online directe.
            </p>
            <h3 className="font-display text-base font-bold text-ink-main">
              3. Soluționare litigii (ANPC / SAL / SOL)
            </h3>
            <p>
              Consumatorii persoane fizice beneficiază de procedurile legale de garanție a pieselor
              auto montate în service autorizat RAR și de mecanismele ANPC – SAL și platforma SOL.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
