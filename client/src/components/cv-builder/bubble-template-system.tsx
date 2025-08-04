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
  
  // جميع القوالب (30 قالب) في عرض موحد
  const allTemplates: Template[] = [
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
      popularity: 'الأكثر استخداماً',
      gradientFrom: 'blue-400',
      gradientTo: 'blue-600'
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
      gradientFrom: 'green-400',
      gradientTo: 'green-600'
    },
    {
      id: 'creative-1',
      name: 'إبداعي',
      nameEn: 'Creative',
      description: 'تصميم فني مميز مع ألوان متدرجة',
      descriptionEn: 'Distinctive artistic design with gradients',
      category: 'free',
      style: 'إبداعي',
      features: ['تدرجات لونية', 'عناصر إبداعية', 'مناسب للفنون'],
      featuresEn: ['Color gradients', 'Creative elements', 'Suitable for arts'],
      gradientFrom: 'purple-400',
      gradientTo: 'purple-600'
    },
    {
      id: 'professional-1',
      name: 'مهني',
      nameEn: 'Professional',
      description: 'طابع رسمي وجاد مثالي للشركات',
      descriptionEn: 'Formal and serious character ideal for companies',
      category: 'free',
      style: 'رسمي',
      features: ['طابع مهني', 'تصميم محافظ', 'مناسب للشركات'],
      featuresEn: ['Professional character', 'Conservative design', 'Corporate-friendly'],
      gradientFrom: 'indigo-400',
      gradientTo: 'indigo-600'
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
      gradientFrom: 'gray-400',
      gradientTo: 'gray-600'
    },
    {
      id: 'elegant-1',
      name: 'أنيق',
      nameEn: 'Elegant',
      description: 'لمسة راقية وفاخرة مع تأثيرات بصرية',
      descriptionEn: 'Sophisticated and luxurious touch with visual effects',
      category: 'free',
      style: 'راقي',
      features: ['تدرجات أنيقة', 'تأثيرات بصرية', 'لمسة فاخرة'],
      featuresEn: ['Elegant gradients', 'Visual effects', 'Luxury touch'],
      gradientFrom: 'pink-400',
      gradientTo: 'pink-600'
    },

    // القوالب المدفوعة (24 قالب)
    // مهني وأعمال
    {
      id: 'executive-elite',
      name: 'تنفيذي نخبة',
      nameEn: 'Executive Elite',
      description: 'مصمم للمدراء التنفيذيين والقيادات العليا',
      descriptionEn: 'Designed for executives and senior leadership',
      category: 'premium',
      style: 'تنفيذي فاخر',
      features: ['تخطيط VIP', 'رسوم بيانية', 'قسم إنجازات'],
      featuresEn: ['VIP layout', 'Charts', 'Achievements section'],
      price: '2 ر.ع',
      priceEn: '2 OMR',
      gradientFrom: 'yellow-400',
      gradientTo: 'orange-500'
    },
    {
      id: 'corporate-master',
      name: 'شركات رئيسي',
      nameEn: 'Corporate Master',
      description: 'للعمل في الشركات الكبرى والمؤسسات',
      descriptionEn: 'For major corporations and institutions',
      category: 'premium',
      style: 'مؤسسي متقدم',
      features: ['تصميم مؤسسي', 'جدول زمني', 'رموز احترافية'],
      featuresEn: ['Corporate design', 'Timeline', 'Professional icons'],
      price: '1.5 ر.ع',
      priceEn: '1.5 OMR',
      gradientFrom: 'blue-500',
      gradientTo: 'indigo-600'
    },
    {
      id: 'business-premium',
      name: 'أعمال بريميوم',
      nameEn: 'Business Premium',
      description: 'تصميم راقي لرجال الأعمال والمستثمرين',
      descriptionEn: 'Elegant design for businesspeople and investors',
      category: 'premium',
      style: 'أعمال فاخر',
      features: ['لمسة ذهبية', 'تخطيط متقدم', 'قسم استثمارات'],
      featuresEn: ['Golden touch', 'Advanced layout', 'Investments section'],
      price: '2.5 ر.ع',
      priceEn: '2.5 OMR',
      gradientFrom: 'yellow-500',
      gradientTo: 'yellow-600'
    },
    {
      id: 'royal-executive',
      name: 'تنفيذي ملكي',
      nameEn: 'Royal Executive',
      description: 'للشخصيات البارزة ورجال الأعمال الكبار',
      descriptionEn: 'For prominent figures and major businesspeople',
      category: 'premium',
      style: 'ملكي فاخر',
      features: ['طابع ملكي', 'تصميم VIP', 'لمسات فضية'],
      featuresEn: ['Royal character', 'VIP design', 'Silver touches'],
      price: '3 ر.ع',
      priceEn: '3 OMR',
      gradientFrom: 'purple-500',
      gradientTo: 'purple-700'
    },
    {
      id: 'diamond-elite',
      name: 'نخبة الماس',
      nameEn: 'Diamond Elite',
      description: 'الأرقى والأفخم للمدراء التنفيذيين',
      descriptionEn: 'Most luxurious for top executives',
      category: 'premium',
      style: 'ماسي مطلق',
      features: ['لمعة الماس', 'تصميم كريستالي', 'فخامة مطلقة'],
      featuresEn: ['Diamond shine', 'Crystal design', 'Absolute luxury'],
      price: '4 ر.ع',
      priceEn: '4 OMR',
      gradientFrom: 'cyan-400',
      gradientTo: 'blue-500'
    },

    // إبداعي وفني
    {
      id: 'creative-artist',
      name: 'فنان مبدع',
      nameEn: 'Creative Artist',
      description: 'للمصممين والفنانين والمبدعين',
      descriptionEn: 'For designers, artists, and creatives',
      category: 'premium',
      style: 'فني متقدم',
      features: ['تصميم فني', 'معرض أعمال', 'ألوان جريئة'],
      featuresEn: ['Artistic design', 'Portfolio gallery', 'Bold colors'],
      price: '1.8 ر.ع',
      priceEn: '1.8 OMR',
      gradientFrom: 'pink-400',
      gradientTo: 'rose-500'
    },
    {
      id: 'designer-portfolio',
      name: 'محفظة مصمم',
      nameEn: 'Designer Portfolio',
      description: 'متخصص في عرض الأعمال الإبداعية',
      descriptionEn: 'Specialized in showcasing creative works',
      category: 'premium',
      style: 'محفظة إبداعية',
      features: ['تدرجات لونية', 'عرض مشاريع', 'تخطيط إبداعي'],
      featuresEn: ['Color gradients', 'Project showcase', 'Creative layout'],
      price: '2.2 ر.ع',
      priceEn: '2.2 OMR',
      gradientFrom: 'violet-400',
      gradientTo: 'purple-500'
    },
    {
      id: 'artistic-vision',
      name: 'رؤية فنية',
      nameEn: 'Artistic Vision',
      description: 'للفنانين التشكيليين والمعماريين',
      descriptionEn: 'For visual artists and architects',
      category: 'premium',
      style: 'فني بصري',
      features: ['تصميم بصري', 'مساحات إبداعية', 'تفاصيل فنية'],
      featuresEn: ['Visual design', 'Creative spaces', 'Artistic details'],
      price: '2 ر.ع',
      priceEn: '2 OMR',
      gradientFrom: 'emerald-400',
      gradientTo: 'teal-500'
    },
    {
      id: 'multimedia-artist',
      name: 'فنان متعدد الوسائط',
      nameEn: 'Multimedia Artist',
      description: 'للعاملين في الإعلام والمحتوى الرقمي',
      descriptionEn: 'For media and digital content professionals',
      category: 'premium',
      style: 'وسائط متعددة',
      features: ['قسم وسائط', 'عرض محتوى', 'تصميم ديناميكي'],
      featuresEn: ['Media section', 'Content showcase', 'Dynamic design'],
      price: '1.7 ر.ع',
      priceEn: '1.7 OMR',
      gradientFrom: 'red-400',
      gradientTo: 'pink-500'
    },
    {
      id: 'creative-modern',
      name: 'إبداعي حديث',
      nameEn: 'Creative Modern',
      description: 'دمج الحداثة مع الإبداع الفني',
      descriptionEn: 'Merging modernity with artistic creativity',
      category: 'premium',
      style: 'إبداعي هجين',
      features: ['تصميم هجين', 'عناصر تفاعلية', 'ألوان متدرجة'],
      featuresEn: ['Hybrid design', 'Interactive elements', 'Gradient colors'],
      price: '1.9 ر.ع',
      priceEn: '1.9 OMR',
      gradientFrom: 'orange-400',
      gradientTo: 'red-500'
    },

    // تقني وبرمجة
    {
      id: 'tech-innovator',
      name: 'مبتكر تقني',
      nameEn: 'Tech Innovator',
      description: 'للمطورين والمهندسين التقنيين',
      descriptionEn: 'For developers and technical engineers',
      category: 'premium',
      style: 'تقني متقدم',
      features: ['كود ملون', 'مهارات تقنية', 'مشاريع GitHub'],
      featuresEn: ['Colored code', 'Technical skills', 'GitHub projects'],
      price: '1.6 ر.ع',
      priceEn: '1.6 OMR',
      gradientFrom: 'green-500',
      gradientTo: 'emerald-600'
    },
    {
      id: 'software-engineer',
      name: 'مهندس برمجيات',
      nameEn: 'Software Engineer',
      description: 'متخصص في هندسة البرمجيات',
      descriptionEn: 'Specialized in software engineering',
      category: 'premium',
      style: 'هندسة برمجية',
      features: ['رسوم بيانية', 'أكواد تقنية', 'مخططات معمارية'],
      featuresEn: ['Charts', 'Technical codes', 'Architecture diagrams'],
      price: '2.1 ر.ع',
      priceEn: '2.1 OMR',
      gradientFrom: 'blue-500',
      gradientTo: 'cyan-600'
    },
    {
      id: 'data-scientist',
      name: 'عالم بيانات',
      nameEn: 'Data Scientist',
      description: 'للعاملين في علوم البيانات والذكاء الاصطناعي',
      descriptionEn: 'For data science and AI professionals',
      category: 'premium',
      style: 'علوم البيانات',
      features: ['رسوم بيانات', 'نماذج AI', 'تحليل إحصائي'],
      featuresEn: ['Data charts', 'AI models', 'Statistical analysis'],
      price: '2.3 ر.ع',
      priceEn: '2.3 OMR',
      gradientFrom: 'purple-500',
      gradientTo: 'indigo-600'
    },
    {
      id: 'fullstack-dev',
      name: 'مطور شامل',
      nameEn: 'Fullstack Developer',
      description: 'للمطورين الشاملين (Frontend & Backend)',
      descriptionEn: 'For fullstack developers (Frontend & Backend)',
      category: 'premium',
      style: 'تطوير شامل',
      features: ['تقنيات متعددة', 'مشاريع شاملة', 'معمارية النظم'],
      featuresEn: ['Multiple technologies', 'Full projects', 'System architecture'],
      price: '2 ر.ع',
      priceEn: '2 OMR',
      gradientFrom: 'teal-500',
      gradientTo: 'green-600'
    },
    {
      id: 'devops-engineer',
      name: 'مهندس DevOps',
      nameEn: 'DevOps Engineer',
      description: 'للمتخصصين في DevOps والبنية التحتية',
      descriptionEn: 'For DevOps and infrastructure specialists',
      category: 'premium',
      style: 'DevOps متقدم',
      features: ['أدوات DevOps', 'مخططات البنية', 'أتمتة العمليات'],
      featuresEn: ['DevOps tools', 'Infrastructure diagrams', 'Process automation'],
      price: '1.8 ر.ع',
      priceEn: '1.8 OMR',
      gradientFrom: 'orange-500',
      gradientTo: 'yellow-600'
    },

    // أكاديمي وبحثي
    {
      id: 'academic-scholar',
      name: 'باحث أكاديمي',
      nameEn: 'Academic Scholar',
      description: 'للأكاديميين والباحثين في الجامعات',
      descriptionEn: 'For academics and university researchers',
      category: 'premium',
      style: 'أكاديمي متقدم',
      features: ['قائمة منشورات', 'أبحاث علمية', 'مؤتمرات'],
      featuresEn: ['Publications list', 'Scientific research', 'Conferences'],
      price: '1.4 ر.ع',
      priceEn: '1.4 OMR',
      gradientFrom: 'slate-500',
      gradientTo: 'gray-600'
    },
    {
      id: 'researcher-pro',
      name: 'باحث محترف',
      nameEn: 'Professional Researcher',
      description: 'للباحثين في المؤسسات البحثية',
      descriptionEn: 'For researchers in research institutions',
      category: 'premium',
      style: 'بحثي احترافي',
      features: ['مشاريع بحثية', 'منح دراسية', 'تعاون دولي'],
      featuresEn: ['Research projects', 'Scholarships', 'International collaboration'],
      price: '1.5 ر.ع',
      priceEn: '1.5 OMR',
      gradientFrom: 'indigo-500',
      gradientTo: 'blue-600'
    },
    {
      id: 'professor-elite',
      name: 'أستاذ نخبة',
      nameEn: 'Elite Professor',
      description: 'للأساتذة الجامعيين والمحاضرين',
      descriptionEn: 'For university professors and lecturers',
      category: 'premium',
      style: 'أستاذية متميزة',
      features: ['خبرة تدريسية', 'منشورات أكاديمية', 'إشراف طلابي'],
      featuresEn: ['Teaching experience', 'Academic publications', 'Student supervision'],
      price: '1.7 ر.ع',
      priceEn: '1.7 OMR',
      gradientFrom: 'emerald-500',
      gradientTo: 'teal-600'
    },
    {
      id: 'scientist-modern',
      name: 'عالم حديث',
      nameEn: 'Modern Scientist',
      description: 'للعلماء في التخصصات الحديثة',
      descriptionEn: 'For scientists in modern specializations',
      category: 'premium',
      style: 'علمي حديث',
      features: ['اكتشافات علمية', 'براءات اختراع', 'تقنيات متقدمة'],
      featuresEn: ['Scientific discoveries', 'Patents', 'Advanced technologies'],
      price: '1.6 ر.ع',
      priceEn: '1.6 OMR',
      gradientFrom: 'cyan-500',
      gradientTo: 'blue-600'
    },

    // ريادي وناشئ
    {
      id: 'startup-founder',
      name: 'مؤسس ناشئة',
      nameEn: 'Startup Founder',
      description: 'لرواد الأعمال ومؤسسي الشركات الناشئة',
      descriptionEn: 'For entrepreneurs and startup founders',
      category: 'premium',
      style: 'ريادي ديناميكي',
      features: ['رؤية ريادية', 'مشاريع ناشئة', 'نمو سريع'],
      featuresEn: ['Entrepreneurial vision', 'Startup projects', 'Rapid growth'],
      price: '1.9 ر.ع',
      priceEn: '1.9 OMR',
      gradientFrom: 'red-500',
      gradientTo: 'pink-600'
    },
    {
      id: 'innovator-pro',
      name: 'مبتكر محترف',
      nameEn: 'Professional Innovator',
      description: 'للمبتكرين في التكنولوجيا والأعمال',
      descriptionEn: 'For innovators in technology and business',
      category: 'premium',
      style: 'ابتكاري متقدم',
      features: ['أفكار مبتكرة', 'حلول تقنية', 'رؤية مستقبلية'],
      featuresEn: ['Innovative ideas', 'Technical solutions', 'Future vision'],
      price: '2.1 ر.ع',
      priceEn: '2.1 OMR',
      gradientFrom: 'violet-500',
      gradientTo: 'purple-600'
    },
    {
      id: 'disruptor-elite',
      name: 'مُغير نخبة',
      nameEn: 'Elite Disruptor',
      description: 'للذين يغيرون قواعد اللعبة في الأسواق',
      descriptionEn: 'For game-changers in markets',
      category: 'premium',
      style: 'تغيير جذري',
      features: ['تغيير جذري', 'ثورة صناعية', 'قيادة السوق'],
      featuresEn: ['Radical change', 'Industrial revolution', 'Market leadership'],
      price: '2.8 ر.ع',
      priceEn: '2.8 OMR',
      gradientFrom: 'orange-500',
      gradientTo: 'red-600'
    },
    {
      id: 'venture-master',
      name: 'رائد استثماري',
      nameEn: 'Venture Master',
      description: 'للمتخصصين في الاستثمار الجريء',
      descriptionEn: 'For venture capital specialists',
      category: 'premium',
      style: 'استثماري متقدم',
      features: ['استثمارات جريئة', 'محفظة شركات', 'عوائد مضاعفة'],
      featuresEn: ['Venture investments', 'Company portfolio', 'Multiplied returns'],
      price: '2.5 ر.ع',
      priceEn: '2.5 OMR',
      gradientFrom: 'emerald-500',
      gradientTo: 'green-600'
    },
    {
      id: 'tech-entrepreneur',
      name: 'رائد تقني',
      nameEn: 'Tech Entrepreneur',
      description: 'لرواد الأعمال في التكنولوجيا',
      descriptionEn: 'For technology entrepreneurs',
      category: 'premium',
      style: 'ريادة تقنية',
      features: ['تقنيات ثورية', 'منصات رقمية', 'ابتكار مستمر'],
      featuresEn: ['Revolutionary technologies', 'Digital platforms', 'Continuous innovation'],
      price: '2.2 ر.ع',
      priceEn: '2.2 OMR',
      gradientFrom: 'blue-500',
      gradientTo: 'indigo-600'
    }
  ];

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