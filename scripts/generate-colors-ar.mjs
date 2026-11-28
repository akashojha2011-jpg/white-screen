// scripts/generate-colors-ar.mjs
import fs from 'fs';
import path from 'path';

const colorsPath = path.resolve('src/content/colors.ts');
let content = fs.readFileSync(colorsPath, 'utf-8');

export const COLOR_META_AR = {
  'white-screen': { arName: 'أبيض', useAr: 'تنظيف شاشة الكمبيوتر، فحص البكسلات الميتة، إضاءة مكالمات الفيديو Zoom واستخدامها كطاولة مضيئة للرسم' },
  'black-screen': { arName: 'أسود', useAr: 'اختبار شاشات OLED، توفير طاقة البطارية، استرخاء العينين والمساعدة على النوم المريح' },
  'blue-screen': { arName: 'أزرق', useAr: 'فحص البكسلات الفرعية الزرقاء لشاشات LCD، إضاءة هادئة للاسترخاء وخلفية أنيقة' },
  'green-screen': { arName: 'أخضر', useAr: 'خلفية كروما خضراء للبث المباشر والمونتاج واستبدال الخلفيات في الفيديو' },
  'red-screen': { arName: 'أحمر', useAr: 'الحفاظ على الرؤية الليلية، الرصد الفلكي، والعمل في الغرف المظلمة لتحميض الصور' },
  'yellow-screen': { arName: 'أصفر', useAr: 'القراءة عالية التباين، وتوفير إضاءة محيطية دافئة مريحة للعينين خالية من الضوء الأزرق' },
  'orange-screen': { arName: 'برتقالي', useAr: 'محاكاة ألوان الغروب، تقليل إجهاد العينين قبل النوم وحماية الإيقاع الحيوي' },
  'pink-screen': { arName: 'وردي', useAr: 'إضاءة ناعمة لصور البورتريه، وضع المكياج وإضفاء نضارة على الوجه في الفيديو' },
  'purple-screen': { arName: 'بنفسجي', useAr: 'إضاءة محيطية إبداعية للبث المباشر وصناع المحتوى وخلفيات جمالية' },
  'gold-screen': { arName: 'ذهبي', useAr: 'إضاءة الساعة الذهبية الدافئة لإبراز درجات لون البشرة والتصوير الفاخر' },
  'light-blue-screen': { arName: 'سماوي', useAr: 'محاكاة ضوء السماء الصافية، تحفيز التركيز الصباحي والانتعاش الذهني' },
  'brown-screen': { arName: 'بني', useAr: 'خلفية ترابية دافئة خالية من الوهج لخلق بيئة عمل مريحة وهادئة' },
  'grey-screen': { arName: 'رمادي', useAr: 'معايرة توازن اللون الأبيض للكاميرا بنسبة 18% وضبط التعريض بدقة' },
  'neon-screen': { arName: 'نيون', useAr: 'فحص أقصى سطوع للشاشة والإشارات البصرية عالية الوضوح' },
  'olive-screen': { arName: 'زيتوني', useAr: 'إضاءة تكتيكية خافتة وإضاءة خضراء مهدئة منخفضة الشدة' },
  'coral-screen': { arName: 'مرجاني', useAr: 'إضاءة مشرقة ومحببة للوجه أمام كاميرا الويب أثناء المكالمات' },
  'navy-screen': { arName: 'أزرق داكن', useAr: 'خلفية عالية التباين للعمل الليلي الهادئ دون تشتيت الانتباه' },
  'mint-screen': { arName: 'نعناعي', useAr: 'تخفيف إجهاد العينين، إضاءة مكتبية منعشة والاسترخاء الإبداعي' },
  'aqua-screen': { arName: 'مائي', useAr: 'محاكاة انعكاسات الماء وخلفية تركوازية زاهية للتصوير' },
  'teal-screen': { arName: 'فيروزي', useAr: 'تباين لوني سينمائي وأسلوب تصوير استوديو عصري وجذاب' },
  'cream-screen': { arName: 'قشطي', useAr: 'ضوء ناعم يشبه ورق البردي للقراءة الطويلة دون إجهاد بصري' },
  'beige-screen': { arName: 'بيج', useAr: 'خلفية محايدة دافئة وبسيطة مناسبة للعروض ونماذج التصميم' },
  'lavender-screen': { arName: 'خزامى', useAr: 'ضوء ليلي مهدئ للأعصاب وللمساعدة على الاسترخاء قبل النوم' },
  'cyan-screen': { arName: 'سماوي ناصع', useAr: 'إضاءة حيوية عالية الطاقة ولمسات لونية جريئة للبث' },
  'maroon-screen': { arName: 'عنابي', useAr: 'ضوء أحمر عميق للغرف المظلمة والراحة البصرية في الإضاءة الخافتة' },
  'violet-screen': { arName: 'ليلكي', useAr: 'أجواء نيون نابضة بالحياة وإضاءة إبداعية لتصوير المنتجات المكتبية' },
};

