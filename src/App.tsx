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
import { KidneyTransplantIndiaPage } from './pages/KidneyTransplantIndiaPage';
import { CancerTreatmentIndiaPage } from './pages/CancerTreatmentIndiaPage';
import { IvfTurkeyPage } from './pages/IvfTurkeyPage';
import { SouthSudanKenyaPage } from './pages/SouthSudanKenyaPage';
import { SomaliaKenyaPage } from './pages/SomaliaKenyaPage';
import { HeartSurgeryIndiaPage } from './pages/HeartSurgeryIndiaPage';
import { MedicalVisaIndiaPage } from './pages/MedicalVisaIndiaPage';
import { KneeReplacementIndiaPage } from './pages/KneeReplacementIndiaPage';
import { BoneMarrowTransplantIndiaPage } from './pages/BoneMarrowTransplantIndiaPage';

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

const TREATMENT_GUIDE_PAGES: ReadonlySet<PageId> = new Set<PageId>([
  'oncology',
  'cardiology',
  'renal-care',
  'ivf',
  'kidney-transplant-india',
  'cancer-treatment-india',
  'ivf-turkey',
  'south-sudan-kenya',
  'somalia-kenya',
  'heart-surgery-india',
  'medical-visa-india',
  'knee-replacement-india',
  'bone-marrow-transplant-india',
]);

function updateSeoTags(page: PageId) {
  const meta = SEO_META[page];
  document.title = meta.title;

  const canonicalUrl = `${DEFAULT_SITE_URL}${PAGE_PATHS[page]}`;
  const ogImageUrl = `${DEFAULT_SITE_URL}/og-image.jpg`;
  const ogType = TREATMENT_GUIDE_PAGES.has(page) ? 'article' : 'website';

  const setMeta = (selector: string, attr: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, content);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[property="og:type"]', 'content', ogType);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[property="og:image"]', 'content', ogImageUrl);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:image"]', 'content', ogImageUrl);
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
    if (currentPage === 'kidney-transplant-india') {
      return <KidneyTransplantIndiaPage onNavigate={navigate} />;
    }
    if (currentPage === 'cancer-treatment-india') {
      return <CancerTreatmentIndiaPage onNavigate={navigate} />;
    }
    if (currentPage === 'ivf-turkey') {
      return <IvfTurkeyPage onNavigate={navigate} />;
    }
    if (currentPage === 'south-sudan-kenya') {
      return <SouthSudanKenyaPage onNavigate={navigate} />;
    }
    if (currentPage === 'somalia-kenya') {
      return <SomaliaKenyaPage onNavigate={navigate} />;
    }
    if (currentPage === 'heart-surgery-india') {
      return <HeartSurgeryIndiaPage onNavigate={navigate} />;
    }
    if (currentPage === 'medical-visa-india') {
      return <MedicalVisaIndiaPage onNavigate={navigate} />;
    }
    if (currentPage === 'knee-replacement-india') {
      return <KneeReplacementIndiaPage onNavigate={navigate} />;
    }
    if (currentPage === 'bone-marrow-transplant-india') {
      return <BoneMarrowTransplantIndiaPage onNavigate={navigate} />;
    }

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
    <div className="min-h-screen flex flex-col bg-[#EFF7F3] text-[#0B291E] overflow-x-clip">
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}
