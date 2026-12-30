import { Language, LocalizedText } from './portfolioData';

export type SelectedWorkCategory =
  | 'all'
  | 'social-media-design'
  | 'copywriting'
  | 'video-production'
  | 'ai-content-reels';

export interface SelectedWorkMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface SelectedWorkItem {
  id: string;
  category: Exclude<SelectedWorkCategory, 'all'>;
  categoryLabel: LocalizedText;
  projectStatus: 'Personal Project' | 'Concept Project';
  projectStatusLabel: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  role: LocalizedText;
  toolsUsed: LocalizedText;
  platformNote: LocalizedText;
  media: SelectedWorkMediaItem[];
  arabicCaption?: string;
  englishCaptionSummary?: string;
  assetNote?: LocalizedText;
}

export const SELECTED_WORK_COPY = {
  index: {
    en: 'Selected Work',
    ar: 'أعمال مختارة',
  },
  title: {
    en: 'Attached visual designs, bilingual posts, and concept exercises.',
    ar: 'تصاميم بصرية مرفقة، ومنشورات تسويقية، ونماذج محتوى مختارة.',
  },
  lead: {
    en: 'Every image shown below is an original file attached to this portfolio. Independent practice and concept pieces are labeled clearly without invented clients, metrics, or testimonials.',
    ar: 'تُعرض جميع الملفات المرفقة أدناه كما هي دون تعديل. جرى توضيح كل عمل مستقل كمشروع شخصي أو مشروع تصوري دون إضافة عملاء أو نتائج أو أرقام مختلقة.',
  },
  filters: [
    {
      id: 'all' as SelectedWorkCategory,
      label: { en: 'All', ar: 'الكل' },
    },
    {
      id: 'social-media-design' as SelectedWorkCategory,
      label: { en: 'Social Media Design', ar: 'تصميم السوشيال ميديا' },
    },
    {
      id: 'copywriting' as SelectedWorkCategory,
      label: { en: 'Copywriting', ar: 'كتابة المحتوى' },
    },
    {
      id: 'video-production' as SelectedWorkCategory,
      label: { en: 'Video Production', ar: 'إنتاج الفيديو' },
    },
    {
      id: 'ai-content-reels' as SelectedWorkCategory,
      label: { en: 'AI Content & Reels', ar: 'محتوى الذكاء الاصطناعي والريلز' },
    },
  ],
  roleLabel: { en: 'My role', ar: 'الدور' },
  toolsLabel: { en: 'Tools used', ar: 'الأدوات المستخدمة' },
  platformLabel: { en: 'Format / channel', ar: 'الصيغة / المنصة' },
  viewLarger: { en: 'View project details', ar: 'عرض التفاصيل والحجم الكامل' },
  close: { en: 'Close', ar: 'إغلاق' },
  copyCaption: { en: 'Copy Arabic caption', ar: 'نسخ نص المنشور' },
  copied: { en: 'Copied', ar: 'تم النسخ' },
  captionHeading: { en: 'Attached post copy (Arabic)', ar: 'نص المنشور المرفق' },
  englishNoteHeading: { en: 'English summary', ar: 'ملخص بالإنجليزية' },
  slideLabel: {
    en: (current: number, total: number) => `Slide ${current} of ${total}`,
    ar: (current: number, total: number) => `الشريحة ${current} من ${total}`,
  },
  previousSlide: { en: 'Previous image', ar: 'الصورة السابقة' },
  nextSlide: { en: 'Next image', ar: 'الصورة التالية' },
  transparencyNote: {
    en: 'Independent concept or personal work. No client relationship, paid campaign, or performance metrics are claimed.',
    ar: 'عمل شخصي أو مشروع تصوري مستقل. لا يتضمن ادعاء عملاء أو حملات مدفوعة أو أرقام أداء منشورة.',
  },
  countLabel: {
    en: (count: number) => `${count} ${count === 1 ? 'project' : 'projects'}`,
    ar: (count: number) => `${count} ${count === 1 ? 'مشروع' : 'مشاريع'}`,
  },
  emptyVideo: {
    title: {
      en: 'No video files attached yet',
      ar: 'لم يتم إرفاق ملفات فيديو بعد',
    },
    body: {
      en: 'All 8 attached files in this update are static image assets (.jpg) and have been placed across the other categories. This tab is ready for playable MP4/WebM reels whenever video files are added.',
      ar: 'جميع الملفات الثمانية المرفقة هي صور ثابتة (.jpg) وتم توزيعها بالكامل على الأقسام الأخرى. هذا القسم جاهز لإضافة ملفات فيديو قابلة للتشغيل (MP4/WebM) فور إرفاقها.',
    },
  },
  ariaLabelFilters: {
    en: 'Filter selected work by category',
    ar: 'تصفية الأعمال المختارة حسب الفئة',
  },
  getMediaCountLabel: (count: number, lang: Language) =>
    lang === 'en'
      ? `${count} ${count === 1 ? 'image' : 'images'}`
      : `${count} ${count === 1 ? 'صورة' : 'صور'}`,
};

