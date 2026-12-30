export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory =
  | 'all'
  | 'social-posts'
  | 'bilingual-copy'
  | 'video-concepts'
  | 'visual-design';

export interface VideoBeat {
  time: string;
  visual: LocalizedText;
  audio: LocalizedText;
}

export interface CopyPair {
  context: LocalizedText;
  en: string;
  ar: string;
}

export interface CalendarRow {
  day: LocalizedText;
  pillar: LocalizedText;
  format: LocalizedText;
  objective: LocalizedText;
}

export interface PortfolioProject {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  sampleLabel: LocalizedText;
  format: LocalizedText;
  platform: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  brief: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
  image?: string;
  imageAlt: LocalizedText;
  imageCaption: LocalizedText;
  visualVariant: 'photo' | 'typography-matrix' | 'workflow-diagram';
  featured?: boolean;
  sampleCaption: LocalizedText;
  hashtags: {
    en: string;
    ar: string;
  };
  videoBeats?: VideoBeat[];
  copyPairs?: CopyPair[];
  calendarRows?: CalendarRow[];
  placeholders: {
    realImage: LocalizedText;
    accountLink: LocalizedText;
    verifiedOutcome: LocalizedText;
  };
}

export interface SkillItem {
  id: string;
  index: string;
  name: LocalizedText;
  level: LocalizedText;
  group: 'creative' | 'content' | 'technical';
  description: LocalizedText;
  relevance: LocalizedText;
}

export interface ContactDetails {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  instagram: string;
  portfolioLink: string;
  university: string;
  graduationYear: string;
}

export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  email: 'm.elfatihmousa@gmail.com',
  phone: '',
  location: '',
  linkedin: '',
  instagram: '',
  portfolioLink: '',
  university: '',
  graduationYear: '',
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_editorial_desk_1798642354485.jpg',
  alt: {
    en: 'Editorial overhead view of a minimalist creative workspace on warm sand stone with a deep navy sketchbook, teal ceramic tray, and laptop.',
    ar: 'لقطة تحريرية لمكتب إبداعي بسيط على سطح حجري بلون رملي دافئ مع دفتر تخطيط كحلي وصينية سيراميك تركوازية وحاسوب محمول.',
  },
  caption: {
    en: 'Editorial workspace visual · Sample concept direction',
    ar: 'صورة تحريرية لمساحة العمل · تصور بصري تجريبي',
  },
};

