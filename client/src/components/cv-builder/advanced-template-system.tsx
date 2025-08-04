import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  FileText, 
  Palette, 
  Type, 
  Layout, 
  Crown, 
  Star,
  Sparkles,
  Briefcase,
  Code,
  Paintbrush,
  BookOpen,
  Users,
  Zap,
  Target,
  Heart,
  Layers,
  Mountain
} from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useState } from 'react';

interface TemplateCategory {
  id: string;
  name: string;
  nameEn: string;
  icon: any;
  templates: Template[];
  premium: boolean;
}

interface Template {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: string;
  premium: boolean;
  colors: string[];
  fonts: string[];
  preview: string;
  features: string[];
  featuresEn: string[];
}

interface ColorTheme {
  id: string;
  name: string;
  nameEn: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  premium: boolean;
}

interface FontFamily {
  id: string;
  name: string;
  family: string;
  preview: string;
  premium: boolean;
}

const AdvancedTemplateSystem = ({ cvData, onSelectTemplate }: any) => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('professional');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [customizationMode, setCustomizationMode] = useState(false);
  const [selectedColor, setSelectedColor] = useState('blue');
  const [selectedFont, setSelectedFont] = useState('inter');
  const [spacing, setSpacing] = useState([1]);
  const [cornerRadius, setCornerRadius] = useState([8]);

  // 30 Professional Templates organized by categories
  const templateCategories: TemplateCategory[] = [
    {
      id: 'professional',
      name: 'مهني وأعمال',
      nameEn: 'Professional & Business',
      icon: Briefcase,
      premium: false,
      templates: [
        {
          id: 'classic-pro',
          name: 'كلاسيكي محترف',
          nameEn: 'Classic Professional',
          description: 'تصميم تقليدي وأنيق للمناصب الإدارية',
          descriptionEn: 'Traditional elegant design for management positions',
          category: 'professional',
          premium: false,
          colors: ['blue', 'navy', 'gray'],
          fonts: ['inter', 'roboto'],
          preview: '/templates/classic-pro.jpg',
          features: ['تخطيط منظم', 'قسم للمهارات', 'تاريخ مهني'],
          featuresEn: ['Organized layout', 'Skills section', 'Career timeline']
        },
        {
          id: 'executive-elite',
          name: 'تنفيذي نخبة',
          nameEn: 'Executive Elite',
          description: 'مصمم للمدراء التنفيذيين والقيادات العليا',
          descriptionEn: 'Designed for executives and senior leadership',
          category: 'professional',
          premium: true,
          colors: ['gold', 'black', 'navy'],
          fonts: ['playfair', 'montserrat'],
          preview: '/templates/executive-elite.jpg',
          features: ['تخطيط VIP', 'رسوم بيانية', 'قسم إنجازات'],
          featuresEn: ['VIP layout', 'Charts', 'Achievements section']
        },
        {
          id: 'corporate-master',
          name: 'شركات رئيسي',
          nameEn: 'Corporate Master',
          description: 'للعمل في الشركات الكبرى والمؤسسات',
          descriptionEn: 'For major corporations and institutions',
          category: 'professional',
          premium: true,
          colors: ['blue', 'teal', 'purple'],
          fonts: ['inter', 'source-sans'],
          preview: '/templates/corporate-master.jpg',
          features: ['تصميم مؤسسي', 'جدول زمني', 'رموز احترافية'],
          featuresEn: ['Corporate design', 'Timeline', 'Professional icons']
        },
        {
          id: 'business-premium',
          name: 'أعمال بريميوم',
          nameEn: 'Business Premium',
          description: 'تصميم راقي لرجال الأعمال والمستثمرين',
          descriptionEn: 'Elegant design for businesspeople and investors',
          category: 'professional',
          premium: true,
          colors: ['gold', 'navy', 'emerald'],
          fonts: ['lora', 'inter'],
          preview: '/templates/business-premium.jpg',
          features: ['لمسة ذهبية', 'تخطيط متقدم', 'قسم استثمارات'],
          featuresEn: ['Golden touch', 'Advanced layout', 'Investments section']
        },
        {
          id: 'modern-corporate',
          name: 'شركات عصري',
          nameEn: 'Modern Corporate',
          description: 'تصميم حديث للشركات التقنية والناشئة',
          descriptionEn: 'Modern design for tech companies and startups',
          category: 'professional',
          premium: false,
          colors: ['blue', 'gray', 'green'],
          fonts: ['inter', 'roboto'],
          preview: '/templates/modern-corporate.jpg',
          features: ['تصميم نظيف', 'أيقونات حديثة', 'تخطيط مرن'],
          featuresEn: ['Clean design', 'Modern icons', 'Flexible layout']
        }
      ]
    },
    {
      id: 'creative',
      name: 'إبداعي وفني',
      nameEn: 'Creative & Artistic',
      icon: Paintbrush,
      premium: true,
      templates: [
        {
          id: 'creative-artist',
          name: 'فنان مبدع',
          nameEn: 'Creative Artist',
          description: 'للمصممين والفنانين والمبدعين',
          descriptionEn: 'For designers, artists, and creatives',
          category: 'creative',
          premium: true,
          colors: ['purple', 'pink', 'orange'],
          fonts: ['poppins', 'dancing-script'],
          preview: '/templates/creative-artist.jpg',
          features: ['تصميم فني', 'معرض أعمال', 'ألوان جريئة'],
          featuresEn: ['Artistic design', 'Portfolio gallery', 'Bold colors']
        },
        {
          id: 'designer-portfolio',
          name: 'محفظة مصمم',
          nameEn: 'Designer Portfolio',
          description: 'متخصص في عرض الأعمال الإبداعية',
          descriptionEn: 'Specialized in showcasing creative works',
          category: 'creative',
          premium: true,
          colors: ['gradient-sunset', 'gradient-ocean', 'gradient-forest'],
          fonts: ['montserrat', 'playfair'],
          preview: '/templates/designer-portfolio.jpg',
          features: ['تدرجات لونية', 'عرض مشاريع', 'تخطيط إبداعي'],
          featuresEn: ['Color gradients', 'Project showcase', 'Creative layout']
        },
        {
          id: 'artistic-vision',
          name: 'رؤية فنية',
          nameEn: 'Artistic Vision',
          description: 'للفنانين التشكيليين والمعماريين',
          descriptionEn: 'For visual artists and architects',
          category: 'creative',
          premium: true,
          colors: ['emerald', 'rose', 'amber'],
          fonts: ['playfair', 'lora'],
          preview: '/templates/artistic-vision.jpg',
          features: ['تصميم بصري', 'مساحات إبداعية', 'تفاصيل فنية'],
          featuresEn: ['Visual design', 'Creative spaces', 'Artistic details']
        },
        {
          id: 'creative-modern',
          name: 'إبداعي حديث',
          nameEn: 'Creative Modern',
          description: 'دمج الحداثة مع الإبداع الفني',
          descriptionEn: 'Merging modernity with artistic creativity',
          category: 'creative',
          premium: true,
          colors: ['cyan', 'violet', 'lime'],
          fonts: ['inter', 'dancing-script'],
          preview: '/templates/creative-modern.jpg',
          features: ['تصميم هجين', 'عناصر تفاعلية', 'ألوان متدرجة'],
          featuresEn: ['Hybrid design', 'Interactive elements', 'Gradient colors']
        },
        {
          id: 'multimedia-artist',
          name: 'فنان متعدد الوسائط',
          nameEn: 'Multimedia Artist',
          description: 'للعاملين في الإعلام والمحتوى الرقمي',
          descriptionEn: 'For media and digital content professionals',
          category: 'creative',
          premium: true,
          colors: ['red', 'orange', 'yellow'],
          fonts: ['poppins', 'roboto'],
          preview: '/templates/multimedia-artist.jpg',
          features: ['قسم وسائط', 'عرض محتوى', 'تصميم ديناميكي'],
          featuresEn: ['Media section', 'Content showcase', 'Dynamic design']
        }
      ]
    },
    {
      id: 'technical',
      name: 'تقني وبرمجة',
      nameEn: 'Technical & Programming',
      icon: Code,
      premium: true,
      templates: [
        {
          id: 'tech-innovator',
          name: 'مبتكر تقني',
          nameEn: 'Tech Innovator',
          description: 'للمطورين والمهندسين التقنيين',
          descriptionEn: 'For developers and technical engineers',
          category: 'technical',
          premium: true,
          colors: ['green', 'blue', 'gray'],
          fonts: ['fira-code', 'inter'],
          preview: '/templates/tech-innovator.jpg',
          features: ['كود ملون', 'مهارات تقنية', 'مشاريع GitHub'],
          featuresEn: ['Colored code', 'Technical skills', 'GitHub projects']
        },
        {
          id: 'software-engineer',
          name: 'مهندس برمجيات',
          nameEn: 'Software Engineer',
          description: 'متخصص في هندسة البرمجيات',
          descriptionEn: 'Specialized in software engineering',
          category: 'technical',
          premium: true,
          colors: ['blue', 'cyan', 'purple'],
          fonts: ['jetbrains-mono', 'inter'],
          preview: '/templates/software-engineer.jpg',
          features: ['رسوم بيانية', 'أكواد تقنية', 'مخططات معمارية'],
          featuresEn: ['Charts', 'Technical codes', 'Architecture diagrams']
        },
        {
          id: 'data-scientist',
          name: 'عالم بيانات',
          nameEn: 'Data Scientist',
          description: 'للعاملين في علوم البيانات والذكاء الاصطناعي',
          descriptionEn: 'For data science and AI professionals',
          category: 'technical',
          premium: true,
          colors: ['purple', 'blue', 'green'],
          fonts: ['source-code-pro', 'roboto'],
          preview: '/templates/data-scientist.jpg',
          features: ['رسوم بيانات', 'نماذج AI', 'تحليل إحصائي'],
          featuresEn: ['Data charts', 'AI models', 'Statistical analysis']
        },
        {
          id: 'fullstack-dev',
          name: 'مطور شامل',
          nameEn: 'Fullstack Developer',
          description: 'للمطورين الشاملين (Frontend & Backend)',
          descriptionEn: 'For fullstack developers (Frontend & Backend)',
          category: 'technical',
          premium: true,
          colors: ['orange', 'blue', 'green'],
          fonts: ['fira-code', 'inter'],
          preview: '/templates/fullstack-dev.jpg',
          features: ['تقنيات متعددة', 'مشاريع شاملة', 'معمارية النظم'],
          featuresEn: ['Multiple technologies', 'Full projects', 'System architecture']
        },
        {
          id: 'devops-engineer',
          name: 'مهندس DevOps',
          nameEn: 'DevOps Engineer',
          description: 'للمتخصصين في DevOps والبنية التحتية',
          descriptionEn: 'For DevOps and infrastructure specialists',
          category: 'technical',
          premium: true,
          colors: ['red', 'orange', 'gray'],
          fonts: ['ubuntu-mono', 'inter'],
          preview: '/templates/devops-engineer.jpg',
          features: ['أدوات DevOps', 'مخططات البنية', 'أتمتة العمليات'],
          featuresEn: ['DevOps tools', 'Infrastructure diagrams', 'Process automation']
        }
      ]
    },
    {
      id: 'academic',
      name: 'أكاديمي وبحثي',
      nameEn: 'Academic & Research',
      icon: BookOpen,
      premium: true,
      templates: [
        {
          id: 'academic-scholar',
          name: 'باحث أكاديمي',
          nameEn: 'Academic Scholar',
          description: 'للأكاديميين والباحثين في الجامعات',
          descriptionEn: 'For academics and university researchers',
          category: 'academic',
          premium: true,
          colors: ['navy', 'burgundy', 'forest'],
          fonts: ['times-new-roman', 'lora'],
          preview: '/templates/academic-scholar.jpg',
          features: ['قائمة منشورات', 'أبحاث علمية', 'مؤتمرات'],
          featuresEn: ['Publications list', 'Scientific research', 'Conferences']
        },
        {
          id: 'researcher-pro',
          name: 'باحث محترف',
          nameEn: 'Professional Researcher',
          description: 'للباحثين في المؤسسات البحثية',
          descriptionEn: 'For researchers in research institutions',
          category: 'academic',
          premium: true,
          colors: ['blue', 'teal', 'purple'],
          fonts: ['crimson-text', 'source-serif'],
          preview: '/templates/researcher-pro.jpg',
          features: ['مشاريع بحثية', 'منح دراسية', 'تعاون دولي'],
          featuresEn: ['Research projects', 'Scholarships', 'International collaboration']
        },
        {
          id: 'professor-elite',
          name: 'أستاذ نخبة',
          nameEn: 'Elite Professor',
          description: 'للأساتذة الجامعيين والمحاضرين',
          descriptionEn: 'For university professors and lecturers',
          category: 'academic',
          premium: true,
          colors: ['emerald', 'gold', 'navy'],
          fonts: ['playfair', 'crimson-text'],
          preview: '/templates/professor-elite.jpg',
          features: ['خبرة تدريسية', 'منشورات أكاديمية', 'إشراف طلابي'],
          featuresEn: ['Teaching experience', 'Academic publications', 'Student supervision']
        },
        {
          id: 'scientist-modern',
          name: 'عالم حديث',
          nameEn: 'Modern Scientist',
          description: 'للعلماء في التخصصات الحديثة',
          descriptionEn: 'For scientists in modern specializations',
          category: 'academic',
          premium: true,
          colors: ['cyan', 'purple', 'green'],
          fonts: ['source-serif', 'inter'],
          preview: '/templates/scientist-modern.jpg',
          features: ['اكتشافات علمية', 'براءات اختراع', 'تقنيات متقدمة'],
          featuresEn: ['Scientific discoveries', 'Patents', 'Advanced technologies']
        },
        {
          id: 'phd-candidate',
          name: 'مرشح دكتوراه',
          nameEn: 'PhD Candidate',
          description: 'لطلاب الدراسات العليا والباحثين الجدد',
          descriptionEn: 'For graduate students and new researchers',
          category: 'academic',
          premium: false,
          colors: ['blue', 'green', 'purple'],
          fonts: ['lora', 'source-serif'],
          preview: '/templates/phd-candidate.jpg',
          features: ['أطروحة دكتوراه', 'نشاطات أكاديمية', 'تدريب بحثي'],
          featuresEn: ['PhD thesis', 'Academic activities', 'Research training']
        }
      ]
    },
    {
      id: 'luxury',
      name: 'فاخر وراقي',
      nameEn: 'Luxury & Elegant',
      icon: Crown,
      premium: true,
      templates: [
        {
          id: 'luxury-premium',
          name: 'فاخر بريميوم',
          nameEn: 'Luxury Premium',
          description: 'تصميم فاخر للمناصب الرفيعة',
          descriptionEn: 'Luxury design for high-level positions',
          category: 'luxury',
          premium: true,
          colors: ['gold', 'black', 'white'],
          fonts: ['playfair', 'cormorant'],
          preview: '/templates/luxury-premium.jpg',
          features: ['تفاصيل ذهبية', 'تصميم راقي', 'لمسة فاخرة'],
          featuresEn: ['Golden details', 'Elegant design', 'Luxury touch']
        },
        {
          id: 'royal-executive',
          name: 'تنفيذي ملكي',
          nameEn: 'Royal Executive',
          description: 'للشخصيات البارزة ورجال الأعمال',
          descriptionEn: 'For prominent figures and businesspeople',
          category: 'luxury',
          premium: true,
          colors: ['royal-blue', 'gold', 'silver'],
          fonts: ['cinzel', 'playfair'],
          preview: '/templates/royal-executive.jpg',
          features: ['طابع ملكي', 'تصميم VIP', 'لمسات فضية'],
          featuresEn: ['Royal character', 'VIP design', 'Silver touches']
        },
        {
          id: 'diamond-elite',
          name: 'نخبة الماس',
          nameEn: 'Diamond Elite',
          description: 'الأرقى والأفخم للمدراء التنفيذيين',
          descriptionEn: 'Most luxurious for top executives',
          category: 'luxury',
          premium: true,
          colors: ['diamond-white', 'platinum', 'crystal-blue'],
          fonts: ['didot', 'playfair'],
          preview: '/templates/diamond-elite.jpg',
          features: ['لمعة الماس', 'تصميم كريستالي', 'فخامة مطلقة'],
          featuresEn: ['Diamond shine', 'Crystal design', 'Absolute luxury']
        },
        {
          id: 'platinum-pro',
          name: 'بلاتيني محترف',
          nameEn: 'Platinum Professional',
          description: 'بلاتينية للمحترفين المتميزين',
          descriptionEn: 'Platinum for distinguished professionals',
          category: 'luxury',
          premium: true,
          colors: ['platinum', 'black', 'white'],
          fonts: ['montserrat', 'lora'],
          preview: '/templates/platinum-pro.jpg',
          features: ['لمسة بلاتينية', 'تفاصيل معدنية', 'رقي مطلق'],
          featuresEn: ['Platinum touch', 'Metallic details', 'Absolute elegance']
        },
        {
          id: 'crystal-vision',
          name: 'رؤية كريستالية',
          nameEn: 'Crystal Vision',
          description: 'شفافية وصفاء في التصميم الفاخر',
          descriptionEn: 'Transparency and clarity in luxury design',
          category: 'luxury',
          premium: true,
          colors: ['crystal-clear', 'ice-blue', 'silver'],
          fonts: ['avenir', 'lato'],
          preview: '/templates/crystal-vision.jpg',
          features: ['شفافية كريستالية', 'تأثيرات ضوئية', 'نقاء تام'],
          featuresEn: ['Crystal transparency', 'Light effects', 'Perfect clarity']
        }
      ]
    },
    {
      id: 'startup',
      name: 'ريادي وناشئ',
      nameEn: 'Startup & Entrepreneurial',
      icon: Zap,
      premium: true,
      templates: [
        {
          id: 'startup-founder',
          name: 'مؤسس ناشئة',
          nameEn: 'Startup Founder',
          description: 'لرواد الأعمال ومؤسسي الشركات الناشئة',
          descriptionEn: 'For entrepreneurs and startup founders',
          category: 'startup',
          premium: true,
          colors: ['orange', 'blue', 'green'],
          fonts: ['inter', 'poppins'],
          preview: '/templates/startup-founder.jpg',
          features: ['رؤية ريادية', 'مشاريع ناشئة', 'نمو سريع'],
          featuresEn: ['Entrepreneurial vision', 'Startup projects', 'Rapid growth']
        },
        {
          id: 'innovator-pro',
          name: 'مبتكر محترف',
          nameEn: 'Professional Innovator',
          description: 'للمبتكرين في التكنولوجيا والأعمال',
          descriptionEn: 'For innovators in technology and business',
          category: 'startup',
          premium: true,
          colors: ['purple', 'cyan', 'lime'],
          fonts: ['roboto', 'open-sans'],
          preview: '/templates/innovator-pro.jpg',
          features: ['أفكار مبتكرة', 'حلول تقنية', 'رؤية مستقبلية'],
          featuresEn: ['Innovative ideas', 'Technical solutions', 'Future vision']
        },
        {
          id: 'disruptor-elite',
          name: 'مُغير نخبة',
          nameEn: 'Elite Disruptor',
          description: 'للذين يغيرون قواعد اللعبة في الأسواق',
          descriptionEn: 'For game-changers in markets',
          category: 'startup',
          premium: true,
          colors: ['red', 'black', 'gold'],
          fonts: ['montserrat', 'oswald'],
          preview: '/templates/disruptor-elite.jpg',
          features: ['تغيير جذري', 'ثورة صناعية', 'قيادة السوق'],
          featuresEn: ['Radical change', 'Industrial revolution', 'Market leadership']
        },
        {
          id: 'venture-master',
          name: 'رائد استثماري',
          nameEn: 'Venture Master',
          description: 'للمتخصصين في الاستثمار الجريء',
          descriptionEn: 'For venture capital specialists',
          category: 'startup',
          premium: true,
          colors: ['emerald', 'gold', 'navy'],
          fonts: ['lora', 'source-sans'],
          preview: '/templates/venture-master.jpg',
          features: ['استثمارات جريئة', 'محفظة شركات', 'عوائد مضاعفة'],
          featuresEn: ['Venture investments', 'Company portfolio', 'Multiplied returns']
        },
        {
          id: 'tech-entrepreneur',
          name: 'رائد تقني',
          nameEn: 'Tech Entrepreneur',
          description: 'لرواد الأعمال في التكنولوجيا',
          descriptionEn: 'For technology entrepreneurs',
          category: 'startup',
          premium: true,
          colors: ['blue', 'cyan', 'purple'],
          fonts: ['inter', 'fira-sans'],
          preview: '/templates/tech-entrepreneur.jpg',
          features: ['تقنيات ثورية', 'منصات رقمية', 'ابتكار مستمر'],
          featuresEn: ['Revolutionary technologies', 'Digital platforms', 'Continuous innovation']
        }
      ]
    }
  ];

  // Premium Color Themes (30+ colors)
  const colorThemes: ColorTheme[] = [
    // Free Colors
    { id: 'blue', name: 'أزرق', nameEn: 'Blue', primary: '#3b82f6', secondary: '#1e40af', accent: '#60a5fa', text: '#1f2937', premium: false },
    { id: 'green', name: 'أخضر', nameEn: 'Green', primary: '#10b981', secondary: '#047857', accent: '#34d399', text: '#1f2937', premium: false },
    { id: 'purple', name: 'بنفسجي', nameEn: 'Purple', primary: '#8b5cf6', secondary: '#6d28d9', accent: '#a78bfa', text: '#1f2937', premium: false },
    { id: 'gray', name: 'رمادي', nameEn: 'Gray', primary: '#6b7280', secondary: '#374151', accent: '#9ca3af', text: '#111827', premium: false },
    
    // Premium Colors
    { id: 'gold', name: 'ذهبي', nameEn: 'Gold', primary: '#fbbf24', secondary: '#d97706', accent: '#fcd34d', text: '#1f2937', premium: true },
    { id: 'rose', name: 'وردي', nameEn: 'Rose', primary: '#f43f5e', secondary: '#be123c', accent: '#fb7185', text: '#1f2937', premium: true },
    { id: 'emerald', name: 'زمردي', nameEn: 'Emerald', primary: '#10b981', secondary: '#047857', accent: '#6ee7b7', text: '#1f2937', premium: true },
    { id: 'navy', name: 'كحلي', nameEn: 'Navy', primary: '#1e40af', secondary: '#1e3a8a', accent: '#3b82f6', text: '#f9fafb', premium: true },
    { id: 'burgundy', name: 'عنابي', nameEn: 'Burgundy', primary: '#991b1b', secondary: '#7f1d1d', accent: '#dc2626', text: '#f9fafb', premium: true },
    { id: 'teal', name: 'أزرق مخضر', nameEn: 'Teal', primary: '#0d9488', secondary: '#0f766e', accent: '#14b8a6', text: '#1f2937', premium: true },
    { id: 'amber', name: 'عنبري', nameEn: 'Amber', primary: '#f59e0b', secondary: '#d97706', accent: '#fbbf24', text: '#1f2937', premium: true },
    { id: 'indigo', name: 'نيلي', nameEn: 'Indigo', primary: '#6366f1', secondary: '#4f46e5', accent: '#818cf8', text: '#1f2937', premium: true },
    { id: 'cyan', name: 'سماوي', nameEn: 'Cyan', primary: '#06b6d4', secondary: '#0891b2', accent: '#22d3ee', text: '#1f2937', premium: true },
    { id: 'lime', name: 'ليموني', nameEn: 'Lime', primary: '#65a30d', secondary: '#4d7c0f', accent: '#84cc16', text: '#1f2937', premium: true },
    { id: 'pink', name: 'زهري', nameEn: 'Pink', primary: '#ec4899', secondary: '#db2777', accent: '#f472b6', text: '#1f2937', premium: true },
    { id: 'orange', name: 'برتقالي', nameEn: 'Orange', primary: '#ea580c', secondary: '#c2410c', accent: '#fb923c', text: '#1f2937', premium: true },
    { id: 'violet', name: 'بنفسجي غامق', nameEn: 'Violet', primary: '#7c3aed', secondary: '#5b21b6', accent: '#8b5cf6', text: '#1f2937', premium: true },
    { id: 'red', name: 'أحمر', nameEn: 'Red', primary: '#dc2626', secondary: '#b91c1c', accent: '#ef4444', text: '#1f2937', premium: true },
    { id: 'yellow', name: 'أصفر', nameEn: 'Yellow', primary: '#eab308', secondary: '#ca8a04', accent: '#fde047', text: '#1f2937', premium: true },
    { id: 'slate', name: 'رمادي أردوازي', nameEn: 'Slate', primary: '#475569', secondary: '#334155', accent: '#64748b', text: '#f1f5f9', premium: true }
  ];

  // Premium Fonts (20+ fonts)
  const fontFamilies: FontFamily[] = [
    // Free Fonts
    { id: 'inter', name: 'إنتر', family: 'Inter, sans-serif', preview: 'Aa Bb Cc 123', premium: false },
    { id: 'roboto', name: 'روبوتو', family: 'Roboto, sans-serif', preview: 'Aa Bb Cc 123', premium: false },
    { id: 'open-sans', name: 'أوبن سانس', family: 'Open Sans, sans-serif', preview: 'Aa Bb Cc 123', premium: false },
    
    // Premium Fonts
    { id: 'playfair', name: 'بلاي فير', family: 'Playfair Display, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'montserrat', name: 'مونتسيرات', family: 'Montserrat, sans-serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'lora', name: 'لورا', family: 'Lora, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'poppins', name: 'بوبينز', family: 'Poppins, sans-serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'source-serif', name: 'سورس سيريف', family: 'Source Serif Pro, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'crimson-text', name: 'كريمسون تكست', family: 'Crimson Text, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'fira-code', name: 'فيرا كود', family: 'Fira Code, monospace', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'jetbrains-mono', name: 'جيت برينز مونو', family: 'JetBrains Mono, monospace', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'source-code-pro', name: 'سورس كود برو', family: 'Source Code Pro, monospace', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'ubuntu-mono', name: 'أوبنتو مونو', family: 'Ubuntu Mono, monospace', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'times-new-roman', name: 'تايمز نيو رومان', family: 'Times New Roman, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'cormorant', name: 'كورموراننت', family: 'Cormorant Garamond, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'cinzel', name: 'سينزل', family: 'Cinzel, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'dancing-script', name: 'دانسينغ سكريبت', family: 'Dancing Script, cursive', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'didot', name: 'ديدو', family: 'Didot, serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'avenir', name: 'أفينير', family: 'Avenir, sans-serif', preview: 'Aa Bb Cc 123', premium: true },
    { id: 'lato', name: 'لاتو', family: 'Lato, sans-serif', preview: 'Aa Bb Cc 123', premium: true }
  ];

  const getCurrentCategoryTemplates = () => {
    return templateCategories.find(cat => cat.id === selectedCategory)?.templates || [];
  };

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    if (template.premium) {
      setCustomizationMode(true);
    } else {
      onSelectTemplate(template);
    }
  };

  const handleCustomizationApply = () => {
    if (selectedTemplate) {
      onSelectTemplate({
        ...selectedTemplate,
        customization: {
          color: selectedColor,
          font: selectedFont,
          spacing: spacing[0],
          cornerRadius: cornerRadius[0]
        }
      });
      setCustomizationMode(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? '30 قالب احترافي متقدم' : '30 Advanced Professional Templates'}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === 'ar' 
            ? 'اختر من بين 30 قالب احترافي مصمم خصيصاً لمختلف التخصصات مع خيارات تخصيص متقدمة'
            : 'Choose from 30 professional templates designed specifically for different specializations with advanced customization options'
          }
        </p>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          {templateCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <TabsTrigger key={category.id} value={category.id} className="text-xs">
                <div className="flex items-center gap-1">
                  <IconComponent className="h-4 w-4" />
                  {category.premium && <Crown className="h-3 w-3 text-yellow-500" />}
                  <span className="hidden sm:inline">
                    {language === 'ar' ? category.name : category.nameEn}
                  </span>
                </div>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {templateCategories.map((category) => (
          <TabsContent key={category.id} value={category.id} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.templates.map((template) => (
                <Card 
                  key={template.id} 
                  className={`relative transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
                    selectedTemplate?.id === template.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  {template.premium && (
                    <Badge className="absolute -top-2 -right-2 bg-yellow-500 text-black z-10">
                      <Crown className="h-3 w-3 mr-1" />
                      {language === 'ar' ? 'مدفوع' : 'Premium'}
                    </Badge>
                  )}

                  <CardHeader onClick={() => handleTemplateSelect(template)}>
                    <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                      <FileText className="h-16 w-16 text-gray-400" />
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                    </div>
                    <CardTitle className="text-lg">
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
                            <Star className="h-3 w-3 text-yellow-500" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* Color Preview */}
                      <div className="flex gap-1">
                        {template.colors.slice(0, 4).map((color, index) => (
                          <div 
                            key={index} 
                            className={`w-4 h-4 rounded-full bg-${color}-500 border border-gray-300`}
                          ></div>
                        ))}
                      </div>

                      <Button 
                        onClick={() => handleTemplateSelect(template)}
                        className="w-full"
                        variant={template.premium ? "default" : "outline"}
                      >
                        {template.premium ? (
                          <span className="flex items-center gap-2">
                            <Crown className="h-4 w-4" />
                            {language === 'ar' ? 'تخصيص وتطبيق' : 'Customize & Apply'}
                          </span>
                        ) : (
                          language === 'ar' ? 'تطبيق مجاناً' : 'Apply Free'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Premium Customization Modal */}
      {customizationMode && selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                {language === 'ar' ? 'تخصيص القالب المتقدم' : 'Advanced Template Customization'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' ? selectedTemplate.name : selectedTemplate.nameEn} - 
                {language === 'ar' ? 'خيارات تخصيص احترافية' : 'Professional customization options'}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <Tabs defaultValue="colors">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="colors">
                    <Palette className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'الألوان' : 'Colors'}
                  </TabsTrigger>
                  <TabsTrigger value="fonts">
                    <Type className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'الخطوط' : 'Fonts'}
                  </TabsTrigger>
                  <TabsTrigger value="layout">
                    <Layout className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'التخطيط' : 'Layout'}
                  </TabsTrigger>
                  <TabsTrigger value="advanced">
                    <Layers className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'متقدم' : 'Advanced'}
                  </TabsTrigger>
                </TabsList>

                {/* Colors Tab */}
                <TabsContent value="colors" className="space-y-4">
                  <h4 className="font-semibold">
                    {language === 'ar' ? 'اختر نظام الألوان' : 'Choose Color Scheme'}
                  </h4>
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                    {colorThemes.map((theme) => (
                      <div
                        key={theme.id}
                        onClick={() => setSelectedColor(theme.id)}
                        className={`relative p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedColor === theme.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {theme.premium && (
                          <Crown className="absolute -top-1 -right-1 h-3 w-3 text-yellow-500" />
                        )}
                        <div className="space-y-1">
                          <div 
                            className="w-full h-6 rounded" 
                            style={{ backgroundColor: theme.primary }}
                          ></div>
                          <div className="flex gap-1">
                            <div 
                              className="flex-1 h-2 rounded" 
                              style={{ backgroundColor: theme.secondary }}
                            ></div>
                            <div 
                              className="flex-1 h-2 rounded" 
                              style={{ backgroundColor: theme.accent }}
                            ></div>
                          </div>
                          <p className="text-xs text-center">
                            {language === 'ar' ? theme.name : theme.nameEn}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* Fonts Tab */}
                <TabsContent value="fonts" className="space-y-4">
                  <h4 className="font-semibold">
                    {language === 'ar' ? 'اختر الخط المناسب' : 'Choose Font Family'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {fontFamilies.map((font) => (
                      <div
                        key={font.id}
                        onClick={() => setSelectedFont(font.id)}
                        className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedFont === font.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {font.premium && (
                          <Crown className="absolute -top-1 -right-1 h-3 w-3 text-yellow-500" />
                        )}
                        <div className="text-center space-y-2">
                          <div 
                            className="text-lg font-medium"
                            style={{ fontFamily: font.family }}
                          >
                            {font.preview}
                          </div>
                          <p className="text-sm text-gray-600">{font.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* Layout Tab */}
                <TabsContent value="layout" className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">
                        {language === 'ar' ? 'المسافات بين الأقسام' : 'Section Spacing'}
                      </Label>
                      <Slider
                        value={spacing}
                        onValueChange={setSpacing}
                        max={3}
                        min={0.5}
                        step={0.1}
                        className="mt-2"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {language === 'ar' ? `المسافة: ${spacing[0]}x` : `Spacing: ${spacing[0]}x`}
                      </p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        {language === 'ar' ? 'انحناء الزوايا' : 'Corner Radius'}
                      </Label>
                      <Slider
                        value={cornerRadius}
                        onValueChange={setCornerRadius}
                        max={20}
                        min={0}
                        step={1}
                        className="mt-2"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {language === 'ar' ? `الانحناء: ${cornerRadius[0]}px` : `Radius: ${cornerRadius[0]}px`}
                      </p>
                    </div>
                  </div>
                </TabsContent>

                {/* Advanced Tab */}
                <TabsContent value="advanced" className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">
                      {language === 'ar' ? 'ميزات متقدمة (قريباً)' : 'Advanced Features (Coming Soon)'}
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• {language === 'ar' ? 'تخصيص الهوامش والحدود' : 'Custom margins and borders'}</li>
                      <li>• {language === 'ar' ? 'إضافة الشعارات والرموز' : 'Add logos and icons'}</li>
                      <li>• {language === 'ar' ? 'تأثيرات بصرية متقدمة' : 'Advanced visual effects'}</li>
                      <li>• {language === 'ar' ? 'تخصيص ترتيب الأقسام' : 'Custom section ordering'}</li>
                    </ul>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCustomizationMode(false)}
                  className="flex-1"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
                <Button
                  onClick={handleCustomizationApply}
                  className="flex-1"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'تطبيق التخصيص' : 'Apply Customization'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Premium Notice */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <Crown className="h-6 w-6 text-yellow-600" />
          <h3 className="font-semibold text-yellow-900">
            {language === 'ar' ? 'اشتراك بريميوم' : 'Premium Subscription'}
          </h3>
        </div>
        <p className="text-yellow-800 mb-4">
          {language === 'ar' 
            ? 'احصل على جميع القوالب المتقدمة (25 قالب إضافي) + 20+ نظام ألوان + 17 خط احترافي + تخصيص كامل مقابل 2-4 ر.ع شهرياً'
            : 'Get all advanced templates (25 additional) + 20+ color schemes + 17 professional fonts + full customization for 2-4 OMR monthly'
          }
        </p>
        <div className="flex gap-3">
          <Button className="bg-yellow-600 hover:bg-yellow-700">
            <Crown className="h-4 w-4 mr-2" />
            {language === 'ar' ? 'ترقية للبريميوم' : 'Upgrade to Premium'}
          </Button>
          <Button variant="outline">
            {language === 'ar' ? 'مشاهدة الأسعار' : 'View Pricing'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedTemplateSystem;