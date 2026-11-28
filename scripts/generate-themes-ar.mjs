// scripts/generate-themes-ar.mjs
import fs from 'fs';
import path from 'path';

const themesPath = path.resolve('src/content/themes.ts');
let content = fs.readFileSync(themesPath, 'utf-8');

export const THEME_META_AR = {
  "sky-background": { arName: "خلفية السماء", moodAr: "الانتعاش النهاري وإلهام السماء الزرقاء الصافية" },
  "gradient-background": { arName: "خلفية تدرج لوني", moodAr: "الجماليات البصرية الحديثة والتركيز الإبداعي" },
  "space-background": { arName: "خلفية الفضاء", moodAr: "التركيز الليلي العميق وسكون أعماق الكون" },
  "forest-background": { arName: "خلفية الغابة", moodAr: "الهدوء الطبيعي المهدئ للأعصاب وتخفيف التوتر" },
  "fire-background": { arName: "خلفية النار", moodAr: "دفء ألسنة اللهب المحفز وأجواء الغرفة المريحة" },
  "wood-background": { arName: "خلفية الخشب", moodAr: "الدفء الترابي الطبيعي وأجواء الاستوديو الهادئة" },
  "water-background": { arName: "خلفية الماء", moodAr: "النقاء المائي المنعش والسكينة الذهنية" },
  "paper-background": { arName: "خلفية الورق", moodAr: "ملمس ورق البردي المريح للقراءة والكتابة دون وهج" },
  "city-background": { arName: "خلفية المدينة", moodAr: "الإنتاجية العصرية ولمسات التكنولوجيا الحديثة" },
  "ocean-background": { arName: "خلفية المحيط", moodAr: "سكينة أعماق البحار وإضاءة مساحة العمل التأملية" },
  "galaxy-background": { arName: "خلفية المجرة", moodAr: "تأمل النجوم وأجواء سماء الليل الساحرة" },
  "sunset-background": { arName: "خلفية الغروب", moodAr: "سكينة الشفق الذهبي والاسترخاء في نهاية اليوم" },
  "silver-background": { arName: "خلفية فضية", moodAr: "البساطة المعدنية الأنيقة وفخامة التصميم الحديث" },
  "snow-background": { arName: "خلفية الثلج", moodAr: "نقاء الشتاء المنعش وهواء الجبال البارد والنظيف" },
  "carbon-fiber-background": { arName: "خلفية ألياف الكربون", moodAr: "ملمس السيارات الرياضية المتطورة وأجواء الألعاب الاحترافية" },
  "concrete-background": { arName: "خلفية الخرسانة", moodAr: "جماليات العمارة البريتالية الحديثة وأسلوب الاستوديو الحضري" }
};

if (!content.includes('nameAr')) {
  // 1. Add THEME_META_AR definition right above function buildTheme
  const metaCode = `export const THEME_META_AR: Record<string, { arName: string; moodAr: string }> = ${JSON.stringify(THEME_META_AR, null, 2)};\n\n`;
  content = content.replace('function buildTheme(', `${metaCode}function buildTheme(`);

  // 2. Extract ar variables in buildTheme
  content = content.replace(
    '  const moodRu = metaRu.moodRu;',
    `  const moodRu = metaRu.moodRu;\n  const metaAr = THEME_META_AR[id] || { arName: names.en, moodAr: moodEn };\n  const nameAr = names.ar || metaAr.arName;\n  const moodAr = metaAr.moodAr;`
  );

  // 3. Update names object
  content = content.replace(
    /ru: nameRu,\n\s*\}/,
    `ru: nameRu,\n      ar: nameAr,\n    }`
  );

  // 4. Append ar to content dictionary
  const arThemeTemplates = `      ar: {
        title: \`\${nameAr} – تدرج لوني CSS بملء الشاشة وأداة إضاءة محيطية\`,
        metaDescription: \`خلفية \${nameAr} بملء الشاشة مبنية برماز CSS خفيف دون صور ثقيلة. مثالية لـ \${moodAr}، ومكالمات الفيديو، والتركيز في العمل.\`,
        h1: \`\${nameAr} (سمة CSS بملء الشاشة)\`,
        intro: \`املأ شاشتك بأجواء \${nameAr} الجميلة دون الحاجة لتحميل ملفات صور ضخمة أو انتظار التخزين المؤقت. تعتمد السمة على تدرجات CSS المتجهة لتعمل فوراً بسرعة 60 إطاراً في الثانية من أجل \${moodAr}.\`,
        featuresTitle: \`ميزات سمة «\${nameAr}»\`,
        features: [
          { title: "تقنية CSS خالصة وسرعة فائقة", desc: "تتم معالجتها مباشرة بواسطة محرك الرسوميات في المتصفح دون استهلاك بيانات الإنترنت." },
          { title: \`إضاءة مثالية لـ \${moodAr}\`, desc: "تحول شاشتك أو جهازك اللوحي إلى لوحة إضاءة محيطية هادئة لمساحة عملك." },
          { title: "وضوح تام في شاشات 4K و8K", desc: "لأنها رسم متجه، تبقى الخطوط والألوان في قمة الحدة والنقاء على أي شاشة دون بكسلة." },
          { title: "حماية الشاشة من الإيقاف التلقائي", desc: "تقنية Screen Wake Lock تمنع إيقاف تشغيل الشاشة أو خمولها أثناء الاستخدام." },
        ],
        faqs: [
          { q: \`ما هي أفضل استخدامات سمة «\${nameAr}»؟\`, a: \`تعتبر رائعة لـ \${moodAr}، وإضاءة خلفية ناعمة للوجه في مكالمات الفيديو، وكخلفية مكتبية هادئة تريح الأعصاب.\` },
          { q: "هل يؤثر هذا العرض على سرعة الكمبيوتر؟", a: "إطلاقاً، فتدرج CSS البرمجي خفيف جداً ولا يستهلك معالج الجهاز أو بطاقة الرسوميات." },
          { q: "هل يمكن استخدامها على شاشة ثانوية؟", a: "نعم! بفتح السمة في وضع ملء الشاشة على شاشة جانبية، ستحصل على إضاءة محيطية جمالية متوازنة في الغرفة." },
          { q: "هل يمكنني تحميل هذه السمة كخلفية لسطح المكتب؟", a: "بالتأكيد، من قسم التحميل بالأسفل يمكنك حفظ صورة عالية الدقة حتى 8K دون أي ضغط." },
          { q: "هل الأداة مجانية حقاً؟", a: "نعم، الأداة مجانية 100% ولا تتطلب أي تسجيل أو اشتراك." },
        ],
      },`;

  const targetRuThemeClose = `          { q: "Инструмент действительно бесплатен?", a: "Да, сервис полностью бесплатен, не содержит рекламы и не требует регистрации." },
        ],
      },`;

  if (content.includes(targetRuThemeClose)) {
    content = content.replace(targetRuThemeClose, `${targetRuThemeClose}\n${arThemeTemplates}`);
    fs.writeFileSync(themesPath, content, 'utf-8');
    console.log('✓ src/content/themes.ts updated with Arabic content templates');
  } else {
    console.error('Target ru close string not found in themes.ts');
  }
}
