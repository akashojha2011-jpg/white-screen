// scripts/build-guides-7-20-patch.mjs
import fs from 'fs';
import path from 'path';
import { guidesEn7To20 } from './data/guides-en-7-20.mjs';
import { guidesEs7To20, guidesFr7To20 } from './data/guides-es-fr-7-20.mjs';
import { guidesDe7To20, guidesPt7To20, guidesId7To20 } from './data/guides-de-pt-id-7-20.mjs';
import { guidesIt7To20, guidesNl7To20, guidesPl7To20, guidesTr7To20 } from './data/guides-it-nl-pl-tr-7-20.mjs';

const patchByLang = {
  en: guidesEn7To20,
  es: guidesEs7To20,
  fr: guidesFr7To20,
  de: guidesDe7To20,
  pt: guidesPt7To20,
  id: guidesId7To20,
  it: guidesIt7To20,
  nl: guidesNl7To20,
  pl: guidesPl7To20,
  tr: guidesTr7To20,
};

const expectedIds = Object.keys(guidesEn7To20);
if (expectedIds.length !== 14) {
  throw new Error(`Expected 14 guide IDs, got ${expectedIds.length}`);
}

for (const [lang, map] of Object.entries(patchByLang)) {
  for (const id of expectedIds) {
    if (!map[id]) throw new Error(`Missing guide ${id} for ${lang}`);
  }
}

const outPath = path.resolve('src/content/guides_7_20_patch.ts');
fs.writeFileSync(
  outPath,
  `import type { LocalizedGuideContent } from './guides';\n\nexport const GUIDES_7_20_PATCH: Record<string, Record<string, LocalizedGuideContent>> = ${JSON.stringify(patchByLang, null, 2)};\n`,
  'utf-8'
);
console.log('✓ src/content/guides_7_20_patch.ts written for 10 languages × 14 guides = 140 guides');
