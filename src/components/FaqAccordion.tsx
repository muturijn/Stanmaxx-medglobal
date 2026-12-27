import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS, type FaqCategory, type FaqItem } from '../data/siteContent';

interface FaqAccordionProps {
  items?: FaqItem[];
  showControls?: boolean;
}

const CATEGORIES: FaqCategory[] = [
  'All',
  'General',
  'Treatment Abroad',
  'Treatment in Kenya',
  'Travel & Safety',
];

export function FaqAccordion({ items = FAQS, showControls = true }: FaqAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !trimmed ||
        item.question.toLowerCase().includes(trimmed) ||
        item.answer.toLowerCase().includes(trimmed);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {showControls && (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter FAQs by topic"
            className="flex items-center gap-1 p-1 bg-[#DCEEE5] rounded-lg overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setOpenIndex(0);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#047857] text-white shadow-xs'
                      : 'text-[#24473A] hover:text-[#064E3B] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#4B6E60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#B5D6C7] rounded-md text-[#0B291E] placeholder:text-[#5B7E70] focus:outline-none focus:border-[#047857] focus:ring-1 focus:ring-[#047857]"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-12 text-center border border-[#C6E2D5] rounded-lg bg-white px-6">
          <p className="text-base font-medium text-[#0B291E]">
            No matching questions found.
          </p>
          <p className="mt-1 text-sm text-[#4B6E60]">
            Try a different keyword or reach out directly on WhatsApp for personal assistance.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-[#047857] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
          {filtered.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`transition-colors duration-200 ${isOpen ? 'bg-white/80 px-4 -mx-4 rounded-md' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                >
                  <div className="space-y-1">
                    <span className="block text-xs text-[#047857] font-medium">
                      {item.category}
                    </span>
                    <span className="block text-base sm:text-lg font-medium text-[#0B291E] group-hover:text-[#047857] transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[#4B6E60] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#047857]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pr-10 text-sm sm:text-base leading-relaxed text-[#24473A] max-w-3xl animate-fade-slide">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