export const UI_COPY = {
  brand: {
    en: 'Mohamed Elfatih',
    ar: 'محمد الفاتح',
  },
  fullName: {
    en: 'Mohamed Elfatih Mousa Abdo',
    ar: 'محمد الفاتح موسى عبده',
  },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About', ar: 'عني' },
    skills: { en: 'Skills', ar: 'المهارات' },
    portfolio: { en: 'Portfolio', ar: 'الأعمال' },
    contact: { en: 'Contact', ar: 'تواصل' },
  },
  langToggle: {
    en: 'العربية',
    ar: 'English',
  },
  seo: {
    title: {
      en: 'Mohamed Elfatih Mousa Abdo — Social Media Portfolio',
      ar: 'محمد الفاتح موسى عبده — ملف أعمال التواصل الاجتماعي',
    },
    description: {
      en: 'Bilingual portfolio of Mohamed Elfatih Mousa Abdo, showcasing social media content, visual design, copywriting and short-form video concepts.',
      ar: 'ملف أعمال ثنائي اللغة لمحمد الفاتح موسى عبده، خريج تقنية المعلومات المتقدم لوظيفة أخصائي تواصل اجتماعي مبتدئ في ذهبي.',
    },
  },
  hero: {
    kicker: {
      en: 'Application Portfolio · Junior Social Media Specialist · Thahabi',
      ar: 'ملف التقديم · أخصائي تواصل اجتماعي مبتدئ · ذهبي',
    },
    headline: {
      en: 'Visual clarity, thoughtful bilingual copy, and IT-grounded content planning.',
      ar: 'وضوح بصري، وكتابة تسويقية ثنائية اللغة، وتخطيط محتوى مبني على خلفية تقنية.',
    },
    lead: {
      en: 'I am Mohamed Elfatih Mousa Abdo, an entry-level Information Technology graduate combining advanced Adobe Photoshop craft, intermediate UX thinking, and short-form video planning to support Thahabi’s social presence.',
      ar: 'أنا محمد الفاتح موسى عبده، خريج تقنية معلومات مبتدئ أجمع بين إتقان متقدم لبرنامج فوتوشوب، وفهم متوسط لتجربة المستخدم، وتخطيط الفيديو القصير لدعم حضور ذهبي على منصات التواصل.',
    },
    primaryCta: {
      en: 'Get in touch for Thahabi',
      ar: 'تواصل بخصوص فرصة ذهبي',
    },
    secondaryCta: {
      en: 'Explore sample work',
      ar: 'استعرض النماذج التجريبية',
    },
    facts: [
      {
        label: { en: 'Academic degree', ar: 'المؤهل الأكاديمي' },
        value: { en: 'B.Sc. Information Technology', ar: 'بكالوريوس تقنية المعلومات' },
      },
      {
        label: { en: 'Visual craft', ar: 'التصميم البصري' },
        value: { en: 'Photoshop · Advanced', ar: 'فوتوشوب · متقدم' },
      },
      {
        label: { en: 'Structure & flow', ar: 'التخطيط والتجربة' },
        value: { en: 'UX Design · Intermediate', ar: 'تجربة المستخدم · متوسط' },
      },
      {
        label: { en: 'Working languages', ar: 'لغات العمل' },
        value: { en: 'Arabic & English', ar: 'العربية والإنجليزية' },
      },
    ],
  },
  about: {
    index: { en: '01. About', ar: '٠١. نبذة عني' },
    title: {
      en: 'Structured thinking from IT, shaped for modern social storytelling.',
      ar: 'تفكير منظم من تقنية المعلومات، موجه لصناعة محتوى رقمي معاصر.',
    },
    paragraphs: [
      {
        en: 'Graduating with a Bachelor’s degree in Information Technology gave me a disciplined way to solve problems: break goals into clear steps, care about structure, and learn tools quickly. Over time, my strongest interest grew at the intersection of visual design, audience clarity, and digital publishing.',
        ar: 'منحني الحصول على بكالوريوس تقنية المعلومات أسلوباً منظماً في حل المشكلات: تقسيم الأهداف إلى خطوات واضحة، والاهتمام بالبنية، وسرعة تعلم الأدوات. ومع الوقت، تركز اهتمامي في المساحة التي تجمع بين التصميم البصري، ووضوح الرسالة، والنشر الرقمي.',
      },
      {
        en: 'I am applying for the Junior Social Media Specialist role at Thahabi to contribute practical execution from day one—designing clean assets in Photoshop, drafting adaptable Arabic and English captions, planning short-form video hooks, and using AI tools responsibly to speed up research while keeping human judgment in control.',
        ar: 'أتقدم لوظيفة أخصائي تواصل اجتماعي مبتدئ في ذهبي للمساهمة بعمل تنفيذي واضح منذ اليوم الأول؛ من خلال تصميم منشورات متناسقة عبر فوتوشوب، وصياغة نصوص عربية وإنجليزية مرنة، وتخطيط أفكار الفيديو القصير، وتوظيف أدوات الذكاء الاصطناعي بوعي لتسريع البحث مع الحفاظ على المراجعة البشرية.',
      },
      {
        en: 'Transparency note: This portfolio intentionally excludes invented employers, client logos, testimonials, or performance claims. Every creative sample below is labeled as a concept exercise with clear placeholders ready for verified project links and real outcomes.',
        ar: 'ملاحظة شفافية: يخلو هذا الملف عمداً من أي جهات عمل أو عملاء أو شهادات أو أرقام أداء مختلقة. جميع الأعمال المعروضة أدناه موضحة كنماذج تجريبية مع خانات مخصصة لإضافة المشاريع الحقيقية والروابط والنتائج الموثقة لاحقاً.',
      },
    ],
    educationTitle: { en: 'Education & Profile', ar: 'التعليم والبيانات الأساسية' },
    degreeLabel: { en: 'Degree', ar: 'الدرجة العلمية' },
    degreeValue: { en: 'Bachelor’s in Information Technology', ar: 'بكالوريوس في تقنية المعلومات' },
    universityLabel: { en: 'Institution', ar: 'الجامعة / المؤسسة' },
    universityPlaceholder: {
      en: 'Add university name (editable in Contact panel)',
      ar: 'أضف اسم الجامعة (قابل للتعديل من قسم التواصل)',
    },
    yearLabel: { en: 'Graduation year', ar: 'سنة التخرج' },
    yearPlaceholder: {
      en: 'Add year',
      ar: 'أضف السنة',
    },
    targetRoleLabel: { en: 'Target role', ar: 'الدور المستهدف' },
    targetRoleValue: {
      en: 'Junior Social Media Specialist · Thahabi',
      ar: 'أخصائي تواصل اجتماعي مبتدئ · ذهبي',
    },
    portraitLabel: { en: 'Portrait placeholder', ar: 'مكان الصورة الشخصية' },
    portraitAction: { en: 'Upload headshot preview', ar: 'رفع معاينة صورة شخصية' },
    portraitChange: { en: 'Change photo', ar: 'تغيير الصورة' },
    portraitRemove: { en: 'Remove', ar: 'إزالة' },
    portraitNote: {
      en: 'Stored locally in this browser only.',
      ar: 'تُحفظ محلياً في هذا المتصفح فقط.',
    },
  },
  skills: {
    index: { en: '02. Skills', ar: '٠٢. المهارات' },
    title: {
      en: 'Practical capabilities aligned with day-to-day social media work.',
      ar: 'مهارات عملية متوافقة مع متطلبات العمل اليومي على منصات التواصل.',
    },
    lead: {
      en: 'Honest proficiency descriptions focused on what I can execute, draft, and support—without inflated scores or percentage bars.',
      ar: 'وصف صادق لمستوى الإتقان يركز على ما أستطيع تنفيذه وصياغته ودعمه عملياً، دون نسب مئوية مبالغ فيها.',
    },
    groups: {
      creative: { en: 'Visual & Video', ar: 'التصميم والفيديو' },
      content: { en: 'Content & Strategy', ar: 'المحتوى والتخطيط' },
      technical: { en: 'UX & Web Foundations', ar: 'تجربة المستخدم والويب' },
    },
    relevancePrefix: { en: 'For Thahabi:', ar: 'الأهمية لذهبي:' },
  },
  portfolio: {
    index: { en: '03. Sample Portfolio', ar: '٠٣. نماذج الأعمال التجريبية' },
    title: {
      en: 'Concept exercises demonstrating craft, structure, and bilingual voice.',
      ar: 'نماذج تجريبية توضح الحس البصري، والتنظيم، والصياغة ثنائية اللغة.',
    },
    disclaimer: {
      en: 'All pieces in this gallery are clearly labeled sample concepts prepared for job application review. Replaceable slots are included inside each project for real project imagery, live account links, and verified outcomes.',
      ar: 'جميع الأعمال في هذا المعرض هي نماذج تجريبية مُعدة لغرض التقديم الوظيفي. يتضمن كل مشروع خانات واضحة لاستبدال الصور الفعلية وروابط الحسابات والنتائج الموثقة لاحقاً.',
    },
    filters: [
      { id: 'all' as ProjectCategory, label: { en: 'All work', ar: 'الكل' } },
      { id: 'social-posts' as ProjectCategory, label: { en: 'Social posts', ar: 'منشورات اجتماعية' } },
      { id: 'bilingual-copy' as ProjectCategory, label: { en: 'Bilingual copy', ar: 'كتابة ثنائية اللغة' } },
      { id: 'video-concepts' as ProjectCategory, label: { en: 'Video concepts', ar: 'أفكار فيديو' } },
      { id: 'visual-design' as ProjectCategory, label: { en: 'Visual design', ar: 'تصميم بصري' } },
    ],
    openProject: { en: 'Inspect sample', ar: 'عرض التفاصيل' },
    countLabel: {
      en: (count: number) => `${count} sample ${count === 1 ? 'concept' : 'concepts'}`,
      ar: (count: number) => `${count} ${count === 1 ? 'نموذج تجريبي' : 'نماذج تجريبية'}`,
    },
  },
  modal: {
    close: { en: 'Close', ar: 'إغلاق' },
    briefHeading: { en: 'Concept brief', ar: 'فكرة النموذج' },
    deliverablesHeading: { en: 'Included elements', ar: 'العناصر المتضمنة' },
    captionHeading: { en: 'Sample bilingual caption', ar: 'نموذج نص المنشور ثنائي اللغة' },
    copyCaption: { en: 'Copy text', ar: 'نسخ النص' },
    copied: { en: 'Copied', ar: 'تم النسخ' },
    viewEn: { en: 'English', ar: 'الإنجليزية' },
    viewAr: { en: 'Arabic', ar: 'العربية' },
    viewBoth: { en: 'Both', ar: 'كلاهما' },
    hashtagsLabel: { en: 'Suggested tags', ar: 'الوسوم المقترحة' },
    videoSheetHeading: { en: 'Storyboard & beat sheet', ar: 'مخطط المشاهد والتوقيت' },
    timeCol: { en: 'Time', ar: 'الوقت' },
    visualCol: { en: 'Visual frame', ar: 'المشهد البصري' },
    audioCol: { en: 'Audio / text overlay', ar: 'الصوت / النص على الشاشة' },
    copyMatrixHeading: { en: 'Side-by-side copy adaptations', ar: 'أمثلة التكييف اللغوي' },
    calendarHeading: { en: 'Sample 7-day content rhythm', ar: 'نموذج إيقاع المحتوى الأسبوعي' },
    dayCol: { en: 'Day', ar: 'اليوم' },
    pillarCol: { en: 'Pillar', ar: 'المحور' },
    formatCol: { en: 'Format', ar: 'الصيغة' },
    goalCol: { en: 'Purpose', ar: 'الهدف' },
    placeholdersHeading: {
      en: 'Placeholders for verified assets & outcomes',
      ar: 'خانات مخصصة للأصول والنتائج الموثقة',
    },
    realImageLabel: { en: 'Real project image', ar: 'صورة المشروع الحقيقية' },
    accountLinkLabel: { en: 'Account / live link', ar: 'رابط الحساب أو المنشور' },
    outcomeLabel: { en: 'Verified outcome', ar: 'النتيجة الموثقة' },
  },
  contact: {
    index: { en: '04. Contact', ar: '٠٤. التواصل' },
    title: {
      en: 'Ready to discuss the Junior Social Media Specialist role at Thahabi.',
      ar: 'مستعد لمناقشة فرصة أخصائي التواصل الاجتماعي المبتدئ في ذهبي.',
    },
    lead: {
      en: 'Reach out to request full editable design files, discuss a practical trial task, or schedule an introductory interview. Placeholder contact entries below can be edited directly in this browser.',
      ar: 'يسعدني تواصلك لطلب ملفات التصميم القابلة للتعديل، أو مناقشة مهمة عملية تجريبية، أو تنسيق مقابلة تعريفية. يمكن تعديل بيانات التواصل أدناه مباشرة من هذا المتصفح.',
    },
    editBtn: { en: 'Edit details', ar: 'تعديل البيانات' },
    saveBtn: { en: 'Save details', ar: 'حفظ البيانات' },
    cancelBtn: { en: 'Cancel', ar: 'إلغاء' },
    resetBtn: { en: 'Reset placeholders', ar: 'إعادة الضبط' },
    savedNotice: {
      en: 'Updated locally in this browser.',
      ar: 'تم الحفظ محلياً في هذا المتصفح.',
    },
    labels: {
      email: { en: 'Email', ar: 'البريد الإلكتروني' },
      phone: { en: 'Phone / WhatsApp', ar: 'الهاتف / واتساب' },
      location: { en: 'Location', ar: 'الموقع' },
      linkedin: { en: 'LinkedIn', ar: 'لينكدإن' },
      instagram: { en: 'Instagram / TikTok', ar: 'إنستغرام / تيك توك' },
      portfolioLink: { en: 'CV / Drive folder', ar: 'السيرة الذاتية / ملف الأعمال' },
      university: { en: 'University (IT degree)', ar: 'الجامعة (بكالوريوس IT)' },
      graduationYear: { en: 'Graduation year', ar: 'سنة التخرج' },
    },
    placeholderValues: {
      phone: { en: '[Add phone number]', ar: '[أضف رقم الهاتف]' },
      location: { en: '[Add city & country]', ar: '[أضف المدينة والدولة]' },
      linkedin: { en: '[Add LinkedIn profile URL]', ar: '[أضف رابط حساب لينكدإن]' },
      instagram: { en: '[Add social handle or URL]', ar: '[أضف اسم الحساب أو الرابط]' },
      portfolioLink: { en: '[Add CV or portfolio PDF URL]', ar: '[أضف رابط السيرة الذاتية أو الملف]' },
    },
    composerHeading: { en: 'Draft an inquiry email', ar: 'تجهيز رسالة تواصل' },
    composerSub: {
      en: 'Composes a pre-filled email draft using your mail app or copies the message to your clipboard.',
      ar: 'يفتح مسودة رسالة جاهزة في تطبيق البريد لديك أو ينسخ النص إلى الحافظة.',
    },
    senderName: { en: 'Your name', ar: 'الاسم' },
    senderOrg: { en: 'Company / team', ar: 'الجهة / الفريق' },
    messageLabel: { en: 'Message', ar: 'الرسالة' },
    messageDefault: {
      en: 'Hello Mohamed, we reviewed your application portfolio for the Junior Social Media Specialist role at Thahabi and would like to connect regarding next steps.',
      ar: 'مرحباً محمد، اطّلعنا على ملف أعمالك المقدم لوظيفة أخصائي تواصل اجتماعي مبتدئ في ذهبي ونود التواصل معك بخصوص الخطوات القادمة.',
    },
    openMailBtn: { en: 'Open email draft', ar: 'فتح مسودة البريد' },
    copyMsgBtn: { en: 'Copy message', ar: 'نسخ الرسالة' },
    msgCopied: { en: 'Message copied to clipboard', ar: 'تم نسخ الرسالة' },
  },
  footer: {
    note: {
      en: 'Sample concept portfolio · No fabricated employers, clients, testimonials, or metrics.',
      ar: 'ملف نماذج تجريبية · خالٍ من أي جهات عمل أو عملاء أو شهادات أو أرقام أداء مختلقة.',
    },
    backToTop: { en: 'Back to top', ar: 'العودة للأعلى' },
  },
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'photoshop',
    index: '01',
    name: { en: 'Adobe Photoshop', ar: 'أدوبي فوتوشوب' },
    level: { en: 'Advanced', ar: 'متقدم' },
    group: 'creative',
    description: {
      en: 'Layer compositing, clean cutouts, color grading, retouching, typographic social layouts, and multi-format export (1:1, 4:5, 9:16).',
      ar: 'تركيب الطبقات، والعزل النظيف، وتصحيح الألوان، وتعديل الصور، وتصميم منشورات متوازنة وتصديرها بمقاسات متعددة (1:1، 4:5، 9:16).',
    },
    relevance: {
      en: 'Fast production of cohesive feed posts, carousels, and story visuals without visual clutter.',
      ar: 'إنتاج سريع لمنشورات وصفحات كاروسيل وستوريز متناسقة بصرياً.',
    },
  },
  {
    id: 'short-video',
    index: '02',
    name: { en: 'Short-Form Video Production', ar: 'إنتاج الفيديو القصير' },
    level: { en: 'Practical focus', ar: 'تركيز عملي' },
    group: 'creative',
    description: {
      en: 'Structuring Reels, TikToks, and Shorts from opening hook to pacing, clean smartphone framing, subtitles, and clear end calls to action.',
      ar: 'بناء فيديوهات ريلز وتيك توك وشورتس من الخطاف الافتتاحي والإيقاع وتكوين اللقطة والترجمة حتى الدعوة لاتخاذ إجراء.',
    },
    relevance: {
      en: 'Repeatable beat sheets and filming setups designed for consistent mobile-first publishing.',
      ar: 'مخططات مشاهد واضحة وإعداد تصوير عملي يضمن استمرارية النشر.',
    },
  },
  {
    id: 'content-planning',
    index: '03',
    name: { en: 'Social Media Content Planning', ar: 'تخطيط محتوى التواصل الاجتماعي' },
    level: { en: 'Core focus', ar: 'محور أساسي' },
    group: 'content',
    description: {
      en: 'Organizing monthly themes, weekly content pillars, posting cadence, format mixes, and pre-publish review checklists.',
      ar: 'تنظيم المحاور الشهرية والأسبوعية، وتوزيع الصيغ، وجدولة النشر، وقوائم المراجعة قبل الإطلاق.',
    },
    relevance: {
      en: 'Keeps brand channels steady, balanced between education, showcase, and community engagement.',
      ar: 'يحافظ على توازن المحتوى بين التوعية والعرض والتفاعل مع الجمهور.',
    },
  },
  {
    id: 'bilingual-copy',
    index: '04',
    name: { en: 'Bilingual Copy (AR / EN)', ar: 'الكتابة التسويقية ثنائية اللغة' },
    level: { en: 'Bilingual', ar: 'ثنائي اللغة' },
    group: 'content',
    description: {
      en: 'Adapting headlines, captions, and calls to action naturally between Arabic and English so tone feels native in both directions.',
      ar: 'تكييف العناوين ونصوص المنشورات والدعوات لاتخاذ إجراء بسلاسة بين العربية والإنجليزية بنبرة طبيعية.',
    },
    relevance: {
      en: 'Reaches bilingual audiences accurately without stiff literal translation.',
      ar: 'يصل إلى جمهور عربي وإنجليزي بدقة دون ترجمة حرفية جافة.',
    },
  },
  {
    id: 'ai-content',
    index: '05',
    name: { en: 'AI-Assisted Content Creation', ar: 'صناعة المحتوى بمساعدة الذكاء الاصطناعي' },
    level: { en: 'Practical workflow', ar: 'منهجية عملية' },
    group: 'content',
    description: {
      en: 'Using AI tools thoughtfully for topic research, outline variations, caption alternatives, and brief preparation—always followed by human editing and brand checks.',
      ar: 'توظيف أدوات الذكاء الاصطناعي بوعي للبحث وتوليد الأفكار وتنويع الصياغات وإعداد الملخصات مع المراجعة البشرية الدقيقة.',
    },
    relevance: {
      en: 'Speeds up brainstorming and iteration while keeping voice authentic and factually grounded.',
      ar: 'يسرّع مرحلة العصف الذهني مع الحفاظ على مصداقية وهوية العلامة.',
    },
  },
  {
    id: 'ux-design',
    index: '06',
    name: { en: 'UX Design', ar: 'تصميم تجربة المستخدم' },
    level: { en: 'Intermediate', ar: 'متوسط' },
    group: 'technical',
    description: {
      en: 'Information hierarchy, wireframing, user flow thinking, readability, mobile ergonomics, and clear visual contrast.',
      ar: 'تنظيم التسلسل المعلوماتي، ورسم الهياكل الأولية، وفهم رحلة المستخدم، ووضوح القراءة والتباين على الهاتف.',
    },
    relevance: {
      en: 'Translates directly into scannable carousels, intuitive highlight covers, and cleaner link-in-bio journeys.',
      ar: 'ينعكس مباشرة على سهولة قراءة الكاروسيل وتنظيم الروابط والرحلة بعد النقر.',
    },
  },
  {
    id: 'web-fundamentals',
    index: '07',
    name: { en: 'Web Fundamentals (HTML, CSS, JS)', ar: 'أساسيات الويب (HTML / CSS / JS)' },
    level: { en: 'Foundational', ar: 'أساسي' },
    group: 'technical',
    description: {
      en: 'Semantic HTML structure, responsive CSS layout, basic JavaScript interactivity, and understanding how landing pages connect to social campaigns.',
      ar: 'بنية HTML الدلالية، والتصميم المتجاوب بـ CSS، وأساسيات JavaScript، وفهم ارتباط صفحات الهبوط بحملات التواصل.',
    },
    relevance: {
      en: 'Makes collaboration smoother with developers on campaign pages, tracking links, and quick visual updates.',
      ar: 'يسهّل التعاون مع فرق التطوير في صفحات الحملات وتحديثات المحتوى السريعة.',
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sand-launch-carousel',
    index: '01',
    category: 'social-posts',
    categoryLabel: { en: 'Social post', ar: 'منشور اجتماعي' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: '5-Slide Carousel · 4:5', ar: 'كاروسيل ٥ شرائح · 4:5' },
    platform: { en: 'Instagram / LinkedIn', ar: 'إنستغرام / لينكدإن' },
    title: {
      en: 'Minimalist Product Story Carousel',
      ar: 'سلسلة كاروسيل لتقديم منتج بأسلوب هادئ',
    },
    summary: {
      en: 'A structured 5-slide visual narrative pairing generous negative space with concise bilingual copy and a soft closing prompt.',
      ar: 'سرد بصري من ٥ شرائح يوازن بين المساحات الهادئة والنص المختصر ثنائي اللغة مع دعوة لطيفة للتفاعل.',
    },
    brief: {
      en: 'Created as a sample campaign concept showing how calm art direction (warm stone, deep navy, muted teal) helps educational or product announcements feel trustworthy and scannable on mobile feeds.',
      ar: 'نموذج تجريبي يوضح كيف يعزز الإخراج البصري الهادئ (الحجر الدافئ، الكحلي العميق، التركواز الهادئ) وضوح الإعلانات وسهولة قراءتها على الهاتف.',
    },
    deliverables: {
      en: [
        'Slide 1: Clear headline hook with high contrast',
        'Slide 2–3: Two concise value points (one idea per frame)',
        'Slide 4: Detail spotlight crop',
        'Slide 5: Simple save / inquiry call to action',
        'Bilingual caption and tag set',
      ],
      ar: [
        'الشريحة ١: عنوان افتتاحي واضح وتباين عالٍ',
        'الشريحتان ٢–٣: فكرتان مختصرتان (فكرة واحدة لكل شريحة)',
        'الشريحة ٤: لقطة تفصيلية مقربة',
        'الشريحة ٥: دعوة بسيطة للحفظ أو الاستفسار',
        'نص منشور ووسوم باللغتين العربية والإنجليزية',
      ],
    },
    image: '/src/assets/images/sample_social_campaign_1798642353422.jpg',
    imageAlt: {
      en: 'Minimalist still life on a warm limestone plinth against a deep navy backdrop with a muted teal silk accent.',
      ar: 'تكوين بصري بسيط على قاعدة حجرية دافئة أمام خلفية كحلية داكنة مع لمسة قماش تركوازي هادئ.',
    },
    imageCaption: {
      en: 'Sample art direction plate · Replace with final brand photography',
      ar: 'تصور بصري تجريبي · يُستبدل بصور العلامة التجارية الفعلية',
    },
    visualVariant: 'photo',
    featured: true,
    sampleCaption: {
      en: 'Clarity stands out more than noise.\n\nWhen a single visual holds room to breathe, your message reads in under three seconds—before the thumb scrolls past.\n\nSwipe through to see how we structure a five-slide story: Hook → Context → Detail → Takeaway → Next step.\n\nWhich slide format do you save most often?',
      ar: 'الوضوح يلفت الانتباه أكثر من الضجيج.\n\nعندما يأخذ التصميم مساحة كافية للتنفس، تُقرأ رسالتك في ثوانٍ قبل أن يتجاوزها القارئ.\n\nاسحب لليمين لتشاهد هيكل القصة من ٥ شرائح: خطاف ← سياق ← تفاصيل ← خلاصة ← خطوة تالية.\n\nأي نوع من المنشورات تميل لحفظه والعودة إليه؟',
    },
    hashtags: {
      en: '#ContentDesign #SocialMediaStrategy #EditorialVisuals #DigitalStorytelling',
      ar: '#تصميم_المحتوى #تخطيط_التواصل #هوية_بصرية #صناعة_المحتوى',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for final exported Photoshop slides (1080×1350px PNG).',
        ar: 'خانة مخصصة لملفات الشرائح النهائية من فوتوشوب (1080×1350px).',
      },
      accountLink: {
        en: 'Placeholder: Add published Instagram or LinkedIn post URL once live.',
        ar: 'مكان مخصص: أضف رابط المنشور بعد نشره فعلياً.',
      },
      verifiedOutcome: {
        en: 'No metric recorded yet — placeholder for verified saves, reach, or replies.',
        ar: 'لا توجد نتيجة مسجلة بعد — خانة لعدد الحفظ أو الوصول أو التفاعلات الموثقة.',
      },
    },
  },
  {
    id: 'architectural-key-visual',
    index: '02',
    category: 'visual-design',
    categoryLabel: { en: 'Visual design', ar: 'تصميم بصري' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: 'Photoshop Key Visual', ar: 'تصميم رئيسي بفوتوشوب' },
    platform: { en: 'Cross-channel assets', ar: 'أصول متعددة المنصات' },
    title: {
      en: 'Architectural Calm — Visual System Study',
      ar: 'الهدوء المعماري — دراسة نظام بصري',
    },
    summary: {
      en: 'Color-grading, shadow harmony, and multi-ratio adaptation concept designed to anchor a consistent brand grid.',
      ar: 'دراسة لتوازن الإضاءة وتدرج الألوان وتكييف المقاسات لبناء شبكة حساب متماسكة بصرياً.',
    },
    brief: {
      en: 'Demonstrates Photoshop art direction discipline: unifying warm highlights, deep navy shadows, and restrained teal accents so a single hero visual can adapt cleanly across feed posts, banners, and vertical story frames.',
      ar: 'توضح الدراسة انضباط الإخراج الفني في فوتوشوب عبر توحيد الإضاءات الدافئة والظلال الكحلية ولمسات التركواز بحيث يتكيف التصميم بسلاسة مع مختلف مقاسات المنصات.',
    },
    deliverables: {
      en: [
        'Master layered PSD composition concept',
        'Color lookup balance (sand / navy / teal)',
        'Safe-zone crops for 1:1, 4:5, and 9:16',
        'Text overlay contrast verification notes',
      ],
      ar: [
        'تكوين رئيسي قابل للتعديل بنظام الطبقات (PSD)',
        'توازن لوني موحد (رملي / كحلي / تركوازي)',
        'اقتصاصات آمنة لمقاسات 1:1 و4:5 و9:16',
        'ملاحظات فحص تباين النصوص فوق الصورة',
      ],
    },
    image: '/src/assets/images/sample_photoshop_composite_1798642355115.jpg',
    imageAlt: {
      en: 'Minimalist warm sand arches overlooking a calm deep navy reflecting pool with muted teal light tones.',
      ar: 'أقواس معمارية بسيطة بلون رملي دافئ تطل على بركة عاكسة بلون كحلي هادئ ولمسات تركوازية.',
    },
    imageCaption: {
      en: 'Sample visual study · Replace with exported PSD mockups',
      ar: 'دراسة بصرية تجريبية · تُستبدل بتصاميم PSD المصدرة',
    },
    visualVariant: 'photo',
    sampleCaption: {
      en: 'A consistent color palette saves more than design time—it builds instant visual recognition in a crowded feed.',
      ar: 'لوحة الألوان المتماسكة لا توفّر وقت التصميم فقط، بل تصنع تميّزاً بصرياً فورياً وسط ازدحام المنصات.',
    },
    hashtags: {
      en: '#AdobePhotoshop #VisualDesign #ColorGrading #BrandConsistency',
      ar: '#فوتوشوب #تصميم_بصري #تناسق_الهوية #تدرج_الألوان',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for before/after Photoshop retouching or layer breakdown.',
        ar: 'خانة مخصصة لمقارنة قبل/بعد أو تفصيل الطبقات في فوتوشوب.',
      },
      accountLink: {
        en: 'Placeholder: Add Behance, Drive, or live campaign link.',
        ar: 'مكان مخصص: أضف رابط بيهانس أو مجلد الأعمال الفعلي.',
      },
      verifiedOutcome: {
        en: 'Sample visual exercise — no live campaign outcome claimed.',
        ar: 'تمرين بصري تجريبي — لا توجد نتيجة حملة فعلية.',
      },
    },
  },
  {
    id: 'thirty-second-reel',
    index: '03',
    category: 'video-concepts',
    categoryLabel: { en: 'Video concept', ar: 'فكرة فيديو' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: '30-Sec Vertical · 9:16', ar: 'فيديو عمودي ٣٠ ثانية · 9:16' },
    platform: { en: 'Reels / TikTok / Shorts', ar: 'ريلز / تيك توك / شورتس' },
    title: {
      en: 'Behind the Layout: 30-Second Process Reel',
      ar: 'خلف التصميم: ريلز توضيحي في ٣٠ ثانية',
    },
    summary: {
      en: 'A crisp vertical storyboard showing how a single visual moves from rough sketch to polished social post in four timed beats.',
      ar: 'مخطط فيديو عمودي يوضح رحلة تحويل فكرة أولية إلى منشور متكامل في أربع مراحل زمنية سريعة.',
    },
    brief: {
      en: 'Built for low-overhead smartphone production using natural window light, a compact tabletop tripod, on-screen bilingual captions, and clean jump cuts designed for silent mobile viewers.',
      ar: 'مُصمم للإنتاج العملي بالهاتف الذكي مع إضاءة نافذة طبيعية وحامل مكتبي وترجمة مدمجة تناسب المشاهدة بدون صوت.',
    },
    deliverables: {
      en: [
        '4-part timestamped beat sheet (0–30s)',
        'Lighting and smartphone tripod setup notes',
        'Bilingual on-screen subtitle script',
        'Pacing cues for silent-first viewing',
      ],
      ar: [
        'مخطط مشاهد مقسّم زمنياً (٠–٣٠ ثانية)',
        'ملاحظات الإضاءة وتثبيت الهاتف',
        'نص الترجمة المدمجة بالعربية والإنجليزية',
        'توجيهات الإيقاع للمشاهدة الصامتة',
      ],
    },
    image: '/src/assets/images/sample_video_production_1798642354948.jpg',
    imageAlt: {
      en: 'Minimalist tabletop smartphone filming setup on a vertical tripod with soft lighting and a muted teal swatch.',
      ar: 'إعداد تصوير مكتبي بسيط بهاتف ذكي عمودي على حامل ثلاثي وإضاءة ناعمة وبطاقة لونية تركوازية.',
    },
    imageCaption: {
      en: 'Sample filming setup reference · Replace with final video embed',
      ar: 'مرجع تجريبي لإعداد التصوير · يُستبدل بالفيديو النهائي عند إنتاجه',
    },
    visualVariant: 'photo',
    videoBeats: [
      {
        time: '00–03s',
        visual: {
          en: 'Close-up hand placing raw sketch beside clean final frame.',
          ar: 'لقطة مقربة تضع المسودة اليدوية بجانب النتيجة النهائية.',
        },
        audio: {
          en: '“One post idea, from paper to publish in 3 steps.”',
          ar: '«فكرة منشور واحدة: من الورقة إلى النشر في ٣ خطوات.»',
        },
      },
      {
        time: '03–12s',
        visual: {
          en: 'Top-down quick cuts: wireframe grid and asset selection.',
          ar: 'لقطات علوية سريعة لتوزيع الشبكة واختيار الصورة.',
        },
        audio: {
          en: '“Step 1: Keep one focal point and clear hierarchy.”',
          ar: '«الخطوة ١: ركّز على عنصر بصري واحد وتسلسل واضح.»',
        },
      },
      {
        time: '12–22s',
        visual: {
          en: 'Screen-crop showing color balance and readable font sizing.',
          ar: 'لقطة شاشة لتعديل توازن الألوان وحجم الخط.',
        },
        audio: {
          en: '“Step 2: Balance contrast so text reads fast on mobile.”',
          ar: '«الخطوة ٢: اضبط التباين ليُقرأ النص بسرعة على الهاتف.»',
        },
      },
      {
        time: '22–30s',
        visual: {
          en: 'Final 4:5 post preview held steady for 3 seconds.',
          ar: 'معاينة ثابتة للمنشور النهائي لمدة ٣ ثوانٍ.',
        },
        audio: {
          en: '“Save this layout check for your next campaign post.”',
          ar: '«احفظ هذه الخطوات لتطبيقها في منشورك القادم.»',
        },
      },
    ],
    sampleCaption: {
      en: 'Simple production beats complicated gear.\nHere is a repeatable 30-second framework for behind-the-scenes social reels—planned to stay clear even with the sound off.',
      ar: 'التنفيذ البسيط الواضح يتفوق على التعقيد.\nإليك قالباً عملياً من ٣٠ ثانية لفيديوهات الكواليس، مصمماً ليكون مفهوماً حتى بدون تشغيل الصوت.',
    },
    hashtags: {
      en: '#ShortFormVideo #ReelsConcept #ContentProduction #VideoStoryboard',
      ar: '#فيديو_قصير #أفكار_ريلز #صناعة_الفيديو #سيناريو_بصري',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for final MP4 reel clip or playable cover thumbnail.',
        ar: 'خانة مخصصة لملف الفيديو النهائي (MP4) أو صورة الغلاف.',
      },
      accountLink: {
        en: 'Placeholder: Add TikTok, Reels, or YouTube Shorts URL.',
        ar: 'مكان مخصص: أضف رابط الفيديو على تيك توك أو إنستغرام أو شورتس.',
      },
      verifiedOutcome: {
        en: 'Sample storyboard — placeholder for verified watch time or completion data.',
        ar: 'مخطط تجريبي — خانة لبيانات المشاهدة وإكمال الفيديو الموثقة.',
      },
    },
  },
  {
    id: 'bilingual-copy-matrix',
    index: '04',
    category: 'bilingual-copy',
    categoryLabel: { en: 'Bilingual copy', ar: 'كتابة ثنائية اللغة' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: 'EN / AR Copy Matrix', ar: 'مصفوفة نصوص EN / AR' },
    platform: { en: 'Instagram / X / LinkedIn', ar: 'إنستغرام / إكس / لينكدإن' },
    title: {
      en: 'Bilingual Brand Voice & Transcreation Matrix',
      ar: 'مصفوفة النبرة والتكييف اللغوي (عربي / إنجليزي)',
    },
    summary: {
      en: 'Three sample marketing scenarios adapted natively between English and Arabic rather than translated word for word.',
      ar: 'ثلاث حالات تسويقية تجريبية صيغت بطبيعتها في اللغتين العربية والإنجليزية بدلاً من الترجمة الحرفية.',
    },
    brief: {
      en: 'Shows how a single core message keeps the same brand promise while adjusting rhythm, phrasing, and call-to-action warmth for both Arabic-first and English-first readers.',
      ar: 'تُظهر المصفوفة كيف تحافظ الرسالة الواحدة على معناها الأساسي مع تعديل الإيقاع وصياغة العبارة لتناسب القارئ العربي والإنجليزي.',
    },
    deliverables: {
      en: [
        'Educational tip adaptation (EN / AR)',
        'Soft announcement tone (EN / AR)',
        'Community engagement prompt (EN / AR)',
      ],
      ar: [
        'صياغة محتوى تعليمي (عربي / إنجليزي)',
        'نبرة إعلان هادئ (عربي / إنجليزي)',
        'سؤال تفاعلي للجمهور (عربي / إنجليزي)',
      ],
    },
    imageAlt: {
      en: 'Editorial typographic preview comparing English and Arabic sample marketing copy.',
      ar: 'معاينة طباعية تقارن نماذج الكتابة التسويقية بالعربية والإنجليزية.',
    },
    imageCaption: {
      en: 'Typographic sample matrix · Ready for brand tone guidelines',
      ar: 'مصفوفة نصية تجريبية · جاهزة للتكييف مع دليل نبرة العلامة',
    },
    visualVariant: 'typography-matrix',
    copyPairs: [
      {
        context: { en: 'Educational hook', ar: 'محتوى تعليمي' },
        en: 'Before you post, check the first line on a small screen. If the value isn’t clear in two seconds, simplify the hook.',
        ar: 'قبل أن تنشر، اقرأ السطر الأول على شاشة هاتف صغيرة. إن لم تتضح الفكرة في ثانيتين، بسّط البداية.',
      },
      {
        context: { en: 'Soft launch announcement', ar: 'إعلان إطلاق هادئ' },
        en: 'Thoughtfully prepared and ready to share. Explore our latest release and tell us what caught your eye first.',
        ar: 'جُهّز بعناية ليصل إليكم بأفضل صورة. تعرّف على أحدث ما أطلقناه وشاركنا أكثر ما لفت انتباهك.',
      },
      {
        context: { en: 'Community prompt', ar: 'سؤال تفاعلي للجمهور' },
        en: 'Quick question for our community: do you prefer short checklists or quick 30-second video walkthroughs?',
        ar: 'سؤال سريع لمتابعينا: هل تفضلون القوائم المختصرة القابلة للحفظ أم الفيديوهات السريعة؟',
      },
    ],
    sampleCaption: {
      en: 'Good bilingual copy feels written twice—not pasted into a translator.',
      ar: 'الكتابة ثنائية اللغة الناجحة تشعرك أنها كُتبت لكل جمهور بلغته، لا أنها تُرجمت حرفياً.',
    },
    hashtags: {
      en: '#BilingualCopy #ArabicCopywriting #SocialCopy #ContentEditing',
      ar: '#كتابة_المحتوى #صياغة_إعلانية #محتوى_عربي #تسويق_رقمي',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for approved brand tone guide PDF or social copy deck.',
        ar: 'خانة مخصصة لدليل نبرة العلامة التجارية المعتمد.',
      },
      accountLink: {
        en: 'Placeholder: Add live published copy example URL.',
        ar: 'مكان مخصص: أضف رابط منشور فعلي منشور بهذا الأسلوب.',
      },
      verifiedOutcome: {
        en: 'Sample copy exercise — no engagement or conversion metric claimed.',
        ar: 'تمرين كتابة تجريبي — لا توجد نسب تفاعل أو تحويل مدّعاة.',
      },
    },
  },
  {
    id: 'weekly-content-rhythm',
    index: '05',
    category: 'social-posts',
    categoryLabel: { en: 'Social planning', ar: 'تخطيط المحتوى' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: '7-Day Content Grid', ar: 'خطة محتوى أسبوعية' },
    platform: { en: 'Editorial Calendar', ar: 'تقويم النشر' },
    title: {
      en: 'Weekly Content Pillars & UX Flow Plan',
      ar: 'خطة محاور أسبوعية بتفكير تجربة المستخدم',
    },
    summary: {
      en: 'A balanced weekly schedule mixing education, product showcase, behind-the-scenes, and audience prompts with clean post-click paths.',
      ar: 'جدول أسبوعي متوازن يجمع بين التوعية والعرض والكواليس والتفاعل مع وضوح المسار بعد النقر.',
    },
    brief: {
      en: 'Applies IT organization and intermediate UX habits to social media planning: avoiding repetitive sales posts, mapping clear viewer intent for each day, and preparing assets ahead of schedule.',
      ar: 'يطبّق مهارة التنظيم التقني وتجربة المستخدم في تخطيط المحتوى: تجنّب التكرار، وتحديد هدف واضح لكل يوم، وتجهيز الأصول مسبقاً.',
    },
    deliverables: {
      en: [
        '7-day sample pillar matrix',
        'Format balancing (static, carousel, video, story)',
        'UX checklist for link-in-bio clarity',
      ],
      ar: [
        'جدول محاور أسبوعي تجريبي',
        'توازن الصيغ بين الصور والكاروسيل والفيديو والستوري',
        'قائمة فحص تجربة المستخدم لروابط البايو',
      ],
    },
    image: '/src/assets/images/sample_ux_planning_1798642355114.jpg',
    imageAlt: {
      en: 'Minimalist overhead drafting sheets showing clean wireframe grids beside a deep navy pen, teal marker, and wooden ruler.',
      ar: 'مخططات ورقية بسيطة لهياكل تصميم أولية بجانب قلم كحلي وقلم تركواز ومسطرة خشبية.',
    },
    imageCaption: {
      en: 'Sample planning desk · Replace with spreadsheet or Notion calendar screenshot',
      ar: 'صورة تجريبية للتخطيط · تُستبدل بلقطة من جدول النشر الفعلي',
    },
    visualVariant: 'photo',
    calendarRows: [
      {
        day: { en: 'Sunday', ar: 'الأحد' },
        pillar: { en: 'Educate', ar: 'توعية' },
        format: { en: 'Carousel (4:5)', ar: 'كاروسيل (4:5)' },
        objective: { en: 'Share one practical, saveable takeaway.', ar: 'مشاركة فائدة عملية قابلة للحفظ.' },
      },
      {
        day: { en: 'Tuesday', ar: 'الثلاثاء' },
        pillar: { en: 'Showcase', ar: 'عرض' },
        format: { en: 'Single visual', ar: 'تصميم مفرد' },
        objective: { en: 'Highlight craftsmanship or key feature cleanly.', ar: 'إبراز ميزة أو تفصيل بصري بوضوح.' },
      },
      {
        day: { en: 'Wednesday', ar: 'الأربعاء' },
        pillar: { en: 'Process', ar: 'كواليس' },
        format: { en: 'Short Reel (9:16)', ar: 'ريلز قصير (9:16)' },
        objective: { en: 'Humanize workflow in 25–30 seconds.', ar: 'إظهار خطوات العمل في ٢٥–٣٠ ثانية.' },
      },
      {
        day: { en: 'Friday', ar: 'الجمعة' },
        pillar: { en: 'Community', ar: 'تفاعل' },
        format: { en: 'Story poll', ar: 'استطلاع ستوري' },
        objective: { en: 'Collect audience preference for next week.', ar: 'معرفة تفضيلات الجمهور للأسبوع القادم.' },
      },
    ],
    sampleCaption: {
      en: 'A calm calendar keeps quality high. Planning four intentional posts per week beats scrambling for daily filler.',
      ar: 'التقويم المنظم يرفع الجودة. التخطيط لأربعة منشورات مدروسة أسبوعياً أفضل من النشر العشوائي اليومي.',
    },
    hashtags: {
      en: '#ContentCalendar #SocialPlanning #UXThinking #DigitalOrganization',
      ar: '#تقويم_المحتوى #تخطيط_رقمي #تجربة_المستخدم #إدارة_الحسابات',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for exported calendar template (PDF / Google Sheet snapshot).',
        ar: 'خانة مخصصة للقطة شاشة من قالب خطة النشر الفعلي.',
      },
      accountLink: {
        en: 'Placeholder: Add shareable read-only calendar link.',
        ar: 'مكان مخصص: أضف رابط خطة النشر القابلة للمشاركة.',
      },
      verifiedOutcome: {
        en: 'Template concept — placeholder for real publishing consistency results.',
        ar: 'قالب تخطيط تجريبي — خانة لنتائج الانتظام الفعلية مستقبلاً.',
      },
    },
  },
  {
    id: 'ai-assisted-workflow',
    index: '06',
    category: 'video-concepts',
    categoryLabel: { en: 'Workflow & AI', ar: 'منهجية وذكاء اصطناعي' },
    sampleLabel: { en: 'Sample concept', ar: 'نموذج تجريبي' },
    format: { en: '4-Step Creative Process', ar: 'سير عمل من ٤ مراحل' },
    platform: { en: 'Internal workflow', ar: 'منهجية عمل داخلية' },
    title: {
      en: 'AI-Assisted, Human-Reviewed Content Workflow',
      ar: 'سير عمل للمحتوى بمساعدة الذكاء الاصطناعي ومراجعة بشرية',
    },
    summary: {
      en: 'A transparent production pipeline showing where AI assists early ideation and where human design, tone, and fact-checking take over.',
      ar: 'خريطة عمل شفافة توضح دور الذكاء الاصطناعي في مرحلة الأفكار ودور الإنسان في التصميم والتدقيق والصياغة النهائية.',
    },
    brief: {
      en: 'Demonstrates responsible, practical AI fluency: accelerating topic clustering, headline drafts, and shot-list outlines—never publishing raw unverified text or off-brand visuals.',
      ar: 'تعكس فهماً عملياً ومسؤولاً لأدوات الذكاء الاصطناعي لتسريع الأفكار وتنويع العناوين وقوائم اللقطات، دون نشر محتوى خام غير مدقق.',
    },
    deliverables: {
      en: [
        'Structured brief template',
        'AI ideation prompt rules',
        'Human Photoshop & copy refinement pass',
        'Pre-publish contrast & accuracy check',
      ],
      ar: [
        'قالب ملخص إبداعي منظم',
        'قواعد كتابة أوامر البحث والعصف الذهني',
        'مرحلة التصميم والتدقيق اللغوي البشري',
        'قائمة فحص التباين والدقة قبل النشر',
      ],
    },
    imageAlt: {
      en: 'Minimalist 4-step workflow diagram linking Research, Draft, Design, and Review.',
      ar: 'مخطط مبسط من ٤ خطوات يربط البحث بالصياغة والتصميم والمراجعة.',
    },
    imageCaption: {
      en: 'Workflow diagram · Editable process blueprint',
      ar: 'مخطط سير عمل · قابل للتخصيص حسب نظام الفريق',
    },
    visualVariant: 'workflow-diagram',
    sampleCaption: {
      en: 'AI accelerates the blank page—taste, accuracy, and brand voice stay strictly human.',
      ar: 'الذكاء الاصطناعي يختصر بداية الصفحة الفارغة، بينما يبقى الذوق والدقة وهوية العلامة قراراً بشرياً.',
    },
    hashtags: {
      en: '#AIWorkflow #ContentProcess #QualityControl #SocialMediaOps',
      ar: '#أدوات_الذكاء_الاصطناعي #سير_العمل #جودة_المحتوى #تنظيم_العمل',
    },
    placeholders: {
      realImage: {
        en: 'Slot reserved for Notion / Figma process diagram export.',
        ar: 'خانة مخصصة لمخطط سير العمل الفعلي عند تطبيقه.',
      },
      accountLink: {
        en: 'Placeholder: Add workflow documentation URL.',
        ar: 'مكان مخصص: أضف رابط مستند إجراءات العمل.',
      },
      verifiedOutcome: {
        en: 'Process concept — no time-saved percentage fabricated.',
        ar: 'مفهوم منهجي — دون افتراض نسب توفير وقت غير موثقة.',
      },
    },
  },
];
