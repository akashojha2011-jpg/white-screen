// scripts/generate-slugs-ar.mjs
import fs from 'fs';
import path from 'path';
import { SLUG_ADDITIONS_AR } from './generate-ar.mjs';

const slugsPath = path.resolve('src/i18n/slugs.ts');
let content = fs.readFileSync(slugsPath, 'utf-8');

let updatedCount = 0;
for (const [id, slugs] of Object.entries(SLUG_ADDITIONS_AR)) {
  const targetPattern = new RegExp(`(id:\\s*['"]${id}['"][\\s\\S]*?ru:\\s*['"][^'"]*['"],\\n\\s*\\})`, 'g');
  
  content = content.replace(targetPattern, (match) => {
    if (!match.includes('ar:')) {
      updatedCount++;
      return match.replace(/ru:\s*['"][^'"]*['"],\n\s*\}/, (ruLine) => {
        return `${ruLine.slice(0, -1)}  ar: '${slugs.ar}',\n    }`;
      });
    }
    return match;
  });
}

fs.writeFileSync(slugsPath, content, 'utf-8');
console.log(`✓ src/i18n/slugs.ts updated (${updatedCount} slug mappings updated with ar)`);
