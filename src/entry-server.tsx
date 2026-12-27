import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import {
  ALL_PAGES,
  CONTACT,
  DEFAULT_SITE_URL,
  FAQS,
  PAGE_PATHS,
  SEO_META,
  type PageId,
} from './data/siteContent.ts';

export { ALL_PAGES, DEFAULT_SITE_URL, PAGE_PATHS, SEO_META };

export function render(page: PageId): string {
  return renderToString(<App initialPage={page} />);
}

export function getStructuredData(page: PageId, siteUrl: string): string {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  const meta = SEO_META[page];
  const canonical = `${baseUrl}${PAGE_PATHS[page]}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'MedicalBusiness',
      name: CONTACT.companyName,
      slogan: CONTACT.tagline,
      url: baseUrl,
      description: SEO_META.home.description,
      telephone: CONTACT.phoneTel,
      email: CONTACT.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Westlands',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      areaServed: [
        'Kenya',
        'South Sudan',
        'Uganda',
        'Tanzania',
        'Democratic Republic of the Congo',
        'Somalia',
        'Ethiopia',
      ],
    },
    {
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: canonical,
      isPartOf: {
        '@type': 'WebSite',
        name: CONTACT.companyName,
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

  if (page === 'faqs') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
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
