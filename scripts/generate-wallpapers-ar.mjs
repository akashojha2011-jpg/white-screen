// scripts/generate-wallpapers-ar.mjs
import fs from 'fs';
import path from 'path';

const wallpapersPath = path.resolve('src/content/wallpapers.ts');
let content = fs.readFileSync(wallpapersPath, 'utf-8');

export const WALLPAPER_META_AR = {
  "white-wallpaper": { arName: "خلفية بيضاء HD" },
  "white-wallpaper-4k": { arName: "خلفية بيضاء 4K Ultra HD" },
  "white-wallpaper-8k": { arName: "خلفية بيضاء 8K Ultra HD" },
  "white-background-for-iphone": { arName: "خلفية بيضاء لـ iPhone" },
  "white-wallpaper-for-desktop": { arName: "خلفية بيضاء لسطح المكتب" },
  "black-wallpaper": { arName: "خلفية سوداء HD" },
  "black-wallpaper-4k": { arName: "خلفية سوداء 4K Ultra HD" },
  "blue-wallpaper": { arName: "خلفية زرقاء 4K" },
  "green-wallpaper": { arName: "خلفية خضراء 4K" },
  "red-wallpaper": { arName: "خلفية حمراء 4K" }
};

if (!content.includes('arName')) {
  // 1. Add WALLPAPER_META_AR definition right above function buildWallpaper
  const metaCode = `export const WALLPAPER_META_AR: Record<string, { arName: string }> = ${JSON.stringify(WALLPAPER_META_AR, null, 2)};\n\n`;
  content = content.replace('function buildWallpaper(', `${metaCode}function buildWallpaper(`);

  // 2. Extract ar variables in buildWallpaper
  content = content.replace(
    '  const ruName = names.ru || metaRu.ruName;',
    `  const ruName = names.ru || metaRu.ruName;\n  const metaAr = WALLPAPER_META_AR[id] || { arName: names.en };\n  const arName = names.ar || metaAr.arName;`
  );

  // 3. Update names object
  content = content.replace(
    /ru: ruName,\n\s*\}/,
    `ru: ruName,\n      ar: arName,\n    }`
  );

  // 4. Append ar to content dictionary
  const arWpTemplates = `      ar: {
        title: \`\${arName} – تحميل خلفيات نقية فائقة الدقة وغير مضغوطة مجاناً\`,
        metaDescription: \`تحميل \${arName} نقية بصيغ PNG وJPG وWEBP. خلفيات فائقة الدقة بدون ضغط لشاشات الكمبيوتر وهواتف iPhone وiPad وشاشات 4K/8K.\`,
        h1: \`\${arName} (تحميل خلفية نقية بدون فقدان للجودة)\`,
        intro: \`قم بإنشاء وتحميل \${arName} نقية بالكامل مباشرة من متصفحك. تتم معالجة الصورة محلياً عبر تقنية HTML5 Canvas بأعلى جودة sRGB نقية بدون علامات مائية أو تشويش ضغط.\`,
        featuresTitle: "المواصفات التقنية وخيارات التصدير",
        features: [
          { title: "3 صيغ ملفات للاختيار", desc: "أعلى جودة بصيغة PNG غير مضغوطة، أو صيغة WEBP الحديثة الخفيفة، أو JPEG القياسية." },
          { title: \`دقة مثالية متوافقة مع \${resLabel}\`, desc: "تُولّد الصورة وفقاً للبكسلات الحقيقية لشاشتك لتضمن وضوحاً كاملاً دون أي ضبابية." },
          { title: "مجاني 100% وبدون تسجيل", desc: "لا توجد رسوم أو اشتراكات أو برامج للتثبيت — احفظ صورتك بنقرة واحدة." },
          { title: "متوافق مع أجهزة الكمبيوتر والهواتف", desc: "شاشات عريضة 16:9، شاشات هواتف طولية 9:16، ومقاسات مربعة للأيقونات." },
        ],
        faqs: [
          { q: \`كيف يمكنني تحميل هذه الـ \${arName}؟\`, a: "في لوحة التحميل بالأسفل، حدد الصيغة والدقة المناسبة لشاشتك، ثم اضغط على زر «تحميل الخلفية»." },
          { q: "هل الصورة غير مضغوطة بالفعل؟", a: "نعم. عند اختيار صيغة PNG، يتم تصدير الصورة بكسل تلو الآخر من ذاكرة Canvas دون أي ضغط، مما يوفر جودة 100% دون فقدان." },
          { q: "هل يمكن استخدام الصورة لأغراض تجارية؟", a: "نعم. جميع الخلفيات الملونة المنتجة تتبع الملكية العامة (CC0) ومتاحة للاستخدام الشخصي والتجاري بالكامل." },
          { q: "ما هي الصيغة الأنسب لشاشات الكمبيوتر المكتبية؟", a: "نوصي بصيغة PNG لأنها تضمن لوناً نقياً موحداً وخالياً من أي تشويش لوني." },
          { q: "هل تعمل بشكل ممتاز على هواتف iPhone وAndroid؟", a: "نعم. اختر دقة «للهواتف الذكية (1080 × 1920)» لتحصل على مقاس مثالي لشاشة القفل والشاشة الرئيسية." },
        ],
      },`;

  const targetRuWpClose = `          { q: "Подходит ли изображение для iPhone и Android?", a: "Да. Выберите в списке разрешение «Для смартфонов (1080 × 1920)» для идеального соответствия экрану блокировки." },
        ],
      },`;

  if (content.includes(targetRuWpClose)) {
    content = content.replace(targetRuWpClose, `${targetRuWpClose}\n${arWpTemplates}`);
    fs.writeFileSync(wallpapersPath, content, 'utf-8');
    console.log('✓ src/content/wallpapers.ts updated with Arabic content templates');
  } else {
    console.error('Target ru close string not found in wallpapers.ts');
  }
}
