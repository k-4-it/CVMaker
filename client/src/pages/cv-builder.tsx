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
import { Menu } from 'lucide-react';
import { useState } from 'react';

const sectionTitles = {
  templates: 'اختيار القالب',
  personal: 'المعلومات الشخصية', 
  experience: 'الخبرات العملية',
  education: 'التعليم والمؤهلات',
  skills: 'المهارات والكفاءات',
  languages: 'اللغات',
  preview: 'معاينة السيرة الذاتية',
};

export default function CVBuilder() {
  const cvData = useCVData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [colorTheme, setColorTheme] = useState('blue');

  const renderCurrentSection = () => {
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
    <div className="flex min-h-screen bg-gray-50 font-arabic">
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
        <div className="bg-white shadow-sm p-4 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost" 
                size="sm"
                className="lg:hidden p-2"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {sectionTitles[cvData.cvState.currentSection]}
                </h1>
                <p className="text-sm text-gray-500">خطوة {Object.keys(sectionTitles).indexOf(cvData.cvState.currentSection) + 1} من {Object.keys(sectionTitles).length}</p>
              </div>
            </div>
            
            {/* Progress indicator */}
            <div className="hidden md:flex items-center gap-2">
              {Object.keys(sectionTitles).map((section, index) => (
                <div 
                  key={section}
                  className={`w-3 h-3 rounded-full ${
                    index <= Object.keys(sectionTitles).indexOf(cvData.cvState.currentSection)
                      ? 'bg-primary' 
                      : 'bg-gray-200'
                  }`}
                />
              ))}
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
