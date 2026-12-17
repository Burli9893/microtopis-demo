import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO } from '../data/microtopData';
import { LiveScheduleStatus } from '../utils/schedule';

interface HeaderProps {
  scheduleStatus: LiveScheduleStatus;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#categorii', label: 'Categorii piese' },
  { href: '#despre', label: 'Despre noi' },
  { href: '#locatii', label: 'Puncte de lucru' },
  { href: '#galerie', label: 'Galerie magazin' },
  { href: '#contact', label: 'Contact & Orar' },
];

export default function Header({ scheduleStatus, scrollProgress }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-stone bg-sheet/95 backdrop-blur-md">
      {/* Transparent Demo indicator strip */}
      <div className="border-b border-white/10 bg-carbon px-4 py-1.5 text-center text-xs text-[#E2E4E9]">
        Concept demo redesenat pentru <span className="font-semibold text-white">microtopis.ro</span> ·
        Catalog de prezentare (fără comandă online activă)
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#acasa"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <img
            src="./images/logo-clean.png"
            alt="Micro Top Piese Auto Iași"
            width={185}
            height={46}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        <nav aria-label="Meniu principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded text-sm font-medium text-ink-muted transition-colors hover:text-ink-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-border-stone bg-alabaster px-3 py-1.5 text-xs font-medium text-ink-main xl:inline-flex">
            <span
              className={`h-2 w-2 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-crimson'
              }`}
              aria-hidden="true"
            />
            <span>{scheduleStatus.statusLabel}</span>
          </div>

          <a
            href={COMPANY_INFO.mainPhoneHref}
            className="hidden min-h-[42px] items-center gap-1.5 rounded-lg border border-border-stone bg-alabaster px-3.5 py-2 text-sm font-semibold text-ink-main transition-colors hover:border-crimson/50 hover:bg-sheet sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className="tabular-data">{COMPANY_INFO.mainPhoneDisplay}</span>
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
          >
            Cere ofertă
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-stone text-ink-main transition-colors hover:bg-alabaster lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-rail" aria-hidden="true">
        <div
          className="h-full bg-crimson transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Meniu mobil"
          className="border-t border-border-stone bg-sheet px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-border-stone">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink-main transition-colors hover:text-crimson"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border-stone bg-alabaster px-3.5 py-2.5 text-xs text-ink-muted">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-crimson'
              }`}
              aria-hidden="true"
            />
            <span>
              {scheduleStatus.statusLabel} · {scheduleStatus.detailLabel}
            </span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
