// scripts/prune-and-add-hubs.mjs
import fs from 'fs';
import path from 'path';

const slugsPath = path.resolve('src/i18n/slugs.ts');
const content = fs.readFileSync(slugsPath, 'utf-8');

const start = content.indexOf('export const SLUG_REGISTRY');
const end = content.indexOf('];\n\nexport const SITE_ORIGIN') + 2;
const arrayCode = content
  .slice(start, end)
  .replace('export const SLUG_REGISTRY: PageSlugMapping[] =', 'export const SLUG_REGISTRY =');

const tempFile = path.resolve('scripts/data/temp-slugs-extract.mjs');
fs.writeFileSync(tempFile, arrayCode, 'utf-8');
const { SLUG_REGISTRY } = await import(tempFile);
fs.unlinkSync(tempFile);

const REDIRECT_TARGETS = {
  // Duplicate of homepage
  'white-screen': 'home',
  // 16 niche colors -> fullscreen color picker
  'gold-screen': 'color-picker-fullscreen',
  'light-blue-screen': 'color-picker-fullscreen',
  'brown-screen': 'color-picker-fullscreen',
  'neon-screen': 'color-picker-fullscreen',
  'olive-screen': 'color-picker-fullscreen',
  'coral-screen': 'color-picker-fullscreen',
  'navy-screen': 'color-picker-fullscreen',
  'mint-screen': 'color-picker-fullscreen',
  'aqua-screen': 'color-picker-fullscreen',
  'teal-screen': 'color-picker-fullscreen',
  'cream-screen': 'color-picker-fullscreen',
  'beige-screen': 'color-picker-fullscreen',
  'lavender-screen': 'color-picker-fullscreen',
  'cyan-screen': 'color-picker-fullscreen',
  'maroon-screen': 'color-picker-fullscreen',
  'violet-screen': 'color-picker-fullscreen',
  // 11 minor CSS themes -> gradient-background
  'forest-background': 'gradient-background',
  'fire-background': 'gradient-background',
  'wood-background': 'gradient-background',
  'water-background': 'gradient-background',
  'city-background': 'gradient-background',
  'ocean-background': 'gradient-background',
  'galaxy-background': 'gradient-background',
  'silver-background': 'gradient-background',
  'snow-background': 'gradient-background',
  'carbon-fiber-background': 'gradient-background',
  'concrete-background': 'gradient-background',
  // 5 redundant wallpaper sizes -> parent wallpaper
  'white-wallpaper-4k': 'white-wallpaper',
  'white-wallpaper-8k': 'white-wallpaper',
  'white-background-for-iphone': 'white-wallpaper',
  'white-wallpaper-for-desktop': 'white-wallpaper',
  'black-wallpaper-4k': 'black-wallpaper',
  // 3 redundant alias tools -> canonical tool
  'webcam-light': 'zoom-ring-light',
  'black-screen-10-hours': 'screen-timer',
  'white-screen-1-hour': 'screen-timer',
};

const removedIds = new Set(Object.keys(REDIRECT_TARGETS));

// Extract removed entries + target slugs for redirect generator
const registryMap = new Map(SLUG_REGISTRY.map(p => [p.id, p]));
const removedRedirects = [];

for (const oldId of removedIds) {
  const oldEntry = registryMap.get(oldId);
  const targetId = REDIRECT_TARGETS[oldId];
  const targetEntry = registryMap.get(targetId);
  if (!oldEntry || !targetEntry) {
    throw new Error(`Missing entry for ${oldId} -> ${targetId}`);
  }
  for (const [lang, oldSlug] of Object.entries(oldEntry.slugs)) {
    const targetSlug = targetEntry.slugs[lang];
    const fromPath = lang === 'en' ? `/${oldSlug}/` : `/${lang}/${oldSlug}/`;
    const toPath =
      targetId === 'home'
        ? (lang === 'en' ? '/' : `/${lang}/`)
        : (lang === 'en' ? `/${targetSlug}/` : `/${lang}/${targetSlug}/`);
    removedRedirects.push({ oldId, targetId, lang, from: fromPath, to: toPath });
  }
}

