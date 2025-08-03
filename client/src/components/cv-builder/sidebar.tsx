import { SectionType } from '@/types/cv';
import { Button } from '@/components/ui/button';
import { X, FileText, User, Briefcase, GraduationCap, Settings, Languages, Eye, Download, Code, Image } from 'lucide-react';

interface SidebarProps {
  cvData: any;
  onClose: () => void;
}

const menuItems = [
  { id: 'templates' as SectionType, icon: FileText, label: 'اختيار القالب' },
  { id: 'personal' as SectionType, icon: User, label: 'المعلومات الشخصية' },
  { id: 'experience' as SectionType, icon: Briefcase, label: 'الخبرات العملية' },
  { id: 'education' as SectionType, icon: GraduationCap, label: 'التعليم' },
  { id: 'skills' as SectionType, icon: Settings, label: 'المهارات' },
  { id: 'languages' as SectionType, icon: Languages, label: 'اللغات' },
  { id: 'preview' as SectionType, icon: Eye, label: 'معاينة السيرة' },
];

export default function Sidebar({ cvData, onClose }: SidebarProps) {
  const { cvState, setCurrentSection } = cvData;

  const handleSectionChange = (section: SectionType) => {
    setCurrentSection(section);
    onClose();
  };

  return (
    <div className="w-80 bg-white shadow-sm border-l border-gray-100 flex flex-col h-screen">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center ml-3">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">منشئ السيرة الذاتية</h1>
              <p className="text-xs text-gray-500">أنشئ سيرتك بسهولة</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = cvState.currentSection === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start p-3 h-auto text-right ${
                  isActive 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => handleSectionChange(item.id)}
              >
                <Icon className="h-4 w-4 ml-3 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <Button 
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={() => setCurrentSection('preview')}
        >
          <Eye className="h-4 w-4 ml-2" />
          معاينة وتحميل
        </Button>
      </div>
    </div>
  );
}
