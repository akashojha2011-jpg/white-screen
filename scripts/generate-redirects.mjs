// scripts/generate-redirects.mjs
import fs from 'fs';
import path from 'path';

console.log('🔄 Generating comprehensive edge 301 redirects...');

const languages = ['es', 'fr', 'de', 'pt', 'id', 'it', 'nl', 'pl', 'tr', 'ja', 'ko', 'ru', 'ar'];

const legalMappings = {
  about: {
    es: 'acerca-de', fr: 'a-propos', de: 'ueber-uns', pt: 'sobre', id: 'tentang-kami',
    it: 'chi-siamo', nl: 'over-ons', pl: 'o-nas', tr: 'hakkimizda', ja: 'site-ni-tsuite',
    ko: 'sogae', ru: 'o-nas', ar: 'man-nahnu'
  },
  contact: {
    es: 'contacto', fr: 'contact', de: 'kontakt', pt: 'contato', id: 'kontak',
    it: 'contatti', nl: 'contact', pl: 'kontakt', tr: 'iletisim', ja: 'otoiawase',
    ko: 'mun-ui', ru: 'kontakty', ar: 'ittasil-bina'
  },
  'privacy-policy': {
    es: 'politica-de-privacidad', fr: 'politique-de-confidentialite', de: 'datenschutz',
    pt: 'politica-de-privacidade', id: 'kebijakan-privasi', it: 'informativa-sulla-privacy',
    nl: 'privacybeleid', pl: 'polityka-prywatnosci', tr: 'gizlilik-politikasi',
    ja: 'puraibashi-porishi', ko: 'gaein-jeongbo-cheoribangchim', ru: 'politika-konfidencialnosti',
    ar: 'siyasat-al-khususiyya'
  },
  'terms-and-conditions': {
    es: 'terminos-y-condiciones', fr: 'conditions-generales', de: 'agb',
    pt: 'termos-e-condicoes', id: 'syarat-dan-ketentuan', it: 'termini-e-condizioni',
    nl: 'algemene-voorwaarden', pl: 'regulamin', tr: 'kullanim-kosullari',
    ja: 'riyou-kiyaku', ko: 'iyong-yag-gwan', ru: 'usloviya-ispolzovaniya',
    ar: 'shuroot-al-istikhdam'
  },
  'cookie-policy': {
    es: 'politica-de-cookies', fr: 'politique-de-cookies', de: 'cookie-richtlinie',
    pt: 'politica-de-cookies', id: 'kebijakan-cookie', it: 'politica-sui-cookie',
    nl: 'cookiebeleid', pl: 'polityka-cookies', tr: 'cerez-politikasi',
    ja: 'kukkii-porishi', ko: 'kuki-jeongchaek', ru: 'politika-fajlov-cookie',
    ar: 'siyasat-malaffat-tarreef-al-irtibat'
  },
  license: {
    es: 'licencia', fr: 'licence', de: 'lizenz', pt: 'licenca', id: 'lisensi',
    it: 'licenza', nl: 'licentie', pl: 'licencja', tr: 'lisans', ja: 'raisensu',
    ko: 'laiseonseu', ru: 'licenziya', ar: 'al-tarkhees'
  }
};

const lines = [
  '# ============================================================================== #',
  '# Canonical XML Sitemaps & Core Redirects',
  '# ============================================================================== #',
  '/sitemap.xml /sitemap-index.xml 301',
  '/sitemap /sitemap-index.xml 301',
  '/white-screen / 301',
  '/white-screen/ / 301',
  '',
  '# ============================================================================== #',
  '# Language Root Trailing Slash Enforcement (All 13 Non-Default Locales)',
  '# ============================================================================== #'
];

for (const lang of languages) {
  lines.push(`/${lang} /${lang}/ 301`);
}

lines.push('');
lines.push('# ============================================================================== #');
lines.push('# Root English Legal Pages Trailing Slash Enforcement');
lines.push('# ============================================================================== #');
const englishLegalSlugs = ['about', 'contact', 'privacy-policy', 'terms-and-conditions', 'cookie-policy', 'license'];
for (const slug of englishLegalSlugs) {
  lines.push(`/${slug} /${slug}/ 301`);
}

lines.push('');
lines.push('# ============================================================================== #');
lines.push('# Multilingual Legacy Legal Route Redirects to Native Localized URLs');
lines.push('# ============================================================================== #');

const vercelRedirects = [
  { source: '/sitemap.xml', destination: '/sitemap-index.xml', permanent: true },
  { source: '/white-screen', destination: '/', permanent: true },
  { source: '/white-screen/', destination: '/', permanent: true }
];

for (const lang of languages) {
  vercelRedirects.push({
    source: `/${lang}`,
    destination: `/${lang}/`,
    permanent: true
  });
}

for (const [englishId, langMap] of Object.entries(legalMappings)) {
  for (const [lang, localizedSlug] of Object.entries(langMap)) {
    if (localizedSlug !== englishId) {
      lines.push(`/${lang}/${englishId} /${lang}/${localizedSlug}/ 301`);
      lines.push(`/${lang}/${englishId}/ /${lang}/${localizedSlug}/ 301`);

      vercelRedirects.push({
        source: `/${lang}/${englishId}`,
        destination: `/${lang}/${localizedSlug}/`,
        permanent: true
      });
      vercelRedirects.push({
        source: `/${lang}/${englishId}/`,
        destination: `/${lang}/${localizedSlug}/`,
        permanent: true
      });
    } else {
      lines.push(`/${lang}/${englishId} /${lang}/${englishId}/ 301`);
      vercelRedirects.push({
        source: `/${lang}/${englishId}`,
        destination: `/${lang}/${englishId}/`,
        permanent: true
      });
    }
  }
}

// Add 301 redirects for consolidated / removed thin pages
const removedPath = path.resolve('scripts/data/removed-slug-redirects.json');
if (fs.existsSync(removedPath)) {
  const removedRedirects = JSON.parse(fs.readFileSync(removedPath, 'utf-8'));
  lines.push('');
  lines.push('# ============================================================================== #');
  lines.push('# Consolidated Thin & Duplicate Pages -> Canonical Destinations (301)');
  lines.push('# ============================================================================== #');
  const seenVercel = new Set(vercelRedirects.map(r => r.source));
  for (const r of removedRedirects) {
    const noSlash = r.from.endsWith('/') && r.from !== '/' ? r.from.slice(0, -1) : r.from;
    lines.push(`${r.from} ${r.to} 301`);
    if (noSlash !== r.from) {
      lines.push(`${noSlash} ${r.to} 301`);
    }
    if (!seenVercel.has(r.from)) {
      seenVercel.add(r.from);
      vercelRedirects.push({
        source: r.from,
        destination: r.to,
        permanent: true
      });
    }
  }
}

// Write public/_redirects
fs.writeFileSync(path.resolve('public/_redirects'), lines.join('\n') + '\n', 'utf-8');
console.log(`✓ public/_redirects written with ${lines.length} rules`);

// Update vercel.json
const vercelPath = path.resolve('vercel.json');
const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf-8'));
vercelConfig.redirects = vercelRedirects;
fs.writeFileSync(vercelPath, JSON.stringify(vercelConfig, null, 2) + '\n', 'utf-8');
console.log(`✓ vercel.json updated with ${vercelRedirects.length} redirects`);
