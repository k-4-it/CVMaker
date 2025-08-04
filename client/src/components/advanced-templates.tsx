import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Star, Zap, Palette, Crown, Sparkles, Award, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface AdvancedTemplate {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  category: 'premium' | 'creative' | 'executive' | 'modern';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  colorTheme: string;
  features: {
    ar: string[];
    en: string[];
  };
  icon: React.ComponentType<any>;
  gradient: string;
  preview?: string;
}

const advancedTemplates: AdvancedTemplate[] = [
  {
    id: 'executive-pro',
    nameAr: 'المدير التنفيذي',
    nameEn: 'Executive Pro',
    descriptionAr: 'قالب متطور للمناصب الإدارية العليا والمدراء التنفيذيين',
    descriptionEn: 'Advanced template for senior management and executive positions',
    category: 'executive',
    difficulty: 'advanced',
    colorTheme: 'slate',
    features: {
      ar: ['تخطيط متطور', 'رسوم بيانية', 'قسم الإنجازات', 'تصميم فاخر'],
      en: ['Advanced layout', 'Charts & graphs', 'Achievements section', 'Luxury design']
    },
    icon: Crown,
    gradient: 'from-slate-600 to-gray-800'
  },
  {
    id: 'creative-artist',
    nameAr: 'الفنان المبدع',
    nameEn: 'Creative Artist',
    descriptionAr: 'قالب إبداعي للمصممين والفنانين والمبدعين',
    descriptionEn: 'Creative template for designers, artists and creative professionals',
    category: 'creative',
    difficulty: 'intermediate',
    colorTheme: 'rainbow',
    features: {
      ar: ['ألوان متدرجة', 'معرض أعمال', 'تصميم فني', 'قسم الإبداع'],
      en: ['Gradient colors', 'Portfolio section', 'Artistic design', 'Creativity showcase']
    },
    icon: Palette,
    gradient: 'from-purple-500 via-pink-500 to-red-500'
  },
  {
    id: 'tech-innovator',
    nameAr: 'المبتكر التقني',
    nameEn: 'Tech Innovator',
    descriptionAr: 'قالب متقدم للمطورين والمهندسين والتقنيين',
    descriptionEn: 'Advanced template for developers, engineers and tech professionals',
    category: 'modern',
    difficulty: 'advanced',
    colorTheme: 'blue',
    features: {
      ar: ['أيقونات تقنية', 'مهارات برمجية', 'مشاريع تقنية', 'تصميم مستقبلي'],
      en: ['Tech icons', 'Programming skills', 'Technical projects', 'Futuristic design']
    },
    icon: Zap,
    gradient: 'from-blue-600 to-cyan-600'
  },
  {
    id: 'luxury-premium',
    nameAr: 'الفخامة المطلقة',
    nameEn: 'Luxury Premium',
    descriptionAr: 'قالب فاخر للمناصب الرفيعة والشخصيات المتميزة',
    descriptionEn: 'Luxury template for high-level positions and distinguished professionals',
    category: 'premium',
    difficulty: 'advanced',
    colorTheme: 'gold',
    features: {
      ar: ['تصميم ذهبي', 'خطوط فاخرة', 'حدود مزخرفة', 'لمسة أرستقراطية'],
      en: ['Golden design', 'Luxury fonts', 'Ornate borders', 'Aristocratic touch']
    },
    icon: Award,
    gradient: 'from-yellow-400 via-yellow-500 to-yellow-600'
  },
  {
    id: 'startup-founder',
    nameAr: 'مؤسس الشركات',
    nameEn: 'Startup Founder',
    descriptionAr: 'قالب ديناميكي لمؤسسي الشركات والمشاريع الناشئة',
    descriptionEn: 'Dynamic template for startup founders and entrepreneurs',
    category: 'modern',
    difficulty: 'intermediate',
    colorTheme: 'green',
    features: {
      ar: ['رؤية الشركة', 'قصة النجاح', 'الاستثمارات', 'تصميم عصري'],
      en: ['Company vision', 'Success story', 'Investments', 'Modern design']
    },
    icon: Target,
    gradient: 'from-green-500 to-emerald-600'
  },
  {
    id: 'academic-scholar',
    nameAr: 'الباحث الأكاديمي',
    nameEn: 'Academic Scholar',
    descriptionAr: 'قالب متخصص للأكاديميين والباحثين والدكاترة',
    descriptionEn: 'Specialized template for academics, researchers and scholars',
    category: 'premium',
    difficulty: 'advanced',
    colorTheme: 'indigo',
    features: {
      ar: ['المنشورات العلمية', 'الأبحاث', 'المؤتمرات', 'التصميم الأكاديمي'],
      en: ['Publications', 'Research', 'Conferences', 'Academic design']
    },
    icon: Star,
    gradient: 'from-indigo-600 to-purple-600'
  }
];

