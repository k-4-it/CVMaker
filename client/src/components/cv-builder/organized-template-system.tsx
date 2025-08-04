import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Crown, 
  Star,
  CheckCircle,
  Lock,
  Sparkles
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
  preview: string;
  popularity?: string;
}

const OrganizedTemplateSystem = ({ cvData, onSelectTemplate }: any) => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'free' | 'premium'>('free');
  
  // 6 قوالب مجانية أساسية + 24 قالب مدفوع متقدم
  const templates: Template[] = [
    // القوالب المجانية (6 قوالب)
    {
      id: 'classic-1',
      name: 'كلاسيكي',
      nameEn: 'Classic',
      description: 'تصميم تقليدي وأنيق مناسب لجميع المجالات',
      descriptionEn: 'Traditional and elegant design suitable for all fields',
      category: 'free',
      style: 'تقليدي',
      features: ['تخطيط منظم', 'سهل القراءة', 'مناسب للطباعة'],
      featuresEn: ['Organized layout', 'Easy to read', 'Print-friendly'],
      preview: '/templates/classic-1.jpg',
      popularity: 'الأكثر استخداماً'
    },
    {
      id: 'modern-1',
      name: 'عصري',
      nameEn: 'Modern',
      description: 'أسلوب حديث ومبتكر مع خطوط جانبية ملونة',
      descriptionEn: 'Modern and innovative style with colored side lines',
      category: 'free',
      style: 'حديث',
      features: ['تصميم حديث', 'ألوان متوازنة', 'تخطيط مرن'],
      featuresEn: ['Modern design', 'Balanced colors', 'Flexible layout'],
      preview: '/templates/modern-1.jpg'
    },
    {
      id: 'creative-1',
      name: 'إبداعي',
      nameEn: 'Creative',
      description: 'تصميم فني مميز مع ألوان متدرجة وأشكال حديثة',
      descriptionEn: 'Distinctive artistic design with gradients and modern shapes',
      category: 'free',
      style: 'إبداعي',
      features: ['تدرجات لونية', 'عناصر إبداعية', 'مناسب للمجالات الفنية'],
      featuresEn: ['Color gradients', 'Creative elements', 'Suitable for artistic fields'],
      preview: '/templates/creative-1.jpg'
    },
    {
      id: 'professional-1',
      name: 'مهني',
      nameEn: 'Professional',
      description: 'طابع رسمي وجاد مثالي للشركات والوظائف الحكومية',
      descriptionEn: 'Formal and serious character ideal for companies and government jobs',
      category: 'free',
      style: 'رسمي',
      features: ['طابع مهني', 'تصميم محافظ', 'مناسب للشركات'],
      featuresEn: ['Professional character', 'Conservative design', 'Corporate-friendly'],
      preview: '/templates/professional-1.jpg'
    },
    {
      id: 'minimal-1',
      name: 'بسيط',
      nameEn: 'Minimal',
      description: 'تصميم واضح ومباشر يركز على المحتوى',
      descriptionEn: 'Clear and direct design focusing on content',
      category: 'free',
      style: 'بسيط',
      features: ['تصميم نظيف', 'تركيز على المحتوى', 'سهل التخصيص'],
      featuresEn: ['Clean design', 'Content-focused', 'Easy to customize'],
      preview: '/templates/minimal-1.jpg'
    },
    {
      id: 'elegant-1',
      name: 'أنيق',
      nameEn: 'Elegant',
      description: 'لمسة راقية وفاخرة مع تدرجات لونية وتأثيرات بصرية',
      descriptionEn: 'Sophisticated and luxurious touch with color gradients and visual effects',
      category: 'free',
      style: 'راقي',
      features: ['تدرجات أنيقة', 'تأثيرات بصرية', 'لمسة فاخرة'],
      featuresEn: ['Elegant gradients', 'Visual effects', 'Luxury touch'],
      preview: '/templates/elegant-1.jpg'
    },

    // القوالب المدفوعة المتقدمة (24 قالب)
    // مهني وأعمال (5 قوالب)
    {
      id: 'executive-elite',
      name: 'تنفيذي نخبة',
      nameEn: 'Executive Elite',
      description: 'مصمم للمدراء التنفيذيين والقيادات العليا',
      descriptionEn: 'Designed for executives and senior leadership',
      category: 'premium',
      style: 'تنفيذي فاخر',
      features: ['تخطيط VIP', 'رسوم بيانية', 'قسم إنجازات', 'ألوان ذهبية'],
      featuresEn: ['VIP layout', 'Charts', 'Achievements section', 'Golden colors'],
      preview: '/templates/executive-elite.jpg'
    },
    {
      id: 'corporate-master',
      name: 'شركات رئيسي',
      nameEn: 'Corporate Master',
      description: 'للعمل في الشركات الكبرى والمؤسسات',
      descriptionEn: 'For major corporations and institutions',
      category: 'premium',
      style: 'مؤسسي متقدم',
      features: ['تصميم مؤسسي', 'جدول زمني', 'رموز احترافية', 'مخططات'],
      featuresEn: ['Corporate design', 'Timeline', 'Professional icons', 'Charts'],
      preview: '/templates/corporate-master.jpg'
    },
    {
      id: 'business-premium',
      name: 'أعمال بريميوم',
      nameEn: 'Business Premium',
      description: 'تصميم راقي لرجال الأعمال والمستثمرين',
      descriptionEn: 'Elegant design for businesspeople and investors',
      category: 'premium',
      style: 'أعمال فاخر',
      features: ['لمسة ذهبية', 'تخطيط متقدم', 'قسم استثمارات', 'تأثيرات معدنية'],
      featuresEn: ['Golden touch', 'Advanced layout', 'Investments section', 'Metallic effects'],
      preview: '/templates/business-premium.jpg'
    },
    {
      id: 'royal-executive',
      name: 'تنفيذي ملكي',
      nameEn: 'Royal Executive',
      description: 'للشخصيات البارزة ورجال الأعمال الكبار',
      descriptionEn: 'For prominent figures and major businesspeople',
      category: 'premium',
      style: 'ملكي فاخر',
      features: ['طابع ملكي', 'تصميم VIP', 'لمسات فضية', 'تفاصيل مترفة'],
      featuresEn: ['Royal character', 'VIP design', 'Silver touches', 'Luxurious details'],
      preview: '/templates/royal-executive.jpg'
    },
    {
      id: 'diamond-elite',
      name: 'نخبة الماس',
      nameEn: 'Diamond Elite',
      description: 'الأرقى والأفخم للمدراء التنفيذيين',
      descriptionEn: 'Most luxurious for top executives',
      category: 'premium',
      style: 'ماسي مطلق',
      features: ['لمعة الماس', 'تصميم كريستالي', 'فخامة مطلقة', 'تأثيرات ضوئية'],
      featuresEn: ['Diamond shine', 'Crystal design', 'Absolute luxury', 'Light effects'],
      preview: '/templates/diamond-elite.jpg'
    },

    // إبداعي وفني (5 قوالب)
    {
      id: 'creative-artist',
      name: 'فنان مبدع',
      nameEn: 'Creative Artist',
      description: 'للمصممين والفنانين والمبدعين',
      descriptionEn: 'For designers, artists, and creatives',
      category: 'premium',
      style: 'فني متقدم',
      features: ['تصميم فني', 'معرض أعمال', 'ألوان جريئة', 'عناصر إبداعية'],
      featuresEn: ['Artistic design', 'Portfolio gallery', 'Bold colors', 'Creative elements'],
      preview: '/templates/creative-artist.jpg'
    },
    {
      id: 'designer-portfolio',
      name: 'محفظة مصمم',
      nameEn: 'Designer Portfolio',
      description: 'متخصص في عرض الأعمال الإبداعية',
      descriptionEn: 'Specialized in showcasing creative works',
      category: 'premium',
      style: 'محفظة إبداعية',
      features: ['تدرجات لونية', 'عرض مشاريع', 'تخطيط إبداعي', 'معرض بصري'],
      featuresEn: ['Color gradients', 'Project showcase', 'Creative layout', 'Visual gallery'],
      preview: '/templates/designer-portfolio.jpg'
    },
    {
      id: 'artistic-vision',
      name: 'رؤية فنية',
      nameEn: 'Artistic Vision',
      description: 'للفنانين التشكيليين والمعماريين',
      descriptionEn: 'For visual artists and architects',
      category: 'premium',
      style: 'فني بصري',
      features: ['تصميم بصري', 'مساحات إبداعية', 'تفاصيل فنية', 'ألوان متقدمة'],
      featuresEn: ['Visual design', 'Creative spaces', 'Artistic details', 'Advanced colors'],
      preview: '/templates/artistic-vision.jpg'
    },
    {
      id: 'multimedia-artist',
      name: 'فنان متعدد الوسائط',
      nameEn: 'Multimedia Artist',
      description: 'للعاملين في الإعلام والمحتوى الرقمي',
      descriptionEn: 'For media and digital content professionals',
      category: 'premium',
      style: 'وسائط متعددة',
      features: ['قسم وسائط', 'عرض محتوى', 'تصميم ديناميكي', 'تفاعل بصري'],
      featuresEn: ['Media section', 'Content showcase', 'Dynamic design', 'Visual interaction'],
      preview: '/templates/multimedia-artist.jpg'
    },
    {
      id: 'creative-modern',
      name: 'إبداعي حديث',
      nameEn: 'Creative Modern',
      description: 'دمج الحداثة مع الإبداع الفني',
      descriptionEn: 'Merging modernity with artistic creativity',
      category: 'premium',
      style: 'إبداعي هجين',
      features: ['تصميم هجين', 'عناصر تفاعلية', 'ألوان متدرجة', 'حداثة فنية'],
      featuresEn: ['Hybrid design', 'Interactive elements', 'Gradient colors', 'Artistic modernity'],
      preview: '/templates/creative-modern.jpg'
    },

    // تقني وبرمجة (5 قوالب)
    {
      id: 'tech-innovator',
      name: 'مبتكر تقني',
      nameEn: 'Tech Innovator',
      description: 'للمطورين والمهندسين التقنيين',
      descriptionEn: 'For developers and technical engineers',
      category: 'premium',
      style: 'تقني متقدم',
      features: ['كود ملون', 'مهارات تقنية', 'مشاريع GitHub', 'رسوم بيانية'],
      featuresEn: ['Colored code', 'Technical skills', 'GitHub projects', 'Charts'],
      preview: '/templates/tech-innovator.jpg'
    },
    {
      id: 'software-engineer',
      name: 'مهندس برمجيات',
      nameEn: 'Software Engineer',
      description: 'متخصص في هندسة البرمجيات',
      descriptionEn: 'Specialized in software engineering',
      category: 'premium',
      style: 'هندسة برمجية',
      features: ['رسوم بيانية', 'أكواد تقنية', 'مخططات معمارية', 'تقنيات متقدمة'],
      featuresEn: ['Charts', 'Technical codes', 'Architecture diagrams', 'Advanced technologies'],
      preview: '/templates/software-engineer.jpg'
    },
    {
      id: 'data-scientist',
      name: 'عالم بيانات',
      nameEn: 'Data Scientist',
      description: 'للعاملين في علوم البيانات والذكاء الاصطناعي',
      descriptionEn: 'For data science and AI professionals',
      category: 'premium',
      style: 'علوم البيانات',
      features: ['رسوم بيانات', 'نماذج AI', 'تحليل إحصائي', 'مخططات تفاعلية'],
      featuresEn: ['Data charts', 'AI models', 'Statistical analysis', 'Interactive diagrams'],
      preview: '/templates/data-scientist.jpg'
    },
    {
      id: 'fullstack-dev',
      name: 'مطور شامل',
      nameEn: 'Fullstack Developer',
      description: 'للمطورين الشاملين (Frontend & Backend)',
      descriptionEn: 'For fullstack developers (Frontend & Backend)',
      category: 'premium',
      style: 'تطوير شامل',
      features: ['تقنيات متعددة', 'مشاريع شاملة', 'معمارية النظم', 'حزمة تقنية'],
      featuresEn: ['Multiple technologies', 'Full projects', 'System architecture', 'Tech stack'],
      preview: '/templates/fullstack-dev.jpg'
    },
    {
      id: 'devops-engineer',
      name: 'مهندس DevOps',
      nameEn: 'DevOps Engineer',
      description: 'للمتخصصين في DevOps والبنية التحتية',
      descriptionEn: 'For DevOps and infrastructure specialists',
      category: 'premium',
      style: 'DevOps متقدم',
      features: ['أدوات DevOps', 'مخططات البنية', 'أتمتة العمليات', 'سحابة تقنية'],
      featuresEn: ['DevOps tools', 'Infrastructure diagrams', 'Process automation', 'Cloud tech'],
      preview: '/templates/devops-engineer.jpg'
    },

    // أكاديمي وبحثي (4 قوالب)
    {
      id: 'academic-scholar',
      name: 'باحث أكاديمي',
      nameEn: 'Academic Scholar',
      description: 'للأكاديميين والباحثين في الجامعات',
      descriptionEn: 'For academics and university researchers',
      category: 'premium',
      style: 'أكاديمي متقدم',
      features: ['قائمة منشورات', 'أبحاث علمية', 'مؤتمرات', 'إنجازات أكاديمية'],
      featuresEn: ['Publications list', 'Scientific research', 'Conferences', 'Academic achievements'],
      preview: '/templates/academic-scholar.jpg'
    },
    {
      id: 'researcher-pro',
      name: 'باحث محترف',
      nameEn: 'Professional Researcher',
      description: 'للباحثين في المؤسسات البحثية',
      descriptionEn: 'For researchers in research institutions',
      category: 'premium',
      style: 'بحثي احترافي',
      features: ['مشاريع بحثية', 'منح دراسية', 'تعاون دولي', 'نتائج بحثية'],
      featuresEn: ['Research projects', 'Scholarships', 'International collaboration', 'Research results'],
      preview: '/templates/researcher-pro.jpg'
    },
    {
      id: 'professor-elite',
      name: 'أستاذ نخبة',
      nameEn: 'Elite Professor',
      description: 'للأساتذة الجامعيين والمحاضرين',
      descriptionEn: 'For university professors and lecturers',
      category: 'premium',
      style: 'أستاذية متميزة',
      features: ['خبرة تدريسية', 'منشورات أكاديمية', 'إشراف طلابي', 'جوائز تعليمية'],
      featuresEn: ['Teaching experience', 'Academic publications', 'Student supervision', 'Teaching awards'],
      preview: '/templates/professor-elite.jpg'
    },
    {
      id: 'scientist-modern',
      name: 'عالم حديث',
      nameEn: 'Modern Scientist',
      description: 'للعلماء في التخصصات الحديثة',
      descriptionEn: 'For scientists in modern specializations',
      category: 'premium',
      style: 'علمي حديث',
      features: ['اكتشافات علمية', 'براءات اختراع', 'تقنيات متقدمة', 'نشر دولي'],
      featuresEn: ['Scientific discoveries', 'Patents', 'Advanced technologies', 'International publications'],
      preview: '/templates/scientist-modern.jpg'
    },

    // ريادي وناشئ (5 قوالب)
    {
      id: 'startup-founder',
      name: 'مؤسس ناشئة',
      nameEn: 'Startup Founder',
      description: 'لرواد الأعمال ومؤسسي الشركات الناشئة',
      descriptionEn: 'For entrepreneurs and startup founders',
      category: 'premium',
      style: 'ريادي ديناميكي',
      features: ['رؤية ريادية', 'مشاريع ناشئة', 'نمو سريع', 'استثمارات'],
      featuresEn: ['Entrepreneurial vision', 'Startup projects', 'Rapid growth', 'Investments'],
      preview: '/templates/startup-founder.jpg'
    },
    {
      id: 'innovator-pro',
      name: 'مبتكر محترف',
      nameEn: 'Professional Innovator',
      description: 'للمبتكرين في التكنولوجيا والأعمال',
      descriptionEn: 'For innovators in technology and business',
      category: 'premium',
      style: 'ابتكاري متقدم',
      features: ['أفكار مبتكرة', 'حلول تقنية', 'رؤية مستقبلية', 'تطوير منتجات'],
      featuresEn: ['Innovative ideas', 'Technical solutions', 'Future vision', 'Product development'],
      preview: '/templates/innovator-pro.jpg'
    },
    {
      id: 'disruptor-elite',
      name: 'مُغير نخبة',
      nameEn: 'Elite Disruptor',
      description: 'للذين يغيرون قواعد اللعبة في الأسواق',
      descriptionEn: 'For game-changers in markets',
      category: 'premium',
      style: 'تغيير جذري',
      features: ['تغيير جذري', 'ثورة صناعية', 'قيادة السوق', 'ابتكار مؤثر'],
      featuresEn: ['Radical change', 'Industrial revolution', 'Market leadership', 'Impactful innovation'],
      preview: '/templates/disruptor-elite.jpg'
    },
    {
      id: 'venture-master',
      name: 'رائد استثماري',
      nameEn: 'Venture Master',
      description: 'للمتخصصين في الاستثمار الجريء',
      descriptionEn: 'For venture capital specialists',
      category: 'premium',
      style: 'استثماري متقدم',
      features: ['استثمارات جريئة', 'محفظة شركات', 'عوائد مضاعفة', 'شراكات استراتيجية'],
      featuresEn: ['Venture investments', 'Company portfolio', 'Multiplied returns', 'Strategic partnerships'],
      preview: '/templates/venture-master.jpg'
    },
    {
      id: 'tech-entrepreneur',
      name: 'رائد تقني',
      nameEn: 'Tech Entrepreneur',
      description: 'لرواد الأعمال في التكنولوجيا',
      descriptionEn: 'For technology entrepreneurs',
      category: 'premium',
      style: 'ريادة تقنية',
      features: ['تقنيات ثورية', 'منصات رقمية', 'ابتكار مستمر', 'نمو تقني'],
      featuresEn: ['Revolutionary technologies', 'Digital platforms', 'Continuous innovation', 'Tech growth'],
      preview: '/templates/tech-entrepreneur.jpg'
    }
  ];

  const freeTemplates = templates.filter(t => t.category === 'free');
  const premiumTemplates = templates.filter(t => t.category === 'premium');

  const handleTemplateSelect = (template: Template) => {
    onSelectTemplate({
      id: template.id,
      name: template.name,
      category: template.category,
      premium: template.category === 'premium'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? 'قائمة القوالب المرتبة' : 'Organized Template List'}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === 'ar' 
            ? '30 قالب مرتب بعناية بين المجاني والمدفوع لتناسب جميع التخصصات والمستويات المهنية'
            : '30 carefully organized templates between free and premium to suit all specializations and professional levels'
          }
        </p>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={(value) => setSelectedCategory(value as 'free' | 'premium')}>
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="free" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            {language === 'ar' ? 'قوالب مجانية (6)' : 'Free Templates (6)'}
          </TabsTrigger>
          <TabsTrigger value="premium" className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-yellow-500" />
            {language === 'ar' ? 'قوالب مدفوعة (24)' : 'Premium Templates (24)'}
          </TabsTrigger>
        </TabsList>

        {/* Free Templates */}
        <TabsContent value="free" className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <h3 className="font-semibold text-green-900">
                {language === 'ar' ? 'القوالب المجانية' : 'Free Templates'}
              </h3>
            </div>
            <p className="text-green-800 text-sm">
              {language === 'ar' 
                ? '6 قوالب أساسية متاحة مجاناً مع ألوان أساسية وتخطيط بسيط'
                : '6 basic templates available for free with basic colors and simple layout'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freeTemplates.map((template) => (
              <Card 
                key={template.id} 
                className="relative transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer border-2 border-green-200"
              >
                <Badge className="absolute -top-2 -right-2 bg-green-500 text-white z-10">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {language === 'ar' ? 'مجاني' : 'Free'}
                </Badge>

                <CardHeader onClick={() => handleTemplateSelect(template)}>
                  <div className="h-40 bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <FileText className="h-16 w-16 text-green-600" />
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20"></div>
                  </div>
                  <CardTitle className="text-lg text-green-900">
                    {language === 'ar' ? template.name : template.nameEn}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {language === 'ar' ? template.description : template.descriptionEn}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {/* Features */}
                    <div className="space-y-1">
                      {(language === 'ar' ? template.features : template.featuresEn).slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                          <Star className="h-3 w-3 text-green-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {template.popularity && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {template.popularity}
                      </Badge>
                    )}

                    <Button 
                      onClick={() => handleTemplateSelect(template)}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {language === 'ar' ? 'استخدام مجاناً' : 'Use for Free'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Premium Templates */}
        <TabsContent value="premium" className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              <h3 className="font-semibold text-yellow-900">
                {language === 'ar' ? 'القوالب المدفوعة المتقدمة' : 'Advanced Premium Templates'}
              </h3>
            </div>
            <p className="text-yellow-800 text-sm mb-3">
              {language === 'ar' 
                ? '24 قالب احترافي متخصص مع خيارات تخصيص متقدمة وميزات حصرية'
                : '24 specialized professional templates with advanced customization options and exclusive features'
              }
            </p>
            <div className="flex items-center gap-3 text-sm">
              <Badge className="bg-yellow-600 text-white">
                {language === 'ar' ? '2-4 ر.ع شهرياً' : '2-4 OMR monthly'}
              </Badge>
              <span className="text-yellow-700">
                {language === 'ar' ? 'أو 0.8-2 ر.ع لكل قالب' : 'or 0.8-2 OMR per template'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumTemplates.map((template) => (
              <Card 
                key={template.id} 
                className="relative transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer border-2 border-yellow-200"
              >
                <Badge className="absolute -top-2 -right-2 bg-yellow-500 text-black z-10">
                  <Crown className="h-3 w-3 mr-1" />
                  {language === 'ar' ? 'مدفوع' : 'Premium'}
                </Badge>

                <CardHeader onClick={() => handleTemplateSelect(template)}>
                  <div className="h-40 bg-gradient-to-br from-yellow-100 to-orange-200 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <FileText className="h-16 w-16 text-yellow-600" />
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20"></div>
                    <Lock className="absolute top-2 right-2 h-4 w-4 text-yellow-600" />
                  </div>
                  <CardTitle className="text-lg text-yellow-900">
                    {language === 'ar' ? template.name : template.nameEn}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {language === 'ar' ? template.description : template.descriptionEn}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {/* Style Badge */}
                    <Badge variant="outline" className="border-yellow-300 text-yellow-700">
                      {template.style}
                    </Badge>

                    {/* Features */}
                    <div className="space-y-1">
                      {(language === 'ar' ? template.features : template.featuresEn).slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                          <Star className="h-3 w-3 text-yellow-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Button 
                      onClick={() => handleTemplateSelect(template)}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                    >
                      <Crown className="h-4 w-4 mr-2" />
                      {language === 'ar' ? 'ترقية للحصول عليه' : 'Upgrade to Get'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upgrade Notice */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6 text-center">
            <Crown className="h-8 w-8 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              {language === 'ar' ? 'اشترك في البريميوم' : 'Subscribe to Premium'}
            </h3>
            <p className="text-blue-800 mb-4">
              {language === 'ar' 
                ? 'احصل على جميع القوالب المتقدمة + ألوان متقدمة + خطوط احترافية + تخصيص كامل'
                : 'Get all advanced templates + premium colors + professional fonts + full customization'
              }
            </p>
            <div className="flex gap-3 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Sparkles className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'ترقية الآن' : 'Upgrade Now'}
              </Button>
              <Button variant="outline">
                {language === 'ar' ? 'مشاهدة الأسعار' : 'View Pricing'}
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrganizedTemplateSystem;