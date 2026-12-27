import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import {
  ALL_PAGES,
  BONE_MARROW_TRANSPLANT_INDIA_FAQS,
  CANCER_TREATMENT_FAQS,
  CONTACT,
  DEFAULT_SITE_URL,
  FAQS,
  HEART_SURGERY_INDIA_FAQS,
  IVF_TURKEY_FAQS,
  KIDNEY_TRANSPLANT_FAQS,
  KNEE_REPLACEMENT_INDIA_FAQS,
  LOGO_URL,
  MEDICAL_VISA_INDIA_FAQS,
  OG_IMAGE_URL,
  PAGE_PATHS,
  SEO_META,
  SOMALIA_KENYA_FAQS,
  SOUTH_SUDAN_KENYA_FAQS,
  type PageId,
} from './data/siteContent.ts';

export { ALL_PAGES, DEFAULT_SITE_URL, LOGO_URL, OG_IMAGE_URL, PAGE_PATHS, SEO_META };

const TREATMENT_BREADCRUMB_PAGES: ReadonlySet<PageId> = new Set<PageId>([
  'oncology',
  'cardiology',
  'renal-care',
  'ivf',
  'kidney-transplant-india',
  'cancer-treatment-india',
  'ivf-turkey',
  'heart-surgery-india',
  'medical-visa-india',
  'knee-replacement-india',
  'bone-marrow-transplant-india',
]);

const MEDICAL_WEB_PAGE_IDS: ReadonlySet<PageId> = new Set<PageId>([
  ...TREATMENT_BREADCRUMB_PAGES,
  'south-sudan-kenya',
  'somalia-kenya',
]);

export function getOgType(page: PageId): 'website' | 'article' {
  return MEDICAL_WEB_PAGE_IDS.has(page) ? 'article' : 'website';
}

export function render(page: PageId): string {
  return renderToString(<App initialPage={page} />);
}

function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getStructuredData(page: PageId, siteUrl: string): string {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  const meta = SEO_META[page];
  const canonical = `${baseUrl}${PAGE_PATHS[page]}`;
  const isMedicalPage = MEDICAL_WEB_PAGE_IDS.has(page);

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['MedicalOrganization', 'Organization'],
      name: 'Stanmaxx MedGlobal Ltd',
      slogan: CONTACT.tagline,
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      description: SEO_META.home.description,
      telephone: CONTACT.phoneTel,
      email: CONTACT.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: CONTACT.phoneTel,
        contactType: 'customer support',
        email: CONTACT.email,
        areaServed: ['KE', 'SS', 'SO'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Westlands',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      areaServed: ['Kenya', 'South Sudan', 'Somalia'],
    },
    {
      '@type': isMedicalPage ? 'MedicalWebPage' : 'WebPage',
      name: meta.title,
      description: meta.description,
      url: canonical,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Stanmaxx MedGlobal Ltd',
        url: baseUrl,
      },
    },
  ];

  if (page !== 'home') {
    const items: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
    ];
    if (page.startsWith('destinations-')) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Destinations',
        item: `${baseUrl}/destinations`,
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: meta.title.split('|')[0].trim(),
        item: canonical,
      });
    } else if (TREATMENT_BREADCRUMB_PAGES.has(page)) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Treatment Abroad',
        item: `${baseUrl}/treatment-abroad`,
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: meta.title.split('|')[0].trim(),
        item: canonical,
      });
    } else if (page === 'south-sudan-kenya' || page === 'somalia-kenya') {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: 'In Kenya',
        item: `${baseUrl}/in-kenya`,
      });
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: meta.title.split('|')[0].trim(),
        item: canonical,
      });
    } else {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.title.split('|')[0].trim(),
        item: canonical,
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  // Exact FAQPage schema matching visible FAQs on each page
  if (page === 'home') {
    graph.push(buildFaqSchema(FAQS.slice(0, 6)));
  } else if (page === 'faqs') {
    graph.push(buildFaqSchema(FAQS));
  } else if (page === 'kidney-transplant-india') {
    graph.push(buildFaqSchema(KIDNEY_TRANSPLANT_FAQS));
  } else if (page === 'cancer-treatment-india') {
    graph.push(buildFaqSchema(CANCER_TREATMENT_FAQS));
  } else if (page === 'ivf-turkey') {
    graph.push(buildFaqSchema(IVF_TURKEY_FAQS));
  } else if (page === 'south-sudan-kenya') {
    graph.push(buildFaqSchema(SOUTH_SUDAN_KENYA_FAQS));
  } else if (page === 'somalia-kenya') {
    graph.push(buildFaqSchema(SOMALIA_KENYA_FAQS));
  } else if (page === 'heart-surgery-india') {
    graph.push(buildFaqSchema(HEART_SURGERY_INDIA_FAQS));
  } else if (page === 'medical-visa-india') {
    graph.push(buildFaqSchema(MEDICAL_VISA_INDIA_FAQS));
  } else if (page === 'knee-replacement-india') {
    graph.push(buildFaqSchema(KNEE_REPLACEMENT_INDIA_FAQS));
  } else if (page === 'bone-marrow-transplant-india') {
    graph.push(buildFaqSchema(BONE_MARROW_TRANSPLANT_INDIA_FAQS));
  }

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    null,
    2
  );
}