fs.writeFileSync(
  path.resolve('scripts/data/removed-slug-redirects.json'),
  JSON.stringify(removedRedirects, null, 2) + '\n',
  'utf-8'
);
console.log(`✓ Saved ${removedRedirects.length} redirect mappings for ${removedIds.size} consolidated pages`);

const HUB_ENTRIES = [
  {
    id: 'colors',
    type: 'hub',
    slugs: {
      en: 'colors',
      es: 'colores',
      fr: 'couleurs',
      de: 'farben',
      pt: 'cores',
      id: 'warna',
      it: 'colori',
      nl: 'kleuren',
      pl: 'kolory',
      tr: 'renkler',
      ja: 'iro',
      ko: 'saek',
      ru: 'cveta',
      ar: 'alwan',
    },
  },
  {
    id: 'tools',
    type: 'hub',
    slugs: {
      en: 'tools',
      es: 'herramientas',
      fr: 'outils',
      de: 'werkzeuge',
      pt: 'ferramentas',
      id: 'alat',
      it: 'strumenti',
      nl: 'hulpmiddelen',
      pl: 'narzedzia',
      tr: 'araclar',
      ja: 'tsuru',
      ko: 'dogu',
      ru: 'instrumenty',
      ar: 'adawat',
    },
  },
  {
    id: 'wallpapers',
    type: 'hub',
    slugs: {
      en: 'wallpapers',
      es: 'fondos-de-pantalla',
      fr: 'fonds-decran',
      de: 'hintergruende',
      pt: 'papeis-de-parede',
      id: 'wallpaper',
      it: 'sfondi',
      nl: 'achtergronden',
      pl: 'tapety',
      tr: 'duvar-kagitlari',
      ja: 'kabegami',
      ko: 'baegyeonghwamyeon',
      ru: 'oboi',
      ar: 'khalfiyyat',
    },
  },
  {
    id: 'themes',
    type: 'hub',
    slugs: {
      en: 'themes',
      es: 'temas',
      fr: 'themes',
      de: 'themen',
      pt: 'temas',
      id: 'tema',
      it: 'temi',
      nl: 'themas',
      pl: 'motywy',
      tr: 'temalar',
      ja: 'tema-haikei',
      ko: 'tema',
      ru: 'temy',
      ar: 'simat',
    },
  },
  {
    id: 'guides',
    type: 'hub',
    slugs: {
      en: 'guides',
      es: 'guias',
      fr: 'guides',
      de: 'anleitungen',
      pt: 'guias',
      id: 'panduan',
      it: 'guide',
      nl: 'gidsen',
      pl: 'poradniki',
      tr: 'rehberler',
      ja: 'gaido',
      ko: 'gaideu',
      ru: 'rukovodstva',
      ar: 'adillah',
    },
  },
];

const keptEntries = SLUG_REGISTRY.filter(p => !removedIds.has(p.id));
// Insert hubs right after 'home'
const finalRegistry = [
  keptEntries[0],
  ...HUB_ENTRIES,
  ...keptEntries.slice(1),
];

// Verify zero duplicate slugs per language
const langs = ['en', 'es', 'fr', 'de', 'pt', 'id', 'it', 'nl', 'pl', 'tr', 'ja', 'ko', 'ru', 'ar'];
for (const l of langs) {
  const seen = new Set();
  for (const p of finalRegistry) {
    const s = p.slugs[l];
    if (seen.has(s)) throw new Error(`Duplicate slug in ${l}: ${s}`);
    seen.add(s);
  }
}

const header = `import type { LanguageCode } from './config';

export interface PageSlugMapping {
  id: string; // Internal canonical ID
  type: 'home' | 'hub' | 'color' | 'tool' | 'wallpaper' | 'theme' | 'guide' | 'legal';
  slugs: Record<LanguageCode, string>;
}

export const SLUG_REGISTRY: PageSlugMapping[] = `;

const footer = content.slice(content.indexOf('\n\nexport const SITE_ORIGIN'));
const newSlugsTs = header + JSON.stringify(finalRegistry, null, 2) + ';' + footer;

fs.writeFileSync(slugsPath, newSlugsTs, 'utf-8');
console.log(`✓ src/i18n/slugs.ts updated: ${SLUG_REGISTRY.length} -> ${finalRegistry.length} canonical entries per language (${finalRegistry.length * langs.length} pages total)`);
