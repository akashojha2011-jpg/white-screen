// scripts/build-guides-ar.mjs
import fs from 'fs';
import path from 'path';
import { guidesAr } from './data/guides-ar.mjs';
import { guidesArPart2 } from './data/guides-ar-part2.mjs';

const allGuidesAr = {
  ...guidesAr,
  ...guidesArPart2,
};

// Verify all 20 guides are present
const expectedGuideIds = [
  'how-to-clean-laptop-screen-safely',
  'how-to-check-dead-pixels-iphone-monitor',
  'can-white-screen-work-as-ring-light',
  'oled-burn-in-causes-fixes-test',
  'backlight-bleed-vs-ips-glow',
  'turn-laptop-tablet-into-tracing-lightbox',
  'monitor-color-luminance-uniformity-test',
  'screen-flicker-pwm-eye-strain-test',
  'red-screen-night-vision-astronomy-guide',
  'green-screen-lighting-zoom-streaming',
  'black-screen-battery-savings-oled-amoled',
  'macro-product-photography-screen-lighting',
  'camera-white-balance-calibration-gray-screen',
  'dual-monitor-ergonomics-secondary-screen-light',
  'fix-stuck-pixels-rgb-screen-cycling',
  'screen-brightness-eye-comfort-day-night',
  'fullscreen-color-screens-deep-focus-pomodoro',
  'monitor-pixel-density-ppi-4k-8k-wallpapers',
  'how-to-test-laptop-displays-before-buying',
  'display-panel-types-oled-ips-va-tn-comparison',
];

for (const id of expectedGuideIds) {
  if (!allGuidesAr[id]) throw new Error(`Missing AR guide: ${id}`);
}

// Write src/content/guides_ar.ts
fs.writeFileSync(
  path.resolve('src/content/guides_ar.ts'),
  `import type { LocalizedGuideContent } from './guides';\n\nexport const GUIDES_AR: Record<string, LocalizedGuideContent> = ${JSON.stringify(allGuidesAr, null, 2)};\n`,
  'utf-8'
);
console.log('✓ src/content/guides_ar.ts written with all 20 guides');

// Update src/content/guides.ts
const guidesPath = path.resolve('src/content/guides.ts');
let guidesContent = fs.readFileSync(guidesPath, 'utf-8');

if (!guidesContent.includes("import { GUIDES_AR }")) {
  guidesContent = `import { GUIDES_AR } from './guides_ar';\n` + guidesContent;

  guidesContent = guidesContent.replace(
    'ru: GUIDES_RU[id] || (item.content as any).ru,\n',
    `ru: GUIDES_RU[id] || (item.content as any).ru,\n      ar: GUIDES_AR[id] || (item.content as any).ar,\n`
  );

  fs.writeFileSync(guidesPath, guidesContent, 'utf-8');
  console.log('✓ src/content/guides.ts updated with GUIDES_AR integration');
}
