import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Crown, 
  Star,
  CheckCircle,
  Lock,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useState } from 'react';

interface Template {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: 'free' | 'premium';
  style: string;
  features: string[];
  featuresEn: string[];
  price?: string;
  priceEn?: string;
  popularity?: string;
  gradientFrom: string;
  gradientTo: string;
}

const BubbleTemplateSystem = ({ cvData, onSelectTemplate }: any) => {
  const { language } = useLanguage();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  
  // قالب واحد مجاني فقط
  const singleTemplate: Template = {
    id: 'professional-free',
    name: 'سيرة ذاتية احترافية',
    nameEn: 'Professional Resume',
    description: 'قالب احترافي شامل مع دعم كامل للعربية والإنجليزية',
    descriptionEn: 'Comprehensive professional template with full Arabic and English support',
    category: 'free',
    style: 'احترافي متكامل',
    features: [
      'دعم كامل للعربية والإنجليزية', 
      'تصميم احترافي ومتخصص',
      'قوالب متعددة التخطيط',
      'تصدير عالي الجودة',
      'سهل التخصيص',
      'متوافق مع جميع الأجهزة'
    ],
    featuresEn: [
      'Full Arabic and English support',
      'Professional and specialized design', 
      'Multiple layout templates',
      'High quality export',
      'Easy to customize',
      'Compatible with all devices'
    ],
    popularity: 'مجاني تماماً',
    gradientFrom: 'green-500',
    gradientTo: 'blue-600'
  };

  const handleTemplateSelect = (template: Template) => {
    if (template.category === 'free') {
      // توجيه مباشر للإنشاء للقوالب المجانية
      onSelectTemplate({
        id: template.id,
        name: template.name,
        category: template.category,
        premium: false,
        directCreate: true
      });
    } else {
      // توجيه للإنشاء مع علامة أنه مدفوع (سيتم السؤال عن الشراء قبل التحميل/الحفظ)
      onSelectTemplate({
        id: template.id,
        name: template.name,
        category: template.category,
        premium: true,
        price: template.price,
        requiresPurchase: true
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? 'جميع القوالب المتاحة' : 'All Available Templates'}
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          {language === 'ar' 
            ? '30 قالب احترافي في عرض موحد - القوالب المجانية تأخذك مباشرة للإنشاء، والمدفوعة تتطلب الشراء قبل التحميل'
            : '30 professional templates in unified display - Free templates take you directly to creation, premium ones require purchase before download'
          }
        </p>
        
        {/* Stats */}
        <div className="flex justify-center gap-6 mt-6">
          <div className="bg-green-100 px-4 py-2 rounded-full">
            <span className="text-green-800 font-semibold">
              {language === 'ar' ? '6 قوالب مجانية' : '6 Free Templates'}
            </span>
          </div>
          <div className="bg-yellow-100 px-4 py-2 rounded-full">
            <span className="text-yellow-800 font-semibold">
              {language === 'ar' ? '24 قالب مدفوع' : '24 Premium Templates'}
            </span>
          </div>
        </div>
      </div>

      {/* Templates Grid - Bubble Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allTemplates.map((template) => (
          <Card 
            key={template.id} 
            className={`relative transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer border-2 overflow-hidden group ${
              template.category === 'free' 
                ? 'border-green-200 hover:border-green-400' 
                : 'border-yellow-200 hover:border-yellow-400'
            }`}
          >
            {/* Badge */}
            <Badge className={`absolute -top-2 -right-2 z-10 ${
              template.category === 'free' 
                ? 'bg-green-500 text-white' 
                : 'bg-yellow-500 text-black'
            }`}>
              {template.category === 'free' ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {language === 'ar' ? 'مجاني' : 'Free'}
                </>
              ) : (
                <>
                  <Crown className="h-3 w-3 mr-1" />
                  {language === 'ar' ? template.price : template.priceEn}
                </>
              )}
            </Badge>

            {/* Popularity Badge */}
            {template.popularity && (
              <Badge className="absolute top-2 left-2 bg-blue-500 text-white text-xs z-10">
                <Star className="h-3 w-3 mr-1" />
                {template.popularity}
              </Badge>
            )}

            <CardHeader className="pb-3" onClick={() => handleTemplateSelect(template)}>
              {/* Template Preview Bubble */}
              <div className={`h-48 bg-gradient-to-br from-${template.gradientFrom} to-${template.gradientTo} rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden shadow-lg`}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <FileText className="h-20 w-20 text-white z-10 drop-shadow-lg" />
                
                {/* Lock Icon for Premium */}
                {template.category === 'premium' && (
                  <Lock className="absolute top-3 right-3 h-5 w-5 text-white/80 z-10" />
                )}

                {/* Floating Elements */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-white/40 rounded-full animate-bounce"></div>
                <div className="absolute top-1/2 left-2 w-1 h-1 bg-white/50 rounded-full"></div>
              </div>

              <CardTitle className={`text-lg font-bold text-center ${
                template.category === 'free' ? 'text-green-900' : 'text-yellow-900'
              }`}>
                {language === 'ar' ? template.name : template.nameEn}
              </CardTitle>
              
              <CardDescription className="text-sm text-center line-clamp-2 min-h-[2.5rem]">
                {language === 'ar' ? template.description : template.descriptionEn}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                {/* Style Badge */}
                <Badge variant="outline" className={`w-full justify-center ${
                  template.category === 'free' 
                    ? 'border-green-300 text-green-700' 
                    : 'border-yellow-300 text-yellow-700'
                }`}>
                  {template.style}
                </Badge>

                {/* Features */}
                <div className="space-y-1">
                  {(language === 'ar' ? template.features : template.featuresEn).slice(0, 2).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                      <Star className={`h-3 w-3 ${
                        template.category === 'free' ? 'text-green-500' : 'text-yellow-500'
                      }`} />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <Button 
                  onClick={() => handleTemplateSelect(template)}
                  className={`w-full transition-all duration-300 ${
                    template.category === 'free'
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white'
                  }`}
                >
                  {template.category === 'free' ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {language === 'ar' ? 'إنشاء مجاناً' : 'Create Free'}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      {language === 'ar' ? 'إنشاء واشتري' : 'Create & Buy'}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Notice */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 text-center mt-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
          <Crown className="h-8 w-8 text-yellow-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {language === 'ar' ? 'كيف يعمل النظام؟' : 'How Does the System Work?'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <h4 className="font-semibold text-green-900 mb-2">
              {language === 'ar' ? 'القوالب المجانية' : 'Free Templates'}
            </h4>
            <p className="text-green-800 text-sm">
              {language === 'ar' 
                ? 'اضغط على القالب المجاني واذهب مباشرة لإنشاء سيرتك الذاتية وتحميلها'
                : 'Click on free template and go directly to create and download your CV'
              }
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <Crown className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
            <h4 className="font-semibold text-yellow-900 mb-2">
              {language === 'ar' ? 'القوالب المدفوعة' : 'Premium Templates'}
            </h4>
            <p className="text-yellow-800 text-sm">
              {language === 'ar' 
                ? 'اضغط على القالب المدفوع وأنشئ سيرتك، ثم ادفع قبل التحميل أو الحفظ'
                : 'Click on premium template and create your CV, then pay before download or save'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BubbleTemplateSystem;