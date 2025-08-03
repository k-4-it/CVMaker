import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  ArrowLeft,
  Sparkles,
  Globe
} from "lucide-react";
import { Link } from "wouter";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/contexts/language-context";
import { useTranslation } from "@/lib/i18n";

export default function Landing() {
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={direction}>
      {/* Header محسن للجوال */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-bold text-gray-800">{t('appTitle')}</h1>
                <p className="text-xs sm:text-sm text-gray-600">{t('appSubtitle')}</p>
              </div>
              <div className="block sm:hidden">
                <h1 className="text-base font-bold text-gray-800">{t('appTitle')}</h1>
              </div>
            </div>
            
            {/* للجوال - أزرار مبسطة */}
            <div className="flex items-center gap-1 sm:gap-4">
              <LanguageSwitcher />
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    {t('login')}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline" size="sm">
                    {t('register')}
                  </Button>
                </Link>
              </div>
              <Link href="/step-by-step">
                <Button size="sm" className="text-sm">
                  {t('startNow')}
                  <ArrowLeft className={`h-3 w-3 sm:h-4 sm:w-4 ${direction === 'rtl' ? 'mr-1 sm:mr-2' : 'ml-1 sm:ml-2'}`} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              {language === 'ar' ? (
                <>
                  أنشئ سيرتك الذاتية 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    {" "}الاحترافية
                  </span>
                </>
              ) : (
                <>
                  Create Your 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    {" "}Professional CV
                  </span>
                </>
              )}
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              {language === 'ar' 
                ? 'منصة ذكية وحديثة لإنشاء السير الذاتية باللغتين العربية والإنجليزية مع قوالب متنوعة وميزات احترافية'
                : 'Smart and modern platform for creating CVs in Arabic and English with diverse templates and professional features'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
              <Link href="/step-by-step" className="w-full sm:w-auto">
                <Button size="lg" className="h-12 px-8 w-full sm:w-auto">
                  <Sparkles className="h-5 w-5 ml-2" />
                  {language === 'ar' ? 'ابدأ الآن مجاناً' : 'Start Now Free'}
                </Button>
              </Link>
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="outline" size="lg" className="h-12 px-6">
                    {t('login')}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline" size="lg" className="h-12 px-6">
                    {t('register')}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-0 text-sm">
                <Globe className="h-3 w-3 mr-1" />
                {language === 'ar' ? 'دعم كامل للعربية' : 'Full Arabic Support'}
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-700 border-0 text-sm">
                <FileText className="h-3 w-3 mr-1" />
                {language === 'ar' ? '6 قوالب احترافية' : '6 Professional Templates'}
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-0 text-sm">
                ✨ {language === 'ar' ? 'تسعير عادل (3 ريال)' : 'Fair Pricing (3 OMR)'}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Footer محسن ومهني */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* القسم الرئيسي */}
        <div className="py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* معلومات المنصة */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{t('appTitle')}</h3>
                    <p className="text-blue-400 text-sm">{t('appSubtitle')}</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 max-w-md text-sm sm:text-base">
                  {language === 'ar' 
                    ? 'منصة ذكية وحديثة لإنشاء السير الذاتية الاحترافية باللغتين العربية والإنجليزية مع قوالب متنوعة وميزات متقدمة'
                    : 'Smart and modern platform for creating professional CVs in Arabic and English with diverse templates and advanced features'
                  }
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 border-0">
                    <Globe className="h-3 w-3 mr-1" />
                    {language === 'ar' ? 'دعم كامل للعربية' : 'Full Arabic Support'}
                  </Badge>
                  <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-0">
                    ✓ {language === 'ar' ? 'آمن ومعتمد' : 'Secure & Trusted'}
                  </Badge>
                </div>
              </div>
              
              {/* معلومات المطور */}
              <div>
                <h4 className="text-lg font-semibold mb-6 text-white">
                  {language === 'ar' ? 'معلومات المطور' : 'Developer Info'}
                </h4>
                <div className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-lg p-4 border border-blue-500/20">
                  <h5 className="font-semibold text-blue-400 mb-2">
                    {language === 'ar' ? 'خالد البحري' : 'Khalid Al-Bahri'}
                  </h5>
                  <p className="text-gray-300 text-sm mb-2">
                    {language === 'ar' ? 'مطور ومصمم تطبيقات' : 'Developer & App Designer'}
                  </p>
                  <div className="text-xs text-gray-400 space-y-1">
                    <p className="flex items-center">
                      <Globe className="h-3 w-3 mr-2" />
                      {language === 'ar' ? 'سلطنة عمان - مسقط' : 'OMAN - Muscat'}
                    </p>
                    <p className="text-blue-400">
                      {language === 'ar' ? 'الدعم الفني:' : 'Technical Support:'}
                    </p>
                    <p className="font-mono">93320777 - 77277708</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* شريط الحقوق */}
        <div className="border-t border-gray-700/50 py-4 sm:py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm text-center sm:text-left">
                {language === 'ar' 
                  ? '© 2025 منشئ السير الذاتية. جميع الحقوق محفوظة.'
                  : '© 2025 CV Builder. All Rights Reserved.'
                }
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="bg-green-600/20 text-green-400 px-2 py-1 rounded-full">
                  ✓ {language === 'ar' ? 'نسخة 2025' : 'Version 2025'}
                </span>
                <span>
                  {language === 'ar' ? 'صُنع بـ ❤️ في عُمان' : 'Made with ❤️ in Oman'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}