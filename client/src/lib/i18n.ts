export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // Header & Navigation
    appTitle: 'منشئ السير الذاتية',
    appSubtitle: 'أنشئ سيرتك الذاتية الاحترافية',
    login: 'تسجيل الدخول',
    startNow: 'ابدأ الآن',
    home: 'الرئيسية',
    
    // Template Gallery
    chooseTemplate: 'اختر القالب المناسب لك',
    templateDescription: 'اختر من مجموعة متنوعة من القوالب الاحترافية',
    allTemplates: 'جميع القوالب',
    classic: 'كلاسيكي',
    modern: 'عصري',
    creative: 'إبداعي',
    professional: 'مهني',
    minimal: 'بسيط',
    elegant: 'أنيق',
    
    // Color Themes
    colorTheme: 'اختر السمة اللونية',
    blueTheme: 'أزرق',
    greenTheme: 'أخضر',
    purpleTheme: 'بنفسجي',
    redTheme: 'أحمر',
    orangeTheme: 'برتقالي',
    pinkTheme: 'وردي',
    indigoTheme: 'نيلي',
    grayTheme: 'رمادي',
    
    // Steps
    templateStep: 'اختيار القالب',
    personalInfoStep: 'المعلومات الشخصية',
    experienceStep: 'الخبرات العملية',
    educationStep: 'التعليم والمؤهلات',
    skillsStep: 'المهارات والكفاءات',
    languagesStep: 'اللغات',
    previewStep: 'معاينة والتصدير',
    
    // CV Sections
    personalInfo: 'المعلومات الشخصية',
    professionalSummary: 'نبذة مهنية',
    workExperience: 'الخبرات المهنية',
    education: 'التعليم والمؤهلات',
    skills: 'المهارات',
    languages: 'اللغات',
    
    // Common
    next: 'التالي',
    previous: 'السابق',
    save: 'حفظ',
    export: 'تصدير',
    loading: 'جاري التحميل...',
    copyright: '© 2025 منشئ السير الذاتية. جميع الحقوق محفوظة.',
    developer: 'المطور: خالد البحري - 2025',
    location: 'سلطنة عمان - مسقط',
    support: 'الدعم الفني: 93320777 - 77277708'
  },
  
  en: {
    // Header & Navigation
    appTitle: 'CV Builder',
    appSubtitle: 'Create Your Professional Resume',
    login: 'Login',
    startNow: 'Start Now',
    home: 'Home',
    
    // Template Gallery
    chooseTemplate: 'Choose Your Perfect Template',
    templateDescription: 'Select from a variety of professional templates',
    allTemplates: 'All Templates',
    classic: 'Classic',
    modern: 'Modern',
    creative: 'Creative',
    professional: 'Professional',
    minimal: 'Minimal',
    elegant: 'Elegant',
    
    // Color Themes
    colorTheme: 'Choose Color Theme',
    blueTheme: 'Blue',
    greenTheme: 'Green',
    purpleTheme: 'Purple',
    redTheme: 'Red',
    orangeTheme: 'Orange',
    pinkTheme: 'Pink',
    indigoTheme: 'Indigo',
    grayTheme: 'Gray',
    
    // Steps
    templateStep: 'Template Selection',
    personalInfoStep: 'Personal Information',
    experienceStep: 'Work Experience',
    educationStep: 'Education',
    skillsStep: 'Skills',
    languagesStep: 'Languages',
    previewStep: 'Preview & Export',
    
    // CV Sections
    personalInfo: 'Personal Information',
    professionalSummary: 'Professional Summary',
    workExperience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    
    // Common
    next: 'Next',
    previous: 'Previous',
    save: 'Save',
    export: 'Export',
    loading: 'Loading...',
    copyright: '© 2025 CV Builder. All Rights Reserved.',
    developer: 'Developer: Khalid Al-Bahri - 2025',
    location: 'OMAN - Muscat',
    support: 'Technical Support: 93320777 - 77277708'
  }
};

export const useTranslation = (language: Language = 'ar') => {
  const t = (key: keyof typeof translations.ar): string => {
    return translations[language][key] || translations.ar[key] || key;
  };
  
  return { t, language };
};