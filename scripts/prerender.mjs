import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function getPriority(page) {
  if (page === 'home') return '1.0';
  if (
    page === 'treatment-abroad' ||
    page === 'treatment-in-kenya' ||
    page === 'destinations-india' ||
    page === 'kidney-transplant-india' ||
    page === 'cancer-treatment-india' ||
    page === 'ivf-turkey' ||
    page === 'south-sudan-kenya' ||
    page === 'somalia-kenya' ||
    page === 'heart-surgery-india' ||
    page === 'medical-visa-india' ||
    page === 'knee-replacement-india' ||
    page === 'bone-marrow-transplant-india'
  ) {
    return '0.9';
  }
  if (page === 'disclaimers') return '0.5';
  if (page === 'faqs') return '0.7';
  return '0.8';
}

function getChangeFreq(page) {
  if (
    page === 'home' ||
    page === 'treatment-abroad' ||
    page === 'treatment-in-kenya' ||
    page === 'destinations' ||
    page === 'kidney-transplant-india' ||
    page === 'cancer-treatment-india' ||
    page === 'ivf-turkey' ||
    page === 'south-sudan-kenya' ||
    page === 'somalia-kenya' ||
    page === 'heart-surgery-india' ||
    page === 'medical-visa-india' ||
    page === 'knee-replacement-india' ||
    page === 'bone-marrow-transplant-india'
  ) {
    return 'weekly';
  }
  if (page === 'disclaimers') return 'yearly';
  return 'monthly';
}

function injectPageHtml(template, { html, title, description, canonical, ogType, ogImage, jsonLd }) {
  const safeTitle = escapeHtmlText(title);
  const safeTitleAttr = escapeHtmlAttr(title);
  const safeDescAttr = escapeHtmlAttr(description);
  const safeCanonical = escapeHtmlAttr(canonical);
  const safeOgType = escapeHtmlAttr(ogType);
  const safeOgImage = escapeHtmlAttr(ogImage);

  let output = template;

  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  output = output.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  output = output.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  output = output.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${safeOgType}" />`
  );
  output = output.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  output = output.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  output = output.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  output = output.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );
  output = output.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`
  );
  output = output.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${html}</div>`
  );

  return output;
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run vite build --ssr first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const ssr = await import(pathToFileURL(ssrEntryPath).href);
  const { ALL_PAGES, DEFAULT_SITE_URL, PAGE_PATHS, SEO_META, getOgType, getStructuredData, render } = ssr;

  const siteUrl = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
  const ogImage = `${siteUrl}/og-image.jpg`;
  const today = new Date().toISOString().split('T')[0];

  for (const page of ALL_PAGES) {
    const routePath = PAGE_PATHS[page];
    const meta = SEO_META[page];
    const canonical = `${siteUrl}${routePath}`;
    const appHtml = render(page);
    const jsonLd = getStructuredData(page, siteUrl);

    const finalHtml = injectPageHtml(template, {
      html: appHtml,
      title: meta.title,
      description: meta.description,
      canonical,
      ogType: getOgType(page),
      ogImage,
      jsonLd,
    });

    const outPath =
      routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
    console.log(`Prerendered ${routePath} -> ${path.relative(rootDir, outPath)}`);
  }

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...ALL_PAGES.map((page) => {
      const loc = `${siteUrl}${PAGE_PATHS[page]}`;
      return [
        '  <url>',
        `    <loc>${escapeHtmlText(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${getChangeFreq(page)}</changefreq>`,
        `    <priority>${getPriority(page)}</priority>`,
        '  </url>',
      ].join('\n');
    }),
    '</urlset>',
    '',
  ].join('\n');

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Generated sitemap.xml (${ALL_PAGES.length} URLs) and robots.txt for ${siteUrl}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
