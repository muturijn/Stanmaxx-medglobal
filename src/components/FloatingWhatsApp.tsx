import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteContent';

export function FloatingWhatsApp() {
  return (
    <>
      {/* Mobile docked bottom bar so the WhatsApp button never floats over body text */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 sm:hidden bg-[#F5FBF8]/95 backdrop-blur-md border-t border-[#C6E2D5] px-4 pt-2.5"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href="https://wa.me/254799638346"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp at +254 799 638 346"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#047857] hover:bg-[#065F46] text-white rounded-md py-2.5 px-4 text-sm font-semibold shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp · Free Opinion (24–48 hrs)</span>
        </a>
      </div>

      {/* Tablet & desktop floating WhatsApp button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp at +254 799 638 346"
        className="hidden sm:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2.5 bg-[#047857] hover:bg-[#065F46] text-white shadow-lg shadow-[#064E3B]/25 rounded-full h-12 px-5 justify-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#047857] border border-white/20"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-sm font-medium whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </>
  );
}
