import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download } from 'lucide-react';
import { useState } from 'react';
import ClassicTemplate from './templates/classic-template';
import ModernTemplate from './templates/modern-template';
import CreativeTemplate from './templates/creative-template';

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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">👁️</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">معاينة السيرة الذاتية</h2>
          <p className="text-gray-600">اطلع على سيرتك الذاتية قبل التحميل والمشاركة</p>
        </div>

        {/* Export Controls */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">تحميل السيرة الذاتية</h3>
            <div className="flex justify-center gap-4">
              <Button
                onClick={handleExportPDF}
                className="h-12 px-8 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg font-medium"
              >
                <Download className="h-5 w-5 ml-2" />
                تحميل PDF
              </Button>
              <Button
                onClick={() => {/* TODO: HTML export */}}
                variant="outline"
                className="h-12 px-8 border-gray-300 hover:bg-gray-50 rounded-xl text-lg font-medium"
              >
                تحميل HTML
              </Button>
              <Button
                onClick={() => {/* TODO: PNG export */}}
                variant="outline"
                className="h-12 px-8 border-gray-300 hover:bg-gray-50 rounded-xl text-lg font-medium"
              >
                تحميل صورة
              </Button>
            </div>
          </div>
        </div>

        {/* CV Preview Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">معاينة السيرة الذاتية</h3>
            <p className="text-gray-600">هذا كيف ستبدو سيرتك الذاتية للموظفين</p>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-6">
            <div 
              className="max-w-2xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden transition-transform duration-300"
              style={getZoomStyles()}
              id="cv-preview-container"
            >
              {renderTemplate()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
