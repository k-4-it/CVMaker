import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface ColorThemeSelectorProps {
  selectedTheme: string;
  onThemeChange: (theme: string) => void;
}

const colorThemes = [
  { id: 'blue', name: 'أزرق', color: '#1e40af', secondary: '#3b82f6' },
  { id: 'green', name: 'أخضر', color: '#059669', secondary: '#10b981' },
  { id: 'purple', name: 'بنفسجي', color: '#7c3aed', secondary: '#8b5cf6' },
  { id: 'red', name: 'أحمر', color: '#dc2626', secondary: '#ef4444' },
  { id: 'orange', name: 'برتقالي', color: '#ea580c', secondary: '#f97316' },
  { id: 'pink', name: 'وردي', color: '#db2777', secondary: '#ec4899' },
  { id: 'indigo', name: 'نيلي', color: '#4f46e5', secondary: '#6366f1' },
  { id: 'gray', name: 'رمادي', color: '#374151', secondary: '#6b7280' },
];

export default function ColorThemeSelector({ selectedTheme, onThemeChange }: ColorThemeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">الألوان</h3>
      <div className="grid grid-cols-4 gap-3">
        {colorThemes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onThemeChange(theme.id)}
            className={`
              relative p-3 rounded-lg border-2 transition-all duration-200 hover:scale-105
              ${selectedTheme === theme.id 
                ? 'border-gray-800 shadow-lg' 
                : 'border-gray-200 hover:border-gray-300'
              }
            `}
          >
            <div className="flex flex-col items-center space-y-2">
              <div className="flex space-x-1">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: theme.color }}
                />
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: theme.secondary }}
                />
              </div>
              <span className="text-xs font-medium text-gray-700">
                {theme.name}
              </span>
            </div>
            {selectedTheme === theme.id && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-800 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}