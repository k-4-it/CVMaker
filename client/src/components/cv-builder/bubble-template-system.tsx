import React, { useState } from 'react';
import { useLanguage } from '@/contexts/language-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Star,
  CheckCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

// نوع القالب الواحد المجاني
interface Template {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: 'free';
  style: string;
  features: string[];
  featuresEn: string[];
  popularity: string;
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
    // قالب واحد مجاني فقط
    onSelectTemplate({
      id: template.id,
      name: template.name,
      category: 'free',
      premium: false,
      directCreate: true
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? 'منشئ السيرة الذاتية المجاني' : 'Free Resume Builder'}
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          {language === 'ar' 
            ? 'قالب احترافي واحد مجاني تماماً مع دعم كامل للعربية والإنجليزية'
            : 'One completely free professional template with full Arabic and English support'
          }
        </p>
        
        {/* Free Badge */}
        <div className="flex justify-center mt-6">
          <div className="bg-green-100 px-6 py-3 rounded-full border-2 border-green-300">
            <span className="text-green-800 font-bold text-lg">
              {language === 'ar' ? '🎉 مجاني تماماً - بلا حدود' : '🎉 Completely Free - No Limits'}
            </span>
          </div>
        </div>
      </div>

      {/* Single Template Display */}
      <div className="flex justify-center">
        {(() => {
          const template = singleTemplate;
          return (
            <Card 
              key={template.id} 
              className="relative transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer border-2 overflow-hidden group border-green-200 hover:border-green-400 max-w-md w-full"
            >
            {/* Free Badge */}
            <Badge className="absolute -top-2 -right-2 z-10 bg-green-500 text-white">
              <CheckCircle className="h-3 w-3 mr-1" />
              {language === 'ar' ? 'مجاني' : 'Free'}
            </Badge>

            {/* Popularity Badge */}
            <Badge className="absolute top-2 left-2 bg-blue-500 text-white text-xs z-10">
              <Star className="h-3 w-3 mr-1" />
              {template.popularity}
            </Badge>

            <CardHeader className="pb-3" onClick={() => handleTemplateSelect(template)}>
              {/* Template Preview Bubble */}
              <div className={`h-48 bg-gradient-to-br from-${template.gradientFrom} to-${template.gradientTo} rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden shadow-lg`}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <FileText className="h-20 w-20 text-white z-10 drop-shadow-lg" />

                {/* Floating Elements */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-white/40 rounded-full animate-bounce"></div>
                <div className="absolute top-1/2 left-2 w-1 h-1 bg-white/50 rounded-full"></div>
              </div>

              <CardTitle className="text-lg font-bold text-center text-green-900">
                {language === 'ar' ? template.name : template.nameEn}
              </CardTitle>
              
              <CardDescription className="text-sm text-center line-clamp-2 min-h-[2.5rem]">
                {language === 'ar' ? template.description : template.descriptionEn}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                {/* Style Badge */}
                <Badge variant="outline" className="w-full justify-center border-green-300 text-green-700">
                  {template.style}
                </Badge>

                {/* Features */}
                <div className="space-y-1">
                  {(language === 'ar' ? template.features : template.featuresEn).slice(0, 3).map((feature: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                      <Star className="h-3 w-3 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <Button 
                  onClick={() => handleTemplateSelect(template)}
                  className="w-full transition-all duration-300 bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'إنشاء مجاناً' : 'Create Free'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
            </Card>
          );
        })()}
      </div>

      {/* Bottom Notice */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6 text-center mt-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
          <Sparkles className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {language === 'ar' ? 'منصة مجانية تماماً' : 'Completely Free Platform'}
        </h3>
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-50 p-4 rounded-lg">
            <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <h4 className="font-semibold text-green-900 mb-2">
              {language === 'ar' ? 'قالب واحد احترافي' : 'One Professional Template'}
            </h4>
            <p className="text-green-800 text-sm">
              {language === 'ar' 
                ? 'قالب واحد احترافي متكامل مع دعم كامل للعربية والإنجليزية - مجاني تماماً بلا حدود'
                : 'One comprehensive professional template with full Arabic and English support - completely free with no limits'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BubbleTemplateSystem;