import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Settings, 
  Palette, 
  FileText, 
  Download, 
  Save,
  Eye,
  Grid3X3,
  Sparkles,
  Moon,
  Sun,
  Languages
} from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface SmartPanelProps {
  currentTemplate?: string;
  onTemplateChange?: (template: string) => void;
  onColorThemeChange?: (theme: string) => void;
  onSave?: () => void;
  onExport?: (format: 'pdf' | 'html') => void;
  onPreview?: () => void;
}

const templates = [
  { id: 'classic', name: { ar: 'كلاسيكي', en: 'Classic' }, icon: '📄' },
  { id: 'modern', name: { ar: 'عصري', en: 'Modern' }, icon: '🎨' },
  { id: 'creative', name: { ar: 'إبداعي', en: 'Creative' }, icon: '🎭' },
  { id: 'professional', name: { ar: 'مهني', en: 'Professional' }, icon: '💼' },
  { id: 'minimal', name: { ar: 'بسيط', en: 'Minimal' }, icon: '⚪' },
  { id: 'elegant', name: { ar: 'أنيق', en: 'Elegant' }, icon: '✨' }
];

const colorThemes = [
  { id: 'blue', name: { ar: 'أزرق', en: 'Blue' }, color: '#3B82F6' },
  { id: 'green', name: { ar: 'أخضر', en: 'Green' }, color: '#10B981' },
  { id: 'purple', name: { ar: 'بنفسجي', en: 'Purple' }, color: '#8B5CF6' },
  { id: 'red', name: { ar: 'أحمر', en: 'Red' }, color: '#EF4444' },
  { id: 'orange', name: { ar: 'برتقالي', en: 'Orange' }, color: '#F97316' },
  { id: 'pink', name: { ar: 'وردي', en: 'Pink' }, color: '#EC4899' },
  { id: 'indigo', name: { ar: 'نيلي', en: 'Indigo' }, color: '#6366F1' },
  { id: 'gray', name: { ar: 'رمادي', en: 'Gray' }, color: '#6B7280' }
];

export function SmartPanel({ 
  currentTemplate = 'classic',
  onTemplateChange,
  onColorThemeChange,
  onSave,
  onExport,
  onPreview
}: SmartPanelProps) {
  const { language } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="gap-2 border-gray-300 hover:border-blue-400 transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">
            {language === 'ar' ? 'إعدادات التصميم' : 'Design Settings'}
          </span>
          <span className="sm:hidden">
            {language === 'ar' ? 'إعدادات' : 'Settings'}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 p-2" align="end">
        {/* Quick Actions */}
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-gray-500">
          {language === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
        </DropdownMenuLabel>
        
        {onSave && (
          <DropdownMenuItem onClick={onSave} className="cursor-pointer">
            <Save className="h-4 w-4 mr-2" />
            {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
          </DropdownMenuItem>
        )}
        
        {onPreview && (
          <DropdownMenuItem onClick={onPreview} className="cursor-pointer">
            <Eye className="h-4 w-4 mr-2" />
            {language === 'ar' ? 'معاينة' : 'Preview'}
          </DropdownMenuItem>
        )}
        
        <DropdownMenuSeparator />

        {/* Templates Section */}
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-gray-500">
          {language === 'ar' ? 'القوالب' : 'Templates'}
        </DropdownMenuLabel>
        
        <div className="grid grid-cols-2 gap-1 p-1">
          {templates.map((template) => (
            <DropdownMenuItem
              key={template.id}
              onClick={() => onTemplateChange?.(template.id)}
              className={`cursor-pointer flex flex-col items-center p-2 h-auto ${
                currentTemplate === template.id ? 'bg-blue-50 border border-blue-200' : ''
              }`}
            >
              <span className="text-lg mb-1">{template.icon}</span>
              <span className="text-xs text-center">
                {template.name[language as keyof typeof template.name]}
              </span>
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator />

        {/* Color Themes */}
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-gray-500">
          {language === 'ar' ? 'ألوان التصميم' : 'Color Themes'}
        </DropdownMenuLabel>
        
        <div className="grid grid-cols-4 gap-2 p-2">
          {colorThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => onColorThemeChange?.(theme.id)}
              className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-gray-400 transition-colors relative group"
              style={{ backgroundColor: theme.color }}
              title={theme.name[language as keyof typeof theme.name]}
            >
              <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white px-1 rounded text-center whitespace-nowrap">
                {theme.name[language as keyof typeof theme.name]}
              </span>
            </button>
          ))}
        </div>

        <DropdownMenuSeparator />

        {/* Export Options */}
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-gray-500">
          {language === 'ar' ? 'تصدير السيرة الذاتية' : 'Export CV'}
        </DropdownMenuLabel>
        
        {onExport && (
          <>
            <DropdownMenuItem onClick={() => onExport('pdf')} className="cursor-pointer">
              <Download className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'تحميل PDF' : 'Download PDF'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onExport('html')} className="cursor-pointer">
              <FileText className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'تحميل HTML' : 'Download HTML'}
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuSeparator />

        {/* Additional Settings */}
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-gray-500">
          {language === 'ar' ? 'إعدادات إضافية' : 'Additional Settings'}
        </DropdownMenuLabel>
        
        <DropdownMenuItem className="cursor-pointer">
          <Grid3X3 className="h-4 w-4 mr-2" />
          {language === 'ar' ? 'تخطيط الصفحة' : 'Page Layout'}
        </DropdownMenuItem>
        
        <DropdownMenuItem className="cursor-pointer">
          <Sparkles className="h-4 w-4 mr-2" />
          {language === 'ar' ? 'تحسينات ذكية' : 'Smart Enhancements'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}