if (!content.includes('ar: arName')) {
  // 1. Add COLOR_META_AR definition right above function buildColorCopy
  const metaCode = `export const COLOR_META_AR: Record<string, { arName: string; useAr: string }> = ${JSON.stringify(COLOR_META_AR, null, 2)};\n\n`;
  content = content.replace('function buildColorCopy(', `${metaCode}function buildColorCopy(`);

  // 2. Extract ar variables in buildColorCopy
  content = content.replace(
    '  const primaryUseRu = metaRu.useRu;',
    `  const primaryUseRu = metaRu.useRu;\n  const metaAr = COLOR_META_AR[colorId] || { arName: enName, useAr: primaryUseEn };\n  const arName = metaAr.arName;\n  const primaryUseAr = metaAr.useAr;`
  );

  // 3. Update names object
  content = content.replace(
    /ru: ruName,\n\s*\}/,
    `ru: ruName,\n      ar: arName,\n    }`
  );

  // 4. Append ar to content dictionary
  const arCopyTemplates = `      ar: {
        title: \`شاشة \${arName} – شاشة \${arName} كاملة وأداة إضاءة نقية للشاشات\`,
        metaDescription: \`أداة شاشة \${arName} بملء الشاشة عبر الإنترنت مجاناً. مثالية لـ: \${primaryUseAr}، فحص الشاشة وتحميل خلفيات 4K فائقة الدقة.\`,
        h1: \`شاشة \${arName} (أداة العرض بملء الشاشة)\`,
        intro: \`اعرض شاشة \${arName} نقية بالكامل (\${hex}) بأقصى سطوع على شاشة الكمبيوتر أو الجهاز اللوحي أو الهاتف الذكي. مثالية لـ \${primaryUseAr}، وفحص البكسلات، وخلفية رقمية هادئة تعمل مباشرة في المتصفح دون برامج.\`,
        useCasesTitle: \`استخدامات وتطبيقات شاشة \${arName}\`,
        useCases: [
          {
            title: "فحص الشاشة ومعايرة الألوان بدقة",
            desc: \`ملء الشاشة بلون \${arName} نقي (\${rgb}) يتيح لك فحص تجانس الإضاءة الخلفية، واكتشاف البكسلات الميتة أو العالقة، والتأكد من زوايا الرؤية دون تشويش.\`,
          },
          {
            title: \`استخدام متخصص لـ: \${primaryUseAr}\`,
            desc: \`يحول الضوء النقي المتجانس شاشتك إلى لوحة إضاءة قابلة للضبط أو خلفية نقية تمنع الانعكاسات المزعجة وتريح العينين.\`,
          },
          {
            title: "إضاءة محيطية وتصوير احترافي",
            desc: \`وفر إضاءة ناعمة ومتوازنة لمكالمات الفيديو، أو استخدم الشاشة كخلفية ملونة نظيفة لتصوير المنتجات والمقتنيات الصغيرة.\`,
          },
          {
            title: "تحميل خلفيات فائقة الجودة بدون ضغط",
            desc: \`قم بإنشاء وتحميل خلفيات بلون \${arName} نقي بدقة تتراوح من 1080p Full HD إلى 8K Ultra HD بصيغة PNG غير مضغوطة مباشرة من المتصفح.\`,
          },
        ],
        deepDiveHeadings: [
          {
            title: \`لماذا يفضل استخدام أداة الشاشة \${arName} عبر الإنترنت؟\`,
            paragraphs: [
              \`على عكس الصور الثابتة المحملة من الإنترنت التي قد تحتوي على تشويش ضغط JPEG أو تدرجات غير مقصودة، تولد أداتنا رمز اللون النقي في مساحة sRGB ذات 32 بت مباشرة في ذاكرة المتصفح، مما يضمن تجانساً مطلقاً من الحافة إلى الحافة.\`,
              \`بفضل دعم وضع ملء الشاشة HTML5 وتقنية منع قفل الشاشة (Screen Wake Lock API)، لن تنطفئ الشاشة أو تدخل في وضع السكون أثناء عملك.\`,
            ],
          },
          {
            title: "تحسين إضاءة مساحة العمل المكتبية",
            paragraphs: [
              \`عرض شاشة \${arName} على شاشة ثانوية يقلل التباين الحاد مع الغرفة المظلمة، مما يحمي العينين من الإجهاد البصري أثناء جلسات العمل الطويلة.\`,
              \`يمكنك أيضاً استخدام هاتفك أو جهازك اللوحي كمصدر إضاءة محمول ناعم لتصوير المنتجات ومقاطع الفيديو القصيرة.\`,
            ],
          },
          {
            title: "تحميل مجاني لخلفيات عالية الدقة",
            paragraphs: [
              \`إذا كنت بحاجة إلى هذا اللون كخلفية لسطح المكتب بدون اتصال بالإنترنت، يمكنك تحميله مجاناً بدقة تصل إلى 8K Ultra HD بصيغة PNG دون أي فقدان للجودة.\`,
            ],
          },
        ],
        faqs: [
          {
            q: \`ما هي أبرز استخدامات الشاشة \${arName}؟\`,
            a: \`تشمل أبرز الاستخدامات: \${primaryUseAr}، ومعايرة الشاشة، وتوفير إضاءة محيطية ناعمة، وفحص الشاشات الجديدة قبل الشراء.\`,
          },
          {
            q: \`ما هو رمز اللون الدقيق لهذه الشاشة؟\`,
            a: \`رمز اللون بنظام HEX هو \${hex}، وقيم RGB هي (\${rgb}).\`,
          },
          {
            q: \`هل ستنطفئ الشاشة تلقائياً أثناء الاستخدام؟\`,
            a: \`كلا. إذا كان متصفحك يدعم تقنية Screen Wake Lock API، فسيتم تعطيل وضع السكون وشاشة التوقف تلقائياً طوال فترة العرض.\`,
          },
          {
            q: \`هل يمكنني تحميل هذه الخلفية مجاناً بدقة 4K أو 8K؟\`,
            a: \`نعم! من قسم التحميل بالأسفل، اختر الدقة المطلوبة والصيغة المفضلة (PNG أو JPG أو WEBP) واحفظ الصورة بجودة كاملة.\`,
          },
        ],
      },`;

  const targetRuClose = `          {
            q: \`Можно ли бесплатно скачать этот фон в формате 4K или 8K?\`,
            a: \`Да! В блоке скачивания внизу выберите нужное разрешение и формат (PNG, JPG или WEBP) и сохраните файл без потери качества.\`,
          },
        ],
      },`;

  if (content.includes(targetRuClose)) {
    content = content.replace(targetRuClose, `${targetRuClose}\n${arCopyTemplates}`);
    fs.writeFileSync(colorsPath, content, 'utf-8');
    console.log('✓ src/content/colors.ts updated with Arabic content templates');
  } else {
    console.error('Target ru close string not found in colors.ts');
  }
}
