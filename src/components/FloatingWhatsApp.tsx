import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteContent';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp at +254 799 638 346"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#047857] hover:bg-[#065F46] text-white shadow-lg shadow-[#064E3B]/25 rounded-full h-12 w-12 sm:w-auto sm:px-5 justify-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#047857] border border-white/20"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
