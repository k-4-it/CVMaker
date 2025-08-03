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

  const handleExportPDF = () => {
    // TODO: Implement PDF export
    console.log('Exporting PDF...');
  };

  const handleExportHTML = () => {
    // TODO: Implement HTML export
    console.log('Exporting HTML...');
  };

  const handleExportPNG = () => {
    // TODO: Implement PNG export
    console.log('Exporting PNG...');
  };

  return (
    <div className="w-80 bg-white shadow-lg flex flex-col transition-all duration-300 ease-in-out h-screen">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-center">
            <FileText className="h-6 w-6 text-primary ml-3" />
            <h1 className="text-xl font-bold text-primary">منصة تصميم السيرة</h1>
          </div>
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-600 text-center mt-2">أنشئ سيرتك الذاتية باحترافية</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = cvState.currentSection === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`w-full justify-start p-3 h-auto ${
                  isActive 
                    ? 'bg-blue-50 text-primary font-bold' 
                    : 'text-gray-700 hover:bg-blue-50 hover:text-primary'
                }`}
                onClick={() => handleSectionChange(item.id)}
              >
                <Icon className="h-5 w-5 ml-3" />
                <span className="font-medium">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Export Actions */}
      <div className="p-4 border-t border-gray-200">
        <div className="space-y-2">
          <Button 
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium"
            onClick={handleExportPDF}
          >
            <Download className="h-4 w-4 ml-2" />
            تصدير PDF
          </Button>
          <div className="flex gap-2">
            <Button 
              variant="outline"
              className="flex-1 text-sm"
              onClick={handleExportHTML}
            >
              <Code className="h-4 w-4 ml-1" />
              HTML
            </Button>
            <Button 
              variant="outline"
              className="flex-1 text-sm"
              onClick={handleExportPNG}
            >
              <Image className="h-4 w-4 ml-1" />
              PNG
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
