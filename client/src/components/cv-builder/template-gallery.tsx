import { useState } from 'react';
import { TemplateType } from '@/types/cv';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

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
    name: 'القالب الكلاسيكي الأول',
    category: 'classic',
    description: 'قالب تقليدي أنيق ومناسب لجميع المجالات',
    popularity: 'الأكثر استخداماً',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'modern-1',
    name: 'القالب العصري الأول',
    category: 'modern',
    description: 'تصميم حديث مع خطوط جانبية ملونة',
    popularity: 'متوسط الشعبية',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'creative-1',
    name: 'القالب الإبداعي الأول',
    category: 'creative',
    description: 'تصميم مبتكر مع ألوان متدرجة وأشكال حديثة',
    popularity: 'للمجالات الإبداعية',
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'classic-2',
    name: 'القالب الكلاسيكي الثاني',
    category: 'classic',
    description: 'تصميم كلاسيكي مع تخطيط متوازن',
    popularity: 'رسمي وأنيق',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'modern-2',
    name: 'القالب العصري الثاني',
    category: 'modern',
    description: 'تصميم عصري مع شريط جانبي ملون',
    popularity: 'تقني ومتطور',
    imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
  {
    id: 'creative-2',
    name: 'القالب الإبداعي الثاني',
    category: 'creative',
    description: 'تصميم إبداعي مع ألوان دافئة وتخطيط مرن',
    popularity: 'مميز وجذاب',
    imageUrl: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500',
  },
];

const categories = [
  { id: 'all', name: 'جميع القوالب' },
  { id: 'classic', name: 'كلاسيكي' },
  { id: 'modern', name: 'عصري' },
  { id: 'creative', name: 'إبداعي' },
];

const categoryColors = {
  classic: 'bg-blue-100 text-blue-800',
  modern: 'bg-green-100 text-green-800',
  creative: 'bg-purple-100 text-purple-800',
};

export default function TemplateGallery({ cvData }: TemplateGalleryProps) {
  const { cvState, setSelectedTemplate } = cvData;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredTemplates = templates.filter(template => 
    selectedCategory === 'all' || template.category === selectedCategory
  );

  const handleTemplateSelect = (templateId: TemplateType) => {
    setSelectedTemplate(templateId);
  };

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-3">اختر قالب سيرتك الذاتية</h3>
          <p className="text-gray-600 text-lg">قوالب احترافية مصممة خصيصاً للسوق العربي</p>
        </div>

        {/* Template Categories */}
        <div className="flex justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className={`px-6 py-2 font-medium transition-all ${
                selectedCategory === category.id 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'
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
                className={`group relative bg-white rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 hover:scale-105 ${
                  isSelected 
                    ? 'border-primary shadow-xl ring-2 ring-primary ring-opacity-20' 
                    : 'border-gray-200 hover:border-primary hover:shadow-lg'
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
                  </div>
                  
                  {isSelected && (
                    <div className="absolute top-3 right-3 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                </div>
                
                <div className="p-5">
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[template.category as keyof typeof categoryColors]}`}>
                      {categories.find(c => c.id === template.category)?.name}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">{template.popularity}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
