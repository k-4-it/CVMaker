import { useCVData } from '@/hooks/use-cv-data';
import Sidebar from '@/components/cv-builder/sidebar';
import TemplateGallery from '@/components/cv-builder/template-gallery';
import PersonalInfoForm from '@/components/cv-builder/forms/personal-info-form';
import ExperienceForm from '@/components/cv-builder/forms/experience-form';
import EducationForm from '@/components/cv-builder/forms/education-form';
import SkillsForm from '@/components/cv-builder/forms/skills-form';
import LanguagesForm from '@/components/cv-builder/forms/languages-form';
import CVPreview from '@/components/cv-builder/cv-preview';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Menu, Sparkles } from 'lucide-react';
import { useState } from 'react';
import AIOptimizerPanel from '@/components/ai-optimizer/ai-optimizer-panel';

const sectionTitles = {
  templates: 'اختيار القالب',
  personal: 'المعلومات الشخصية', 
  experience: 'الخبرات العملية',
  education: 'التعليم والمؤهلات',
  skills: 'المهارات والكفاءات',
  languages: 'اللغات',
  preview: 'معاينة السيرة الذاتية',
  aiOptimizer: 'محسن الذكاء الاصطناعي',
};

export default function CVBuilder() {
  const cvData = useCVData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [colorTheme, setColorTheme] = useState('blue');
  const [showAIOptimizer, setShowAIOptimizer] = useState(false);

  const renderCurrentSection = () => {
    if (showAIOptimizer) {
      return <AIOptimizerPanel 
        cvData={cvData} 
        onUpdateSection={(section, content) => {
          // Handle section updates from AI optimizer
          console.log(`Updating ${section} with:`, content);
        }} 
      />;
    }

    switch (cvData.cvState.currentSection) {
      case 'templates':
        return <TemplateGallery cvData={cvData} />;
      case 'personal':
        return <PersonalInfoForm cvData={cvData} />;
      case 'experience':
        return <ExperienceForm cvData={cvData} />;
      case 'education':
        return <EducationForm cvData={cvData} />;
      case 'skills':
        return <SkillsForm cvData={cvData} />;
      case 'languages':
        return <LanguagesForm cvData={cvData} />;
      case 'preview':
        return <CVPreview cvData={cvData} />;
      default:
        return <TemplateGallery cvData={cvData} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-secondary font-arabic">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block fixed lg:relative z-20 w-80`}>
        <Sidebar cvData={cvData} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white shadow-sm p-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost" 
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h2 className="text-lg font-semibold text-gray-800">
                {showAIOptimizer ? sectionTitles.aiOptimizer : sectionTitles[cvData.cvState.currentSection]}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant={showAIOptimizer ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAIOptimizer(!showAIOptimizer)}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                {showAIOptimizer ? 'إخفاء الذكاء الاصطناعي' : 'الذكاء الاصطناعي'}
              </Button>
              <Select value={colorTheme} onValueChange={setColorTheme}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue">أزرق</SelectItem>
                  <SelectItem value="green">أخضر</SelectItem>
                  <SelectItem value="purple">بنفسجي</SelectItem>
                  <SelectItem value="red">أحمر</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="ar">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ar">العربية</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {renderCurrentSection()}
        </div>
      </div>
    </div>
  );
}
