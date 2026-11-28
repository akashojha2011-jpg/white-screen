// scripts/run-all-ar.mjs
import { execSync } from 'child_process';

console.log('🚀 Running Arabic expansion generator pipeline...');

const steps = [
  'node scripts/generate-slugs-ar.mjs',
  'node scripts/generate-colors-ar.mjs',
  'node scripts/generate-themes-ar.mjs',
  'node scripts/generate-wallpapers-ar.mjs',
  'node scripts/generate-legal-ar.mjs',
  'node scripts/generate-tools-ar.mjs',
  'node scripts/build-guides-ar.mjs',
];

for (const step of steps) {
  console.log(`\n> ${step}`);
  execSync(step, { stdio: 'inherit' });
}

console.log('\n🎉 Arabic expansion pipeline executed successfully!');
