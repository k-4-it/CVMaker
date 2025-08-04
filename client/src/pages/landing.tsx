import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Zap, 
  Palette, 
  Download, 
  Users, 
  Star,
  ArrowLeft,
  Sparkles,
  Shield,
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
            
            {/* أزرار محسنة للجوال */}
            <div className="flex items-center gap-1 sm:gap-2">
              <LanguageSwitcher />
              
              {/* أزرار التسجيل - ظاهرة على الجوال */}
              <div className="flex items-center gap-1 sm:gap-2">
                <Link href="/login">
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                    {language === 'ar' ? 'دخول' : 'Login'}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="text-xs sm:text-sm px-2 sm:px-3 bg-green-600 hover:bg-green-700">
                    {language === 'ar' ? 'تسجيل' : 'Sign Up'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section محسن للجوال */}
      <section className="py-8 sm:py-16 lg:py-20 px-2 sm:px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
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
            <p className="text-sm sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed px-2">
              {language === 'ar' 
                ? 'منصة ذكية وحديثة لإنشاء السير الذاتية باللغة العربية مع قوالب متنوعة وميزات احترافية تساعدك في الحصول على الوظيفة المناسبة'
                : 'Smart and modern platform for creating CVs in Arabic and English with diverse templates and professional features to help you get the right job'
              }
            </p>
            
            {/* أزرار الإجراءات محسنة للجوال */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
              <Link href="/step-by-step" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 text-sm sm:text-base">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                  {language === 'ar' ? 'ابدأ إنشاء سيرتك الذاتية' : 'Start Creating Your CV'}
                </Button>
              </Link>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <Link href="/login" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="lg" className="w-full h-11 sm:h-12 px-4 sm:px-6 text-sm sm:text-base">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                    {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                  </Button>
                </Link>
                <Link href="/register" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="lg" className="w-full h-11 sm:h-12 px-4 sm:px-6 text-sm sm:text-base bg-green-50 border-green-200 text-green-700 hover:bg-green-100">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                    {language === 'ar' ? 'إنشاء حساب' : 'Sign Up'}
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* معلومات سريعة للجوال */}
            <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="text-green-600 text-base sm:text-lg font-bold">
                  {language === 'ar' ? 'مجاني تماماً' : '100% Free'}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'قالب واحد مجاني' : 'One free template'}
                </div>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="text-blue-600 text-base sm:text-lg font-bold">
                  {language === 'ar' ? '6 قوالب' : '6 Templates'}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'احترافية ومتنوعة' : 'Professional & diverse'}
                </div>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="text-purple-600 text-base sm:text-lg font-bold">
                  {language === 'ar' ? 'دعم كامل' : 'Full Support'}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'عربي وإنجليزي' : 'Arabic & English'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              لماذا تختار منصتنا؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              نوفر لك أدوات احترافية وتجربة استخدام مثالية لإنشاء سيرة ذاتية مميزة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle>قوالب متنوعة</CardTitle>
                <CardDescription>
                  اختر من بين 6 قوالب احترافية مصممة خصيصاً للسوق العربي
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle>سهولة الاستخدام</CardTitle>
                <CardDescription>
                  واجهة بسيطة وذكية تدعم اللغة العربية مع خطوات واضحة ومنظمة
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>تصدير متقدم</CardTitle>
                <CardDescription>
                  احفظ سيرتك الذاتية بصيغ مختلفة (PDF, HTML) مع جودة طباعة عالية
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle>دعم RTL</CardTitle>
                <CardDescription>
                  تصميم مثالي للنصوص العربية مع دعم كامل للكتابة من اليمين إلى اليسار
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-pink-600" />
                </div>
                <CardTitle>حسابات المستخدمين</CardTitle>
                <CardDescription>
                  سجل دخولك لحفظ وإدارة سيرك الذاتية والوصول إليها في أي وقت
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-indigo-600" />
                </div>
                <CardTitle>جودة احترافية</CardTitle>
                <CardDescription>
                  قوالب مصممة وفقاً لأفضل الممارسات والمعايير الدولية في التوظيف
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              قوالب احترافية متنوعة
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              اختر من بين مجموعة واسعة من القوالب المصممة لتناسب مختلف التخصصات والمستويات المهنية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: language === 'ar' ? "كلاسيكي" : "Classic", desc: language === 'ar' ? "تصميم تقليدي وأنيق" : "Traditional and elegant design", color: "blue" },
              { name: language === 'ar' ? "عصري" : "Modern", desc: language === 'ar' ? "أسلوب حديث ومبتكر" : "Modern and innovative style", color: "green" },
              { name: language === 'ar' ? "إبداعي" : "Creative", desc: language === 'ar' ? "تصميم فني مميز" : "Distinctive artistic design", color: "purple" },
              { name: language === 'ar' ? "مهني" : "Professional", desc: language === 'ar' ? "طابع رسمي وجاد" : "Formal and serious character", color: "indigo" },
              { name: language === 'ar' ? "بسيط" : "Minimal", desc: language === 'ar' ? "تصميم واضح ومباشر" : "Clear and direct design", color: "gray" },
              { name: language === 'ar' ? "أنيق" : "Elegant", desc: language === 'ar' ? "لمسة راقية وفاخرة" : "Sophisticated and luxurious touch", color: "pink" }
            ].map((template, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <CardHeader>
                  <div className={`h-32 bg-gradient-to-br from-${template.color}-100 to-${template.color}-200 rounded-lg mb-4 flex items-center justify-center`}>
                    <FileText className={`h-12 w-12 text-${template.color}-600`} />
                  </div>
                  <CardTitle className="text-center">{template.name}</CardTitle>
                  <CardDescription className="text-center">
                    {template.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            ابدأ رحلتك المهنية اليوم
          </h2>
          <p className="text-xl mb-8 opacity-90">
            انضم إلى آلاف المستخدمين الذين حصلوا على وظائف أحلامهم باستخدام منصتنا
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/step-by-step">
              <Button size="lg" variant="secondary" className="h-12 px-8">
                <Sparkles className="h-5 w-5 ml-2" />
                أنشئ سيرتك الذاتية مجاناً
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer محسن ومهني */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* القسم الرئيسي */}
        <div className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                  {language === 'ar' 
                    ? 'منصة ذكية وحديثة لإنشاء السير الذاتية الاحترافية باللغتين العربية والإنجليزية مع قوالب متنوعة وميزات متقدمة'
                    : 'Smart and modern platform for creating professional CVs in Arabic and English with diverse templates and advanced features'
                  }
                </p>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 border-0">
                    <Globe className="h-3 w-3 mr-1" />
                    {language === 'ar' ? 'دعم كامل للعربية' : 'Full Arabic Support'}
                  </Badge>
                  <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-0">
                    <Shield className="h-3 w-3 mr-1" />
                    {language === 'ar' ? 'آمن ومعتمد' : 'Secure & Trusted'}
                  </Badge>
                </div>
              </div>
              
              {/* روابط سريعة */}
              <div>
                <h4 className="text-lg font-semibold mb-6 text-white">
                  {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link href="/step-by-step" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center group">
                      <Sparkles className="h-4 w-4 mr-2 group-hover:text-blue-400" />
                      {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                    </Link>
                  </li>
                  <li>
                    <a href="#templates" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center group">
                      <Palette className="h-4 w-4 mr-2 group-hover:text-blue-400" />
                      {language === 'ar' ? 'القوالب المتاحة' : 'Available Templates'}
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center group">
                      <Zap className="h-4 w-4 mr-2 group-hover:text-blue-400" />
                      {language === 'ar' ? 'المميزات' : 'Features'}
                    </a>
                  </li>
                </ul>
              </div>
              
              {/* معلومات تقنية */}
              <div>
                <h4 className="text-lg font-semibold mb-6 text-white">
                  {language === 'ar' ? 'معلومات تقنية' : 'Technical Info'}
                </h4>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-lg p-4 border border-blue-500/20">
                    <h5 className="font-semibold text-blue-400 mb-2">
                      {language === 'ar' ? 'مطور ومصمم تطبيقات' : 'Developer & App Designer'}
                    </h5>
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
        </div>
        
        {/* شريط الحقوق */}
        <div className="border-t border-gray-700/50 py-6">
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

      {/* زر تسجيل ثابت للجوال */}
      <div className="fixed bottom-4 left-4 right-4 z-50 sm:hidden">
        <div className="flex gap-2">
          <Link href="/login" className="flex-1">
            <Button variant="outline" className="w-full h-12 bg-white/90 backdrop-blur-sm border-2 border-blue-200 text-blue-700 hover:bg-blue-50">
              <Shield className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
            </Button>
          </Link>
          <Link href="/register" className="flex-1">
            <Button className="w-full h-12 bg-green-600 hover:bg-green-700 shadow-lg">
              <Users className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'إنشاء حساب' : 'Sign Up'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}