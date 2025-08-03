import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download } from 'lucide-react';
import { useState } from 'react';
import ClassicTemplate from './templates/classic-template';
import ModernTemplate from './templates/modern-template';
import CreativeTemplate from './templates/creative-template';
import ProfessionalTemplate from './templates/professional-template';
import MinimalTemplate from './templates/minimal-template';
import ElegantTemplate from './templates/elegant-template';

interface CVPreviewProps {
  cvData: any;
}

export default function CVPreview({ cvData }: CVPreviewProps) {
  const { cvState } = cvData;
  const [zoom, setZoom] = useState('fit');

  const renderTemplate = () => {
    const { selectedTemplate, data } = cvState;
    
    switch (selectedTemplate) {
      case 'classic-1':
      case 'classic-2':
        return <ClassicTemplate data={data} variant={selectedTemplate} />;
      case 'modern-1':
      case 'modern-2':
        return <ModernTemplate data={data} variant={selectedTemplate} />;
      case 'creative-1':
      case 'creative-2':
        return <CreativeTemplate data={data} variant={selectedTemplate} />;
      case 'professional-1':
        return <ProfessionalTemplate data={data} colorTheme={data.colorTheme || 'blue'} />;
      case 'minimal-1':
        return <MinimalTemplate data={data} colorTheme={data.colorTheme || 'gray'} />;
      case 'elegant-1':
        return <ElegantTemplate data={data} colorTheme={data.colorTheme || 'indigo'} />;
      default:
        return <ClassicTemplate data={data} variant="classic-1" />;
    }
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export functionality
    console.log('Exporting PDF...');
  };

  const getZoomStyles = () => {
    switch (zoom) {
      case 'fit':
        return { transform: 'scale(1)', width: '100%' };
      case '75':
        return { transform: 'scale(0.75)', transformOrigin: 'top center' };
      case '100':
        return { transform: 'scale(1)', transformOrigin: 'top center' };
      default:
        return { transform: 'scale(1)', width: '100%' };
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center ml-3">
            <span className="text-white text-sm">👁️</span>
          </div>
          معاينة السيرة الذاتية
        </h3>

        {/* Preview Controls */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">حجم العرض:</span>
              <div className="flex gap-2">
                <Button
                  variant={zoom === 'fit' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setZoom('fit')}
                >
                  ملائم
                </Button>
                <Button
                  variant={zoom === '100' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setZoom('100')}
                >
                  100%
                </Button>
                <Button
                  variant={zoom === '75' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setZoom('75')}
                >
                  75%
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleExportPDF}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Download className="h-4 w-4 ml-2" />
                تحميل PDF
              </Button>
            </div>
          </div>
        </div>

        {/* CV Preview Container */}
        <div className="bg-gray-100 rounded-lg p-6">
          <div 
            className="max-w-2xl mx-auto bg-white shadow-2xl transition-transform duration-300"
            style={getZoomStyles()}
            id="cv-preview-container"
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
}
