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
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t('appTitle')}</h1>
                <p className="text-sm text-gray-600">{t('appSubtitle')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Link href="/login">
                <Button variant="outline">
                  {t('login')}
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline">
                  {t('register')}
                </Button>
              </Link>
              <Link href="/step-by-step">
                <Button>
                  {t('startNow')}
                  <ArrowLeft className={`h-4 w-4 ${direction === 'rtl' ? 'mr-2' : 'ml-2'}`} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              أنشئ سيرتك الذاتية 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {" "}الاحترافية
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              منصة ذكية وحديثة لإنشاء السير الذاتية باللغة العربية مع قوالب متنوعة وميزات احترافية تساعدك في الحصول على الوظيفة المناسبة
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/step-by-step">
                <Button size="lg" className="h-12 px-8">
                  <Sparkles className="h-5 w-5 ml-2" />
                  ابدأ إنشاء سيرتك الذاتية
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-12 px-8" onClick={handleLogin}>
                <Shield className="h-5 w-5 ml-2" />
                تسجيل الدخول
              </Button>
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
              { name: "كلاسيكي", desc: "تصميم تقليدي وأنيق", color: "blue" },
              { name: "عصري", desc: "أسلوب حديث ومبتكر", color: "green" },
              { name: "إبداعي", desc: "تصميم فني مميز", color: "purple" },
              { name: "مهني", desc: "طابع رسمي وجاد", color: "indigo" },
              { name: "بسيط", desc: "تصميم واضح ومباشر", color: "gray" },
              { name: "أنيق", desc: "لمسة راقية وفاخرة", color: "pink" }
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

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold">منشئ السير الذاتية</h3>
              </div>
              <p className="text-gray-400">
                منصة احترافية لإنشاء السير الذاتية باللغة العربية مع دعم كامل للتصميمات الحديثة
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">روابط مفيدة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">نصائح للسيرة الذاتية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">أمثلة ملهمة</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">الدعم الفني</a></li>
                <li><a href="#" className="hover:text-white transition-colors">اتصل بنا</a></li>
                <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 منشئ السير الذاتية. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}