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


      {/* Hero Section - محسن بالكامل للأجهزة المختلفة */}
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 px-3 sm:px-4 md:px-6 lg:px-8 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/40"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            {/* Main headline with responsive typography */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-6 sm:mb-8 md:mb-10 leading-tight tracking-tight">
              {language === 'ar' ? (
                <>
                  <span className="block mb-2 sm:mb-3">أنشئ سيرتك الذاتية</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 animate-pulse">
                    الاحترافية
                  </span>
                </>
              ) : (
                <>
                  <span className="block mb-2 sm:mb-3">Create Your</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 animate-pulse">
                    Professional CV
                  </span>
                </>
              )}
            </h1>
            
            {/* Subtitle with improved readability */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 sm:mb-10 md:mb-12 leading-relaxed max-w-3xl mx-auto px-2 sm:px-4">
              {language === 'ar' 
                ? 'منصة ذكية وحديثة لإنشاء السير الذاتية باللغة العربية والإنجليزية مع قوالب متنوعة وميزات احترافية تساعدك في الحصول على الوظيفة المناسبة'
                : 'Smart and modern platform for creating CVs in Arabic and English with diverse templates and professional features to help you get the right job'
              }
            </p>
            
            {/* أزرار الإجراءات - محسنة بالكامل */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 px-2 sm:px-4">
              <Link href="/cv-builder" className="w-full sm:w-auto">
                <button className="group relative w-full sm:w-auto bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <div className="flex items-center justify-center gap-3 relative z-10">
                    <Sparkles className="h-6 w-6 sm:h-7 sm:w-7 animate-pulse" />
                    <span>{language === 'ar' ? 'ابدأ إنشاء سيرتك الذاتية' : 'Start Creating Your CV'}</span>
                  </div>
                </button>
              </Link>
              
              <div className="flex gap-3 sm:gap-4 w-full sm:w-auto">
                <Link href="/login" className="flex-1 sm:flex-none">
                  <button className="w-full sm:w-auto bg-white/80 backdrop-blur-sm hover:bg-white text-gray-800 border-2 border-gray-200 hover:border-gray-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-200 hover:shadow-lg">
                    <div className="flex items-center justify-center gap-2">
                      <Shield className="h-5 w-5" />
                      <span>{language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
                    </div>
                  </button>
                </Link>
                <Link href="/register" className="flex-1 sm:flex-none">
                  <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-200 hover:shadow-lg">
                    <div className="flex items-center justify-center gap-2">
                      <Users className="h-5 w-5" />
                      <span>{language === 'ar' ? 'تسجيل مجاني' : 'Free Registration'}</span>
                    </div>
                  </button>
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
                  {language === 'ar' ? '30 قالب' : '30 Templates'}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'احترافية ومتخصصة' : 'Professional & specialized'}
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

      {/* Free Platform Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              {language === 'ar' ? '🎉 منصة مجانية تماماً' : '🎉 Completely Free Platform'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'قالب واحد احترافي مع دعم كامل للعربية والإنجليزية - مجاني تماماً بلا حدود أو قيود'
                : 'One professional template with full Arabic and English support - completely free with no limits or restrictions'
              }
            </p>
          </div>

          {/* Single Free Plan */}
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-green-400">
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <FileText className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'مجاني تماماً' : 'Completely Free'}
                </h3>
                <div className="text-5xl font-bold text-green-600 mb-6">
                  {language === 'ar' ? '0 ر.ع' : '0 OMR'}
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700 text-lg">
                    {language === 'ar' ? 'قالب احترافي واحد' : 'One professional template'}
                  </span>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700 text-lg">
                    {language === 'ar' ? 'دعم كامل للعربية والإنجليزية' : 'Full Arabic & English support'}
                  </span>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700 text-lg">
                    {language === 'ar' ? 'تصدير عالي الجودة' : 'High quality export'}
                  </span>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700 text-lg">
                    {language === 'ar' ? 'بلا حدود أو قيود' : 'No limits or restrictions'}
                  </span>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700 text-lg">
                    {language === 'ar' ? 'سهل الاستخدام' : 'Easy to use'}
                  </span>
                </li>
              </ul>
              
              <Link href="/cv-builder">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-3">
                  {language === 'ar' ? 'ابدأ الآن مجاناً' : 'Start Now For Free'}
                </Button>
              </Link>
            </div>
          </div>

          {/* Developer Info */}
          <div className="mt-12 p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {language === 'ar' ? 'معلومات المطور' : 'Developer Information'}
            </h3>
            <div className="text-gray-600 space-y-1">
              <p><strong>{language === 'ar' ? 'المطور:' : 'Developer:'}</strong> Khalid Al-Bahri</p>
              <p><strong>{language === 'ar' ? 'الموقع:' : 'Location:'}</strong> OMAN - Muscat</p>
              <p><strong>{language === 'ar' ? 'الدعم الفني:' : 'Technical Support:'}</strong> 93320777 - 77277708</p>
              <p className="text-sm text-gray-500 mt-4">
                © 2025 {language === 'ar' ? 'منشئ السير الذاتية. جميع الحقوق محفوظة' : 'CV Builder. All rights reserved'}
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            {language === 'ar' ? 'ابدأ رحلتك المهنية اليوم' : 'Start Your Career Journey Today'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language === 'ar' 
              ? 'انضم إلى آلاف المستخدمين الذين حصلوا على وظائف أحلامهم باستخدام منصتنا'
              : 'Join thousands of users who got their dream jobs using our platform'
            }
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/cv-builder">
              <Button size="lg" variant="secondary" className="h-12 px-8">
                <Sparkles className="h-5 w-5 ml-2" />
                {language === 'ar' ? 'أنشئ سيرتك الذاتية مجاناً' : 'Create Your CV for Free'}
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