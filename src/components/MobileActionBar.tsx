import { FileText, Phone, Wrench } from 'lucide-react';
import { COMPANY_INFO } from '../data/microtopData';

export default function MobileActionBar() {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border-stone bg-sheet/95 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 gap-2 pb-2">
        <a
          href={COMPANY_INFO.mainPhoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-stone bg-alabaster px-2 text-xs font-semibold text-ink-main"
        >
          <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
          <span>Magazin</span>
        </a>
        <a
          href={COMPANY_INFO.servicePhoneMobileHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-stone bg-alabaster px-2 text-xs font-semibold text-ink-main"
        >
          <Wrench className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
          <span>Service</span>
        </a>
        <a
          href="#formular-oferta"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-crimson px-2 text-xs font-semibold text-white"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ofertă VIN</span>
        </a>
      </div>
    </div>
  );
}
