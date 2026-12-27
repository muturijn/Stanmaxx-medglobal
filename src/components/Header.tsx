import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, type PageId } from '../data/siteContent';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'treatment-abroad', label: 'Treatment Abroad' },
  { id: 'treatment-in-kenya', label: 'In Kenya' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'faqs', label: 'FAQs' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5FBF8]/95 backdrop-blur-md border-b border-[#C6E2D5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark only */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#064E3B] whitespace-nowrap shrink-0 hover:text-[#047857] transition-colors"
        >
          {CONTACT.shortName}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#24473A]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'treatment-abroad' &&
                (currentPage === 'oncology' ||
                  currentPage === 'cardiology' ||
                  currentPage === 'renal-care' ||
                  currentPage === 'ivf'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#064E3B] ${
                  isActive ? 'text-[#047857]' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#047857] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            Start Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#064E3B] hover:bg-[#E2F1EA] rounded-md transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C6E2D5] bg-[#F5FBF8] px-6 py-4 animate-fade-slide">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D7ECE2]">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`py-3 text-left text-base font-medium ${
                currentPage === 'home' ? 'text-[#047857]' : 'text-[#0B291E]'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-3 text-left text-base font-medium ${
                  currentPage === item.id ? 'text-[#047857]' : 'text-[#0B291E]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('disclaimers')}
              className={`py-3 text-left text-base font-medium ${
                currentPage === 'disclaimers' ? 'text-[#047857]' : 'text-[#0B291E]'
              }`}
            >
              Patient Safety &amp; Privacy
            </button>
          </nav>
          <div className="mt-4 pt-4 border-t border-[#C6E2D5]">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-3 px-5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors"
            >
              Start Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