interface AdvancedTemplatesProps {
  onSelectTemplate: (templateId: string) => void;
  selectedTemplate?: string;
}

export function AdvancedTemplates({ onSelectTemplate, selectedTemplate }: AdvancedTemplatesProps) {
  const { language } = useLanguage();

  const getCategoryName = (category: string) => {
    const names = {
      premium: language === 'ar' ? 'مميز' : 'Premium',
      creative: language === 'ar' ? 'إبداعي' : 'Creative',
      executive: language === 'ar' ? 'تنفيذي' : 'Executive',
      modern: language === 'ar' ? 'عصري' : 'Modern'
    };
    return names[category as keyof typeof names] || category;
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      beginner: 'bg-green-100 text-green-800',
      intermediate: 'bg-yellow-100 text-yellow-800',
      advanced: 'bg-red-100 text-red-800'
    };
    return colors[difficulty as keyof typeof colors] || colors.beginner;
  };

  const getDifficultyName = (difficulty: string) => {
    const names = {
      beginner: language === 'ar' ? 'مبتدئ' : 'Beginner',
      intermediate: language === 'ar' ? 'متوسط' : 'Intermediate',
      advanced: language === 'ar' ? 'متقدم' : 'Advanced'
    };
    return names[difficulty as keyof typeof names] || difficulty;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? 'القوالب المتقدمة' : 'Advanced Templates'}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === 'ar' 
            ? 'اختر من مجموعتنا المتقدمة من القوالب المتخصصة والمصممة لكل مجال مهني'
            : 'Choose from our advanced collection of specialized templates designed for every professional field'
          }
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advancedTemplates.map((template) => {
          const IconComponent = template.icon;
          const isSelected = selectedTemplate === template.id;
          
          return (
            <Card 
              key={template.id} 
              className={`group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 ${
                isSelected ? 'border-blue-500 shadow-lg ring-2 ring-blue-200' : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onSelectTemplate(template.id)}
            >
              <CardHeader className="pb-3">
                {/* Template Preview */}
                <div className={`h-32 bg-gradient-to-br ${template.gradient} rounded-lg mb-4 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <IconComponent className="h-12 w-12 text-white relative z-10" />
                  <div className="absolute top-2 right-2">
                    <Badge className={getDifficultyColor(template.difficulty)}>
                      {getDifficultyName(template.difficulty)}
                    </Badge>
                  </div>
                </div>

                {/* Template Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {language === 'ar' ? template.nameAr : template.nameEn}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {getCategoryName(template.category)}
                    </Badge>
                  </div>
                  
                  <CardDescription className="text-sm line-clamp-2">
                    {language === 'ar' ? template.descriptionAr : template.descriptionEn}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Features */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-gray-700">
                    {language === 'ar' ? 'المميزات:' : 'Features:'}
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {(language === 'ar' ? template.features.ar : template.features.en).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Sparkles className="h-3 w-3 text-blue-500" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  className={`w-full mt-4 transition-all duration-200 ${
                    isSelected 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTemplate(template.id);
                  }}
                >
                  {isSelected 
                    ? (language === 'ar' ? 'محدد' : 'Selected')
                    : (language === 'ar' ? 'اختيار' : 'Select')
                  }
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Premium Notice */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 text-center">
        <Crown className="h-8 w-8 text-blue-600 mx-auto mb-3" />
        <h3 className="font-bold text-lg text-gray-900 mb-2">
          {language === 'ar' ? 'قوالب متقدمة حصرية' : 'Exclusive Advanced Templates'}
        </h3>
        <p className="text-gray-600 mb-4">
          {language === 'ar' 
            ? 'هذه القوالب المتقدمة مصممة خصيصاً للمحترفين الذين يسعون للتميز في مجالهم'
            : 'These advanced templates are specially designed for professionals seeking excellence in their field'
          }
        </p>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          {language === 'ar' ? 'متاح للمستخدمين المسجلين' : 'Available for registered users'}
        </Badge>
      </div>
    </div>
  );
}

export default AdvancedTemplates;