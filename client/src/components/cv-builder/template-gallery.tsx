import { useState } from 'react';
import { TemplateType } from '@/types/cv';
import { Button } from '@/components/ui/button';
import { Check, Zap, List, Circle } from 'lucide-react';
import ColorThemeSelector from './color-theme-selector';
import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';
import AdvancedTemplateSystem from './advanced-template-system';
import OrganizedTemplateSystem from './organized-template-system';
import BubbleTemplateSystem from './bubble-template-system';

interface TemplateGalleryProps {
  cvData: any;
}

interface Template {
  id: TemplateType;
  name: string;
  category: string;
  description: string;
  popularity: string;
  imageUrl: string;
}

const templates: Template[] = [
  {
    id: 'classic-1',
    name: 'كلاسيكي',
    category: 'classic',
    description: 'قالب تقليدي أنيق ومناسب لجميع المجالات',
    popularity: 'الأكثر استخداماً',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'modern-1',
    name: 'عصري',
    category: 'modern',
    description: 'تصميم حديث مع خطوط جانبية ملونة',
    popularity: 'شائع',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'creative-1',
    name: 'إبداعي',
    category: 'creative',
    description: 'تصميم مبتكر مع ألوان متدرجة وأشكال حديثة',
    popularity: 'للمجالات الإبداعية',
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'professional-1',
    name: 'مهني',
    category: 'professional',
    description: 'تصميم احترافي مع تخطيط متوازن ومثالي للشركات',
    popularity: 'للوظائف الرسمية',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'minimal-1',
    name: 'بسيط',
    category: 'minimal',
    description: 'تصميم نظيف وبسيط يركز على المحتوى',
    popularity: 'أنيق ومرتب',
    imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'elegant-1',
    name: 'أنيق',
    category: 'elegant',
    description: 'تصميم راقي مع تدرجات لونية وتأثيرات بصرية مميزة',
    popularity: 'فاخر ومميز',
    imageUrl: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  
  // القوالب المتقدمة الجديدة
  {
    id: 'executive-pro',
    name: 'المدير التنفيذي',
    category: 'advanced',
    description: 'قالب متطور للمناصب الإدارية العليا والمدراء التنفيذيين',
    popularity: 'متقدم - تنفيذي',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'creative-artist',
    name: 'الفنان المبدع',
    category: 'advanced',
    description: 'قالب إبداعي للمصممين والفنانين والمبدعين',
    popularity: 'متقدم - إبداعي',
    imageUrl: 'https://images.unsplash.com/photo-1533749047139-189de3cf06d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'tech-innovator',
    name: 'المبتكر التقني',
    category: 'advanced',
    description: 'قالب متقدم للمطورين والمهندسين والتقنيين',
    popularity: 'متقدم - تقني',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'luxury-premium',
    name: 'الفخامة المطلقة',
    category: 'advanced',
    description: 'قالب فاخر للمناصب الرفيعة والشخصيات المتميزة',
    popularity: 'متقدم - فاخر',
    imageUrl: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'startup-founder',
    name: 'مؤسس الشركات',
    category: 'advanced',
    description: 'قالب ديناميكي لمؤسسي الشركات والمشاريع الناشئة',
    popularity: 'متقدم - ريادي',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'academic-scholar',
    name: 'الباحث الأكاديمي',
    category: 'advanced',
    description: 'قالب متخصص للأكاديميين والباحثين والدكاترة',
    popularity: 'متقدم - أكاديمي',
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500',
  },
];

const categories = [
  { id: 'all', name: 'جميع القوالب' },
  { id: 'advanced', name: 'القوالب المتقدمة' },
  { id: 'classic', name: 'كلاسيكي' },
  { id: 'modern', name: 'عصري' },
  { id: 'creative', name: 'إبداعي' },
  { id: 'professional', name: 'مهني' },
  { id: 'minimal', name: 'بسيط' },
  { id: 'elegant', name: 'أنيق' },
];

const categoryColors = {
  classic: 'bg-blue-100 text-blue-800',
  modern: 'bg-green-100 text-green-800',
  creative: 'bg-purple-100 text-purple-800',
};

export default function TemplateGallery({ cvData }: TemplateGalleryProps) {
  const { cvState, setSelectedTemplate, updateCVData } = cvData;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedColorTheme, setSelectedColorTheme] = useState('blue');
  const [showAdvancedSystem, setShowAdvancedSystem] = useState(false);
  const [showOrganizedSystem, setShowOrganizedSystem] = useState(false);
  const [showBubbleSystem, setShowBubbleSystem] = useState(true);
  const { language } = useLanguage();
  const { t } = useTranslation(language);

  const filteredTemplates = templates.filter(template => 
    selectedCategory === 'all' || template.category === selectedCategory
  );

  const handleTemplateSelect = (templateId: TemplateType) => {
    setSelectedTemplate(templateId);
    // Update color theme for new templates
    if (templateId.includes('professional') || templateId.includes('minimal') || templateId.includes('elegant')) {
      updateCVData({ colorTheme: selectedColorTheme });
    }
  };

  const handleColorThemeChange = (theme: string) => {
    setSelectedColorTheme(theme);
    updateCVData({ colorTheme: theme });
  };

  const shouldShowColorSelector = () => {
    return cvState.selectedTemplate && 
           (cvState.selectedTemplate.includes('professional') || 
            cvState.selectedTemplate.includes('minimal') || 
            cvState.selectedTemplate.includes('elegant'));
  };

  const handleAdvancedTemplateSelect = (template: any) => {
    setSelectedTemplate(template.id);
    if (template.customization) {
      updateCVData({ 
        colorTheme: template.customization.color,
        customization: template.customization
      });
    }
  };

  const handleOrganizedTemplateSelect = (template: any) => {
    setSelectedTemplate(template.id);
    updateCVData({ 
      colorTheme: selectedColorTheme
    });
  };

  const handleBubbleTemplateSelect = (template: any) => {
    setSelectedTemplate(template.id);
    updateCVData({ 
      colorTheme: selectedColorTheme,
      premium: template.premium,
      requiresPurchase: template.requiresPurchase,
      price: template.price
    });
  };

  // Show Bubble Template System (Default)
  if (showBubbleSystem) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {language === 'ar' ? 'اختيار القالب' : 'Template Selection'}
              </h3>
              <p className="text-gray-600">
                {language === 'ar' ? 'عرض شامل لجميع القوالب في شكل فقاعات' : 'Comprehensive bubble display of all templates'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowBubbleSystem(false);
                  setShowOrganizedSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <List className="h-4 w-4" />
                {language === 'ar' ? 'قائمة مرتبة' : 'Organized List'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowBubbleSystem(false);
                  setShowAdvancedSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                {language === 'ar' ? 'نظام متقدم' : 'Advanced System'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowBubbleSystem(false)}
                className="flex items-center gap-2"
              >
                <Check className="h-4 w-4" />
                {language === 'ar' ? 'العرض التقليدي' : 'Classic View'}
              </Button>
            </div>
          </div>
          <BubbleTemplateSystem 
            cvData={cvState} 
            onSelectTemplate={handleBubbleTemplateSelect}
          />
        </div>
      </div>
    );
  }

  // Show Organized Template System
  if (showOrganizedSystem) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {language === 'ar' ? 'اختيار القالب المناسب' : 'Choose Suitable Template'}
              </h3>
              <p className="text-gray-600">
                {language === 'ar' ? 'قائمة منظمة بين المجاني والمدفوع' : 'Organized list between free and premium'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowOrganizedSystem(false);
                  setShowBubbleSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <Circle className="h-4 w-4" />
                {language === 'ar' ? 'عرض الفقاعات' : 'Bubble View'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowOrganizedSystem(false);
                  setShowAdvancedSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                {language === 'ar' ? 'نظام متقدم' : 'Advanced System'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowOrganizedSystem(false)}
                className="flex items-center gap-2"
              >
                <Check className="h-4 w-4" />
                {language === 'ar' ? 'العرض التقليدي' : 'Classic View'}
              </Button>
            </div>
          </div>
          <OrganizedTemplateSystem 
            cvData={cvState} 
            onSelectTemplate={handleOrganizedTemplateSelect}
          />
        </div>
      </div>
    );
  }

  // Show Advanced Template System
  if (showAdvancedSystem) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {language === 'ar' ? 'نظام القوالب المتقدم' : 'Advanced Template System'}
              </h3>
              <p className="text-gray-600">
                {language === 'ar' ? '30 قالب احترافي مع خيارات تخصيص متقدمة' : '30 professional templates with advanced customization'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAdvancedSystem(false);
                  setShowBubbleSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <Circle className="h-4 w-4" />
                {language === 'ar' ? 'عرض الفقاعات' : 'Bubble View'}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowAdvancedSystem(false);
                  setShowOrganizedSystem(true);
                }}
                className="flex items-center gap-2"
              >
                <List className="h-4 w-4" />
                {language === 'ar' ? 'قائمة مرتبة' : 'Organized List'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowAdvancedSystem(false)}
                className="flex items-center gap-2"
              >
                <Check className="h-4 w-4" />
                {language === 'ar' ? 'العرض التقليدي' : 'Classic View'}
              </Button>
            </div>
          </div>
          <AdvancedTemplateSystem 
            cvData={cvState} 
            onSelectTemplate={handleAdvancedTemplateSelect}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{t('chooseTemplate')}</h3>
            <p className="text-gray-600">{t('templateDescription')}</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setShowBubbleSystem(true);
              }}
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white flex items-center gap-2"
            >
              <Circle className="h-4 w-4" />
              {language === 'ar' ? 'عرض الفقاعات' : 'Bubble View'}
            </Button>
            <Button
              onClick={() => {
                setShowOrganizedSystem(true);
              }}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white flex items-center gap-2"
            >
              <List className="h-4 w-4" />
              {language === 'ar' ? 'قائمة مرتبة' : 'Organized List'}
            </Button>
            <Button
              onClick={() => setShowAdvancedSystem(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center gap-2"
            >
              <Zap className="h-4 w-4" />
              {language === 'ar' ? 'نظام متقدم' : 'Advanced System'}
            </Button>
          </div>
        </div>

        {/* Template Categories */}
        <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`whitespace-nowrap font-medium ${
                selectedCategory === category.id 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Template Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => {
            const isSelected = cvState.selectedTemplate === template.id;
            
            return (
              <div
                key={template.id}
                className={`template-card bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                  isSelected 
                    ? 'border-primary shadow-xl' 
                    : 'border-transparent hover:border-primary hover:shadow-xl'
                }`}
                onClick={() => handleTemplateSelect(template.id)}
              >
                <div className="aspect-[3/4] bg-gray-50 relative overflow-hidden">
                  <img 
                    src={template.imageUrl}
                    alt={template.name}
                    className="w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 p-4">
                    {/* Template Preview Content */}
                    {template.category === 'classic' && (
                      <div>
                        <div className="bg-primary text-white p-3 rounded-lg mb-2">
                          <div className="w-12 h-12 bg-white rounded-full mb-2 mx-auto"></div>
                          <div className="text-center">
                            <div className="h-3 bg-white rounded mb-1"></div>
                            <div className="h-2 bg-white bg-opacity-70 rounded"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-gray-300 rounded"></div>
                          <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                          <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                        </div>
                      </div>
                    )}
                    
                    {template.category === 'modern' && (
                      <div>
                        <div className="flex items-center mb-4">
                          <div className="w-16 h-16 bg-gray-300 rounded-full ml-3"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-gray-400 rounded mb-2"></div>
                            <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="border-r-4 border-green-500 pr-3">
                            <div className="h-3 bg-gray-400 rounded mb-1"></div>
                            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                          </div>
                          <div className="border-r-4 border-green-500 pr-3">
                            <div className="h-3 bg-gray-400 rounded mb-1"></div>
                            <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.category === 'creative' && (
                      <div>
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-2xl mb-3">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-white rounded-full ml-2"></div>
                            <div>
                              <div className="h-3 bg-white rounded mb-1"></div>
                              <div className="h-2 bg-white bg-opacity-70 rounded w-20"></div>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-yellow-200 rounded-lg p-2">
                            <div className="h-2 bg-yellow-600 rounded"></div>
                          </div>
                          <div className="bg-blue-200 rounded-lg p-2">
                            <div className="h-2 bg-blue-600 rounded"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.category === 'professional' && (
                      <div>
                        <div className="bg-blue-600 text-white p-3 rounded-lg mb-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="h-4 bg-white rounded mb-2 w-20"></div>
                              <div className="h-2 bg-white bg-opacity-70 rounded w-16"></div>
                            </div>
                            <div className="w-12 h-12 bg-white rounded-lg"></div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2 space-y-2">
                            <div className="h-2 bg-gray-400 rounded"></div>
                            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                          </div>
                          <div className="space-y-1">
                            <div className="h-1 bg-blue-400 rounded w-full"></div>
                            <div className="h-1 bg-blue-300 rounded w-4/5"></div>
                            <div className="h-1 bg-blue-200 rounded w-3/5"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.category === 'minimal' && (
                      <div>
                        <div className="mb-4">
                          <div className="h-6 bg-gray-800 rounded mb-2 w-24"></div>
                          <div className="h-3 bg-gray-600 rounded w-20"></div>
                          <div className="border-b border-gray-300 mt-2 mb-3"></div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="h-2 bg-gray-500 rounded w-16 mb-1"></div>
                            <div className="h-2 bg-gray-300 rounded w-full"></div>
                            <div className="h-2 bg-gray-300 rounded w-4/5"></div>
                          </div>
                          <div>
                            <div className="h-2 bg-gray-500 rounded w-12 mb-1"></div>
                            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {template.category === 'elegant' && (
                      <div>
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-3 rounded-lg mb-3 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-8 h-8 bg-white opacity-10 rounded-full"></div>
                          <div className="flex items-center">
                            <div>
                              <div className="h-4 bg-white rounded mb-1 w-16"></div>
                              <div className="h-2 bg-white bg-opacity-80 rounded w-12"></div>
                            </div>
                            <div className="ml-auto w-10 h-10 bg-white rounded-full border-2 border-white"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-indigo-500 rounded-full ml-2"></div>
                            <div className="h-2 bg-gray-400 rounded flex-1"></div>
                          </div>
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-indigo-400 rounded-full ml-2"></div>
                            <div className="h-2 bg-gray-300 rounded flex-1"></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-xs">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800 mb-1">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs ${categoryColors[template.category as keyof typeof categoryColors]}`}>
                      {categories.find(c => c.id === template.category)?.name}
                    </span>
                    <span className="text-xs text-gray-500">{template.popularity}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Color Theme Selector - Only show for new templates */}
        {shouldShowColorSelector() && (
          <div className="mt-8 p-6 bg-white rounded-xl shadow-lg">
             <ColorThemeSelector 
               selectedTheme={selectedColorTheme}
               onThemeChange={handleColorThemeChange}
             />
          </div>
        )}
      </div>
    </div>
  );
}
