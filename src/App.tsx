import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_URL,
  DESTINATIONS,
  PAGE_PATHS,
  SEO_META,
  SPECIALTIES,
  getPageFromPath,
  type PageId,
} from './data/siteContent';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DestinationDetailPage,
  DestinationsPage,
  DisclaimersPage,
  FaqsPage,
  SpecialtyDetailPage,
  TreatmentAbroadPage,
  TreatmentInKenyaPage,
} from './pages/SubPages';

interface AppProps {
  initialPage?: PageId;
}

function resolveInitialPage(initialPage?: PageId): PageId {
  if (initialPage) return initialPage;
  if (typeof window !== 'undefined') {
    // Support legacy hash links smoothly by mapping them to clean URLs
    if (window.location.hash.startsWith('#/')) {
      const legacyPath = window.location.hash.slice(1);
      const mapped = getPageFromPath(legacyPath);
      window.history.replaceState({}, '', PAGE_PATHS[mapped]);
      return mapped;
    }
    return getPageFromPath(window.location.pathname);
  }
  return 'home';
}

function updateSeoTags(page: PageId) {
  const meta = SEO_META[page];
  document.title = meta.title;

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : DEFAULT_SITE_URL;
  const canonicalUrl = `${origin}${PAGE_PATHS[page]}`;

  const setMeta = (selector: string, attr: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, content);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}

export default function App({ initialPage }: AppProps) {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolveInitialPage(initialPage)
  );

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetPath = PAGE_PATHS[page];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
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

    if (currentPage === 'destinations-kenya') {
      const dest = DESTINATIONS.find((d) => d.id === 'kenya')!;
      return <DestinationDetailPage destination={dest} onNavigate={navigate} />;
    }
    if (currentPage === 'destinations-india') {
      const dest = DESTINATIONS.find((d) => d.id === 'india')!;
      return <DestinationDetailPage destination={dest} onNavigate={navigate} />;
    }
    if (currentPage === 'destinations-turkiye') {
      const dest = DESTINATIONS.find((d) => d.id === 'turkiye')!;
      return <DestinationDetailPage destination={dest} onNavigate={navigate} />;
    }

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
