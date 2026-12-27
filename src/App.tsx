import { useCallback, useEffect, useState } from 'react';
import { SEO_META, SPECIALTIES, type PageId } from './data/siteContent';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DestinationsPage,
  DisclaimersPage,
  FaqsPage,
  SpecialtyDetailPage,
  TreatmentAbroadPage,
  TreatmentInKenyaPage,
} from './pages/SubPages';

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'treatment-abroad',
  'treatment-in-kenya',
  'destinations',
  'oncology',
  'cardiology',
  'renal-care',
  'ivf',
  'faqs',
  'contact',
  'disclaimers',
]);

function parsePageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

function updateSeoTags(page: PageId) {
  const meta = SEO_META[page];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parsePageFromHash());

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parsePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    updateSeoTags(currentPage);
  }, [currentPage]);

  const renderPage = () => {
    if (currentPage === 'about') return <AboutPage onNavigate={navigate} />;
    if (currentPage === 'treatment-abroad') return <TreatmentAbroadPage onNavigate={navigate} />;
    if (currentPage === 'treatment-in-kenya') return <TreatmentInKenyaPage onNavigate={navigate} />;
    if (currentPage === 'destinations') return <DestinationsPage onNavigate={navigate} />;
    if (currentPage === 'faqs') return <FaqsPage onNavigate={navigate} />;
    if (currentPage === 'contact') return <ContactPage onNavigate={navigate} />;
    if (currentPage === 'disclaimers') return <DisclaimersPage onNavigate={navigate} />;

    const matchedSpecialty = SPECIALTIES.find((s) => s.id === currentPage);
    if (matchedSpecialty) {
      return <SpecialtyDetailPage specialty={matchedSpecialty} onNavigate={navigate} />;
    }

    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EFF7F3] text-[#0B291E]">
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}
