import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Language } from '@/types/cv';

interface LanguagesFormProps {
  cvData: any;
}

export default function LanguagesForm({ cvData }: LanguagesFormProps) {
  const { cvState, addLanguage, updateLanguage, removeLanguage } = cvData;
  const { languages } = cvState.data;

  const handleAddLanguage = () => {
    const newLanguage: Omit<Language, 'id'> = {
      name: '',
      level: 'متوسط',
    };
    addLanguage(newLanguage);
  };

  const handleUpdateLanguage = (id: string, field: string, value: any) => {
    updateLanguage(id, { [field]: value });
  };

  const handleRemoveLanguage = (id: string) => {
    removeLanguage(id);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🌍</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">اللغات</h2>
          <p className="text-gray-600">أضف اللغات التي تتقنها مع مستوى الإتقان</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">أضف اللغات التي تتقنها مع مستوى الإتقان</p>
            <Button 
              onClick={handleAddLanguage}
              className="bg-primary text-white hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة لغة
            </Button>
          </div>

          <div className="space-y-4">
            {languages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                لم تتم إضافة أي لغة بعد. انقر على "إضافة لغة" للبدء.
              </div>
            ) : (
              languages.map((language: Language) => (
                <div
                  key={language.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 relative fade-in"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="drag-handle text-gray-400 cursor-move">
                      <GripVertical className="h-5 w-5" />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveLanguage(language.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        اللغة
                      </Label>
                      <Input
                        type="text"
                        placeholder="مثل: الإنجليزية"
                        value={language.name}
                        onChange={(e) => handleUpdateLanguage(language.id, 'name', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        مستوى الإتقان
                      </Label>
                      <Select 
                        value={language.level} 
                        onValueChange={(value) => handleUpdateLanguage(language.id, 'level', value)}
                      >
                        <SelectTrigger className="p-3">
                          <SelectValue placeholder="اختر المستوى" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="مبتدئ">مبتدئ</SelectItem>
                          <SelectItem value="متوسط">متوسط</SelectItem>
                          <SelectItem value="متقدم">متقدم</SelectItem>
                          <SelectItem value="محترف">محترف</SelectItem>
                          <SelectItem value="لغة أم">لغة أم</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