export const SELECTED_WORK_ITEMS: SelectedWorkItem[] = [
  {
    id: 'project-suncatcher-post',
    category: 'ai-content-reels',
    categoryLabel: {
      en: 'AI Content & Reels',
      ar: 'محتوى الذكاء الاصطناعي والريلز',
    },
    projectStatus: 'Concept Project',
    projectStatusLabel: { en: 'Concept Project', ar: 'مشروع تصوري' },
    title: {
      en: 'Project Suncatcher — Orbital AI News Post',
      ar: 'مشروع Suncatcher — منشور أخبار الذكاء الاصطناعي الفضائي',
    },
    shortDescription: {
      en: 'Arabic tech news post pairing a space-computing visual with a concise caption about Google testing TPU satellites and Gemma 4 in orbit.',
      ar: 'منشور تقني عربي يجمع بين تصميم بصري عن الحوسبة الفضائية ونص مختصر حول تجربة Google لتشغيل Gemma 4 في المدار.',
    },
    fullDescription: {
      en: 'An independent tech-news concept post framed in the style of a Thahabi IT Tech News update (dated 30 October 2026 on the artwork). Pairs high-contrast headline hierarchy with a clean orbital visual and an engaging closing question.',
      ar: 'مشروع تصوري مستقل مصمم بأسلوب نشرة أخبار التقنية لثهابي (بتاريخ 30 أكتوبر 2026 داخل التصميم)، يجمع بين تباين العناوين ووضوح الفكرة التقنية وسؤال ختامي للتفاعل.',
    },
    role: {
      en: 'Content writing, visual layout, and post structuring',
      ar: 'كتابة المحتوى، وتنسيق التصميم، وهيكلة المنشور',
    },
    toolsUsed: {
      en: 'Adobe Photoshop · AI-assisted content drafting',
      ar: 'أدوبي فوتوشوب · صياغة بمساعدة الذكاء الاصطناعي',
    },
    platformNote: {
      en: 'Square social post (1:1)',
      ar: 'منشور مربع لمنصات التواصل (1:1)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Suncatcher_post_01b302cf.jpg',
        alt: {
          en: 'Arabic social media graphic about Google Project Suncatcher running AI models in orbit above Earth.',
          ar: 'تصميم منشور عربي حول مشروع Project Suncatcher من Google لتشغيل نماذج الذكاء الاصطناعي في المدار.',
        },
        caption: {
          en: 'Main post graphic — Project Suncatcher',
          ar: 'التصميم الرئيسي — مشروع Project Suncatcher',
        },
      },
    ],
    arabicCaption: `هل تنتقل خوادم الذكاء الاصطناعي إلى الفضاء؟

تخطو Google خطوة جديدة نحو مستقبل الحوسبة الفضائية عبر مشروع Project Suncatcher، حيث أطلقت قمرًا صناعيًا تجريبيًا مزودًا بمعالجات TPU لاختبار تشغيل نماذج الذكاء الاصطناعي في المدار.

وقد نجحت التجربة الأولية في تشغيل نموذج Gemma 4 من الفضاء!

فهل تصبح مراكز البيانات الفضائية واقعًا في المستقبل؟

#Google #AI #Gemini #SpaceTechnology #الذكاء_الاصطناعي`,
    englishCaptionSummary:
      'Asks whether AI servers could move into space, highlighting Google’s experimental Project Suncatcher satellite equipped with TPU processors and noting an initial orbital test running Gemma 4, ending with an open question to readers.',
  },
  {
    id: 'ai-smart-kitchen-promo',
    category: 'ai-content-reels',
    categoryLabel: {
      en: 'AI Content & Reels',
      ar: 'محتوى الذكاء الاصطناعي والريلز',
    },
    projectStatus: 'Personal Project',
    projectStatusLabel: { en: 'Personal Project', ar: 'مشروع شخصي' },
    title: {
      en: 'AI Smart Kitchen — Mobile App Promo',
      ar: 'AI مطبخي الذكي — تصميم ترويجي لتطبيق',
    },
    shortDescription: {
      en: 'Promotional social design concept featuring a mobile app mockup, recipe photography, key feature points, and a download CTA.',
      ar: 'تصميم ترويجي مستقل لتطبيق وصفات ذكي يعرض واجهة هاتف وصور أطباق ونقاط مزايا ودعوة واضحة لتحميل التطبيق.',
    },
    fullDescription: {
      en: 'A personal promotional poster concept illustrating an AI-powered recipe assistant app (“مطبخي الذكي AI”). Organizes product mockup, appetizing food composition, benefit highlights, and App Store / Google Play badges into a clear vertical hierarchy.',
      ar: 'عمل شخصي تصوري لإعلان تطبيق طبخ ذكي يعرض نموذج واجهة التطبيق مع تكوين بصري للأطباق، ومزايا مختصرة، وزر دعوة للتحميل بصورة منظمة.',
    },
    role: {
      en: 'Visual design, composition, and promotional headline layout',
      ar: 'التصميم البصري، وتكوين المشهد، وتنسيق العنوان الإعلاني',
    },
    toolsUsed: {
      en: 'Adobe Photoshop · AI-assisted visual concepting',
      ar: 'أدوبي فوتوشوب · إعداد التصور بمساعدة الذكاء الاصطناعي',
    },
    platformNote: {
      en: 'Vertical social ad (4:5)',
      ar: 'إعلان عمودي لمنصات التواصل (4:5)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/__________________221448a8.jpg',
        alt: {
          en: 'Promotional Arabic social design for an AI Smart Kitchen mobile app showing a smartphone UI and healthy meals.',
          ar: 'تصميم ترويجي عربي لتطبيق مطبخي الذكي بالذكاء الاصطناعي يظهر شاشة الهاتف مع أطباق طعام صحية.',
        },
        caption: {
          en: 'Promotional app poster — AI Smart Kitchen concept',
          ar: 'بوستر ترويجي — نموذج تطبيق مطبخي الذكي',
        },
      },
    ],
  },
  {
    id: 'erp-linkedin-post',
    category: 'copywriting',
    categoryLabel: {
      en: 'Copywriting',
      ar: 'كتابة المحتوى',
    },
    projectStatus: 'Concept Project',
    projectStatusLabel: { en: 'Concept Project', ar: 'مشروع تصوري' },
    title: {
      en: 'ERP Business Platform — LinkedIn Post & Copy',
      ar: 'منشور نظام ERP — كتابة وتصميم للينكدإن',
    },
    shortDescription: {
      en: 'B2B Arabic copywriting and visual diagram connecting sales, inventory, accounting, and HR into a single ERP message with a demo CTA.',
      ar: 'نص تسويقي عربي ومخطط مبسط يوضح ربط المبيعات والمخزون والحسابات والموارد البشرية في منصة ERP واحدة مع دعوة لحجز عرض.',
    },
    fullDescription: {
      en: 'A B2B LinkedIn post concept created to present complex ERP functionality in direct, approachable Arabic. Pairs a concise problem-solution narrative with a clean hub-and-spoke graphic leading straight to the demo request call to action.',
      ar: 'مشروع تصوري موجّه لقطاع الأعمال على لينكدإن لتبسيط فكرة نظام ERP عبر رسالة واضحة ومخطط يربط الأقسام الأساسية وينتهي بدعوة مباشرة لحجز عرض توضيحي.',
    },
    role: {
      en: 'Copywriting, messaging structure, and graphic layout',
      ar: 'كتابة المحتوى، وهيكلة الرسالة، وتصميم المخطط البصري',
    },
    toolsUsed: {
      en: 'Adobe Photoshop · Social media copywriting',
      ar: 'أدوبي فوتوشوب · كتابة محتوى التواصل الاجتماعي',
    },
    platformNote: {
      en: 'LinkedIn square post (1:1)',
      ar: 'منشور لينكدإن مربع (1:1)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/LinkedIn_post_08635542.jpg',
        alt: {
          en: 'Deep navy and teal Arabic LinkedIn diagram explaining an ERP system connecting HR, accounting, inventory, and sales.',
          ar: 'تصميم عربي للينكدإن باللونين الكحلي والتركوازي يوضح ربط الموارد البشرية والحسابات والمخزون والمبيعات في نظام ERP.',
        },
        caption: {
          en: 'Main graphic — ERP LinkedIn post concept',
          ar: 'التصميم الرئيسي — منشور ERP للينكدإن',
        },
      },
    ],
    arabicCaption: `خلّ إدارة أعمالك أسهل وأذكى!

مع نظام ERP، اجمع المبيعات والمخزون والحسابات والموارد البشرية في منصة واحدة، وتابع عمليات منشأتك بوضوح وكفاءة أكبر.

سواء كانت منشأتك صغيرة أو متوسطة، حان الوقت لتنظيم أعمالك والاستعداد للنمو.

تواصل معنا الآن واحجز عرضًا توضيحيًا لاكتشاف كيف يدعم نظام ERP نجاح منشأتك.`,
    englishCaptionSummary:
      'Positions an ERP platform as one connected workspace uniting sales, inventory, accounting, and HR for small and medium businesses, ending with a clear call to book a demo.',
  },
  {
    id: 'ai-opportunity-or-challenge',
    category: 'copywriting',
    categoryLabel: {
      en: 'Copywriting',
      ar: 'كتابة المحتوى',
    },
    projectStatus: 'Concept Project',
    projectStatusLabel: { en: 'Concept Project', ar: 'مشروع تصوري' },
    title: {
      en: 'AI: Opportunity or Challenge? — Editorial Copy',
      ar: 'الذكاء الاصطناعي: فرصة أم تحدٍ؟ — محتوى تحريري',
    },
    shortDescription: {
      en: 'Balanced Arabic educational copy and three-column infographic summarizing AI benefits, risks, and societal impact.',
      ar: 'نص توعوي متوازن وتصميم معلوماتي من ثلاثة أعمدة يلخّص فوائد الذكاء الاصطناعي وتحدياته وتأثيره على المجتمع.',
    },
    fullDescription: {
      en: 'An educational social media concept framed for Thahabi IT. Breaks a broad topic into three scannable pillars—benefits, challenges, and societal impact—paired with a thoughtful closing line on responsible AI adoption.',
      ar: 'نموذج محتوى توعوي منسوب كمشروع تصوري لثهابي لتكنولوجيا المعلومات، يقسم الموضوع إلى ثلاثة محاور واضحة: الفوائد، والتحديات، والأثر المجتمعي، ويختم بعبارة تلخص أهمية الاستخدام الواعي.',
    },
    role: {
      en: 'Research framing, copywriting, and infographic layout',
      ar: 'صياغة الفكرة، وكتابة النص، وتصميم الإنفوجرافيك',
    },
    toolsUsed: {
      en: 'Adobe Photoshop · Social media copywriting',
      ar: 'أدوبي فوتوشوب · كتابة محتوى التواصل الاجتماعي',
    },
    platformNote: {
      en: 'Square educational infographic (1:1)',
      ar: 'إنفوجرافيك توعوي مربع (1:1)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Thahabi_AI_post_accb4da7.jpg',
        alt: {
          en: 'Three-column Arabic infographic titled AI: Opportunity for the Future or Challenge for Society?',
          ar: 'تصميم إنفوجرافيك عربي من ثلاثة أعمدة بعنوان: الذكاء الاصطناعي: فرصة للمستقبل أم تحدٍ للمجتمع؟',
        },
        caption: {
          en: 'Infographic graphic — AI benefits, challenges, and impact',
          ar: 'تصميم الإنفوجرافيك — فوائد وتحديات وأثر الذكاء الاصطناعي',
        },
      },
    ],
    arabicCaption: `الذكاء الاصطناعي: فرصة للمستقبل أم تحدٍ للمجتمع؟

أصبح الذكاء الاصطناعي جزءًا من حياتنا، وغيّر طريقة عملنا وتعلّمنا وتواصلنا.

أبرز فوائده:
- زيادة الإنتاجية وتوفير الوقت.
- تسهيل التعليم والوصول إلى المعرفة.
- دعم الابتكار وتحسين الخدمات.
- المساعدة في تحليل البيانات واتخاذ القرارات.

أبرز تحدياته:
- مخاطر انتهاك الخصوصية.
- انتشار المعلومات المضللة.
- التأثير على بعض الوظائف.
- الاعتماد المفرط على التقنية.

تأثيره على المجتمع: يفتح آفاقًا جديدة للعمل والتطور، لكنه يتطلب الوعي والتأهيل والاستخدام المسؤول.

المستقبل ليس للذكاء الاصطناعي وحده، بل لمن يعرف كيف يستخدمه بذكاء!

ثهابي لتكنولوجيا المعلومات | نحو مستقبل رقمي أفضل.

#الذكاء_الاصطناعي #AI #التحول_الرقمي #ثهابي #التكنولوجيا`,
    englishCaptionSummary:
      'A structured Arabic overview weighing four benefits of AI (productivity, learning, innovation, data analysis) against four challenges (privacy, misinformation, job shifts, over-reliance), closing on responsible, skilled adoption.',
  },
  {
    id: 'water-conservation-campaign',
    category: 'social-media-design',
    categoryLabel: {
      en: 'Social Media Design',
      ar: 'تصميم السوشيال ميديا',
    },
    projectStatus: 'Concept Project',
    projectStatusLabel: { en: 'Concept Project', ar: 'مشروع تصوري' },
    title: {
      en: 'Water Conservation Awareness Series',
      ar: 'حملة توعوية لترشيد استهلاك المياه',
    },
    shortDescription: {
      en: 'Two attached Arabic awareness slides combining a practical water-saving tips post with a closing call-to-action frame (3/3).',
      ar: 'شريحتان مرفقتان ضمن مبادرة توعوية لترشيد المياه: تصميم النصائح العملية الرئيسية والشريحة الختامية (3/3).',
    },
    fullDescription: {
      en: 'An awareness concept pairing clean aqua-and-navy visual framing with everyday conservation habits. Both attached slides are viewable inside this project detail view: the primary message slide and the closing slide labeled 3/3.',
      ar: 'مشروع توعوي تصوري يجمع بين هدوء الألوان المائية والكحلية ووضوح الرسائل اليومية لترشيد الماء. يضم هذا المشروع الملفين المرفقين: المنشور الرئيسي والشريحة الختامية رقم (3/3).',
    },
    role: {
      en: 'Visual design, Arabic typography, and carousel pacing',
      ar: 'التصميم البصري، وتنسيق الخطوط العربية، وتنظيم تسلسل الشرائح',
    },
    toolsUsed: {
      en: 'Adobe Photoshop',
      ar: 'أدوبي فوتوشوب',
    },
    platformNote: {
      en: 'Vertical awareness carousel (4:5 · 2 attached slides)',
      ar: 'كاروسيل توعوي عمودي (4:5 · شريحتان مرفقتان)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Water_awareness_post_85f4f738.jpg',
        alt: {
          en: 'Arabic water conservation post titled Every Drop Makes a Difference with three practical saving tips.',
          ar: 'تصميم منشور عربي لترشيد المياه بعنوان: كل قطرة تصنع فرقاً مع ثلاث نصائح عملية.',
        },
        caption: {
          en: 'Main awareness slide — “Every Drop Makes a Difference”',
          ar: 'الشريحة الرئيسية — «كل قطرة تصنع فرقاً»',
        },
      },
      {
        type: 'image',
        src: '/assets/aistudio/Closing_41e4905d.jpg',
        alt: {
          en: 'Closing slide 3/3 of the Arabic water awareness series featuring a waterfall photo and the headline Change Starts With You.',
          ar: 'الشريحة الختامية 3/3 من حملة ترشيد المياه مع صورة شلال وعنوان: التغيير يبدأ بك.',
        },
        caption: {
          en: 'Closing slide (3/3) — “Change Starts With You”',
          ar: 'الشريحة الختامية (3/3) — «التغيير يبدأ بك»',
        },
      },
    ],
    assetNote: {
      en: 'Note: Two slides were attached (main tips slide and closing slide 3/3). Any intermediate slide is not shown here.',
      ar: 'ملاحظة: أُرفقت شريحتان من السلسلة (الشريحة الرئيسية والشريحة الختامية 3/3).',
    },
  },
  {
    id: 'fusion-ignition-carousel',
    category: 'social-media-design',
    categoryLabel: {
      en: 'Social Media Design',
      ar: 'تصميم السوشيال ميديا',
    },
    projectStatus: 'Concept Project',
    projectStatusLabel: { en: 'Concept Project', ar: 'مشروع تصوري' },
    title: {
      en: 'Fusion Ignition — Tech News Slide (2/5)',
      ar: 'خطوة نحو طاقة الاندماج — شريحة أخبار تقنية (2/5)',
    },
    shortDescription: {
      en: 'High-contrast Arabic science news carousel slide (2/5) explaining a fusion ignition milestone clearly with balanced text hierarchy.',
      ar: 'شريحة كاروسيل علمية (2/5) عالية التباين تعرض خبر تجربة الاندماج النووي بأسلوب واضح وسهل القراءة.',
    },
    fullDescription: {
      en: 'A single attached slide (labeled 2/5) from a conceptual Arabic tech news carousel styled for Thahabi IT. Demonstrates legible white typography over a dark visual backdrop with a subtle callout card distinguishing target energy from net electricity.',
      ar: 'شريحة مفردة مرفقة (2/5) ضمن تصور كاروسيل لأخبار التقنية، توضح تنسيق النصوص العربية البيضاء فوق خلفية داكنة مع إبراز المعلومة الأساسية بوضوح ودقة علمية.',
    },
    role: {
      en: 'Editorial layout, visual hierarchy, and Arabic typesetting',
      ar: 'تصميم القالب، وتنظيم التسلسل البصري، وتنضيد النص العربي',
    },
    toolsUsed: {
      en: 'Adobe Photoshop',
      ar: 'أدوبي فوتوشوب',
    },
    platformNote: {
      en: 'Square carousel slide (1:1 · slide 2/5 attached)',
      ar: 'شريحة كاروسيل مربعة (1:1 · الشريحة 2/5 فقط)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Fusion_ignition_25_c40bd513.jpg',
        alt: {
          en: 'Dark blue Arabic tech news slide 2/5 titled A Step Toward Fusion Energy with laser ignition visuals.',
          ar: 'شريحة أخبار تقنية عربية داكنة 2/5 بعنوان: خطوة نحو طاقة الاندماج مع مؤثرات ضوئية.',
        },
        caption: {
          en: 'Slide 2/5 — Fusion Ignition tech news concept',
          ar: 'الشريحة 2/5 — نموذج خبر تقني عن طاقة الاندماج',
        },
      },
    ],
    assetNote: {
      en: 'Only slide 2/5 was attached for this carousel concept.',
      ar: 'تم إرفاق الشريحة رقم 2/5 فقط من هذا الكاروسيل.',
    },
  },
  {
    id: 'al-ghazaltein-tea-ad',
    category: 'social-media-design',
    categoryLabel: {
      en: 'Social Media Design',
      ar: 'تصميم السوشيال ميديا',
    },
    projectStatus: 'Personal Project',
    projectStatusLabel: { en: 'Personal Project', ar: 'مشروع شخصي' },
    title: {
      en: 'Al-Ghazaltein Tea — Product Ad Design',
      ar: 'شاي الغزالتين — تصميم إعلاني لمنتج',
    },
    shortDescription: {
      en: 'Warm commercial social media graphic featuring product packaging, tea glass lighting, arched framing, and Arabic ad copy.',
      ar: 'تصميم إعلاني دافئ يجمع بين عبوة المنتج وكأس الشاي وإطار زخرفي بسيط وعنوان ترويجي عربي.',
    },
    fullDescription: {
      en: 'An independent practice advertisement exploring warm emerald-and-gold studio contrast, lighting around glassware, and balanced Arabic display typography. Created solely as a portfolio exercise without commercial affiliation.',
      ar: 'تمرين تصميم شخصي مستقل يستكشف التباين الدافئ بين الأخضر الداكن والذهبي وإضاءة الزجاج وتنسيق الخط العربي الترويجي، أُعد لأغراض العرض فقط دون أي ارتباط تجاري.',
    },
    role: {
      en: 'Visual compositing, lighting mood, and ad layout',
      ar: 'التركيب البصري، ومزاج الإضاءة، وتنسيق الإعلان',
    },
    toolsUsed: {
      en: 'Adobe Photoshop',
      ar: 'أدوبي فوتوشوب',
    },
    platformNote: {
      en: 'Square product advertisement (1:1)',
      ar: 'تصميم إعلاني مربع (1:1)',
    },
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/____________________________eb80fda4.jpg',
        alt: {
          en: 'Warm emerald and gold Arabic product advertisement design for Al-Ghazaltein Tea featuring a steaming tea glass and packaging.',
          ar: 'تصميم إعلاني عربي دافئ باللونين الأخضر الداكن والذهبي لشاي الغزالتين مع كوب شاي ساخن وعبوة المنتج.',
        },
        caption: {
          en: 'Product ad concept — Al-Ghazaltein Tea (Personal Project)',
          ar: 'تصميم إعلاني مستقل — شاي الغزالتين (مشروع شخصي)',
        },
      },
    ],
  },
];
