import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Experience } from '@/types/cv';

interface ExperienceFormProps {
  cvData: any;
}

export default function ExperienceForm({ cvData }: ExperienceFormProps) {
  const { cvState, addExperience, updateExperience, removeExperience } = cvData;
  const { experiences } = cvState.data;

  const handleAddExperience = () => {
    const newExperience: Omit<Experience, 'id'> = {
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    };
    addExperience(newExperience);
  };

  const handleUpdateExperience = (id: string, field: string, value: any) => {
    updateExperience(id, { [field]: value });
  };

  const handleRemoveExperience = (id: string) => {
    removeExperience(id);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">💼</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">الخبرات العملية</h2>
          <p className="text-gray-600">أضف خبراتك المهنية بترتيب زمني من الأحدث إلى الأقدم</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex justify-center mb-8">
            <Button 
              onClick={handleAddExperience}
              className="h-12 px-8 bg-primary text-white hover:bg-primary/90 rounded-xl text-lg font-medium"
            >
              <Plus className="h-5 w-5 ml-2" />
              إضافة خبرة جديدة
            </Button>
          </div>

          <div className="space-y-4">
            {experiences.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💼</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">لا توجد خبرات عملية</h3>
                <p className="text-gray-500">ابدأ بإضافة خبراتك المهنية لإنشاء سيرة ذاتية قوية</p>
              </div>
            ) : (
              experiences.map((experience: Experience) => (
                <div
                  key={experience.id}
                  className="bg-gray-50 border border-gray-200 rounded-2xl p-6 relative fade-in hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="drag-handle text-gray-400 cursor-move">
                      <GripVertical className="h-5 w-5" />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveExperience(experience.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        المسمى الوظيفي
                      </Label>
                      <Input
                        type="text"
                        placeholder="مثل: مطور ويب أول"
                        value={experience.title}
                        onChange={(e) => handleUpdateExperience(experience.id, 'title', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        اسم الشركة
                      </Label>
                      <Input
                        type="text"
                        placeholder="اسم الشركة أو المؤسسة"
                        value={experience.company}
                        onChange={(e) => handleUpdateExperience(experience.id, 'company', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        تاريخ البداية
                      </Label>
                      <Input
                        type="month"
                        value={experience.startDate}
                        onChange={(e) => handleUpdateExperience(experience.id, 'startDate', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        تاريخ النهاية
                      </Label>
                      <Input
                        type="month"
                        value={experience.endDate}
                        onChange={(e) => handleUpdateExperience(experience.id, 'endDate', e.target.value)}
                        disabled={experience.isCurrent}
                        className="p-3"
                      />
                      <div className="flex items-center space-x-2 mt-2">
                        <Checkbox
                          id={`current-${experience.id}`}
                          checked={experience.isCurrent}
                          onCheckedChange={(checked) => 
                            handleUpdateExperience(experience.id, 'isCurrent', checked)
                          }
                        />
                        <Label htmlFor={`current-${experience.id}`} className="text-sm text-gray-600">
                          أعمل حالياً في هذا المنصب
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">
                      وصف المهام والإنجازات
                    </Label>
                    <Textarea
                      placeholder="اكتب وصفاً مختصراً لمهامك الأساسية والإنجازات المحققة..."
                      value={experience.description}
                      onChange={(e) => handleUpdateExperience(experience.id, 'description', e.target.value)}
                      className="h-24 resize-none p-3"
                    />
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
