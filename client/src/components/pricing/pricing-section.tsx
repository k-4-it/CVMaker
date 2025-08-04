import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Sparkles, FileText, PenTool } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { Link } from 'wouter';

const PricingSection = () => {
  const { language } = useLanguage();

  const plans = [
    {
      id: 'free',
      name: language === 'ar' ? 'مجاني' : 'Free',
      price: language === 'ar' ? '0 ر.ع' : '0 OMR',
      description: language === 'ar' ? 'ابدأ رحلتك المهنية' : 'Start your career journey',
      features: [
        language === 'ar' ? 'قالب واحد أساسي' : 'One basic template',
        language === 'ar' ? 'تنزيل PDF بسيط' : 'Simple PDF download', 
        language === 'ar' ? 'واجهة عربية/إنجليزية' : 'Arabic/English interface',
        language === 'ar' ? 'حفظ السيرة الذاتية' : 'Save your CV'
      ],
      buttonText: language === 'ar' ? 'ابدأ مجانًا' : 'Start Free',
      buttonVariant: 'outline' as const,
      icon: FileText,
      popular: false
    },
    {
      id: 'monthly',
      name: language === 'ar' ? 'اشتراك شهري' : 'Monthly Subscription',
      price: language === 'ar' ? '2 - 4 ر.ع / شهر' : '2 - 4 OMR / month',
      description: language === 'ar' ? 'الأكثر شيوعاً للمحترفين' : 'Most popular for professionals',
      features: [
        language === 'ar' ? 'الوصول لجميع القوالب' : 'Access to all templates',
        language === 'ar' ? 'ألوان وتصميمات غير محدودة' : 'Unlimited colors and designs',
        language === 'ar' ? 'تنزيل PDF احترافي' : 'Professional PDF download',
        language === 'ar' ? 'تحديثات مستمرة' : 'Continuous updates',
        language === 'ar' ? 'دعم فني مجاني' : 'Free technical support'
      ],
      buttonText: language === 'ar' ? 'اشترك الآن' : 'Subscribe Now',
      buttonVariant: 'default' as const,
      icon: Star,
      popular: true
    },
    {
      id: 'template',
      name: language === 'ar' ? 'شراء قالب منفصل' : 'Buy Individual Template',
      price: language === 'ar' ? '0.8 - 2 ر.ع' : '0.8 - 2 OMR',
      description: language === 'ar' ? 'دفع لمرة واحدة' : 'One-time payment',
      features: [
        language === 'ar' ? 'شراء قالب CV واحد' : 'Buy one CV template',
        language === 'ar' ? 'دفع لمرة واحدة' : 'One-time payment',
        language === 'ar' ? 'تخصيص الألوان' : 'Color customization',
        language === 'ar' ? 'تنزيل فوري' : 'Instant download'
      ],
      buttonText: language === 'ar' ? 'شراء الآن' : 'Buy Now',
      buttonVariant: 'outline' as const,
      icon: Sparkles,
      popular: false
    },
    {
      id: 'writing',
      name: language === 'ar' ? 'خدمة كتابة سيرة' : 'Professional CV Writing',
      price: language === 'ar' ? '8 - 20 ر.ع' : '8 - 20 OMR',
      description: language === 'ar' ? 'خدمة احترافية مخصصة' : 'Professional customized service',
      features: [
        language === 'ar' ? 'كتابة سيرة ذاتية احترافية' : 'Professional CV writing',
        language === 'ar' ? 'تحسين اللغة والمهارات' : 'Language and skills optimization',
        language === 'ar' ? 'استشارة مهنية' : 'Professional consultation',
        language === 'ar' ? 'مراجعة شاملة' : 'Comprehensive review',
        language === 'ar' ? 'ضمان الجودة' : 'Quality guarantee'
      ],
      buttonText: language === 'ar' ? 'اطلب الخدمة' : 'Request Service',
      buttonVariant: 'outline' as const,
      icon: PenTool,
      popular: false
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            💼 {language === 'ar' ? 'خطط التسعير' : 'Pricing Plans'}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'اختر الخطة المناسبة لاحتياجاتك المهنية وابدأ في إنشاء سيرة ذاتية استثنائية'
              : 'Choose the plan that fits your professional needs and start creating an exceptional CV'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id} 
                className={`relative transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  plan.popular 
                    ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                    : 'hover:border-blue-300'
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1">
                    {language === 'ar' ? 'الأكثر شيوعاً' : 'Most Popular'}
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <div className={`p-3 rounded-full ${
                      plan.popular ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'
                    }`}>
                      <IconComponent className={`h-6 w-6 ${
                        plan.popular ? 'text-white' : 'text-gray-600 dark:text-gray-300'
                      }`} />
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {plan.price}
                  </div>
                  <CardDescription className="text-sm">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.id === 'free' ? '/register' : '/payment'}>
                    <Button 
                      variant={plan.buttonVariant}
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : ''
                      }`}
                    >
                      {plan.buttonText}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Information */}
        <div className="mt-12 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-4xl mx-auto shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {language === 'ar' ? 'لماذا تختار منصتنا؟' : 'Why Choose Our Platform?'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-blue-600 text-2xl mb-2">🎨</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {language === 'ar' ? 'تصميمات احترافية' : 'Professional Designs'}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {language === 'ar' 
                    ? 'أكثر من 12 قالب مصمم بعناية من قبل خبراء التوظيف'
                    : 'Over 12 carefully designed templates by recruitment experts'
                  }
                </p>
              </div>
              <div>
                <div className="text-blue-600 text-2xl mb-2">🤖</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {language === 'ar' ? 'ذكاء اصطناعي' : 'AI-Powered'}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {language === 'ar' 
                    ? 'تحسين المحتوى باستخدام الذكاء الاصطناعي لزيادة فرص القبول'
                    : 'AI-powered content optimization to increase acceptance chances'
                  }
                </p>
              </div>
              <div>
                <div className="text-blue-600 text-2xl mb-2">🌍</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {language === 'ar' ? 'دعم ثنائي اللغة' : 'Bilingual Support'}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {language === 'ar' 
                    ? 'دعم كامل للعربية والإنجليزية مع التوجه الصحيح للنص'
                    : 'Full Arabic and English support with proper text direction'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {language === 'ar' ? 'هل تحتاج مساعدة؟ تواصل معنا:' : 'Need help? Contact us:'} 
            <span className="font-semibold text-blue-600"> 93320777 - 77277708</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            © 2025 {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'} - 
            {language === 'ar' ? 'المطور: خالد البحري - عُمان، مسقط' : 'Developer: Khalid Al-Bahri - Oman, Muscat'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;