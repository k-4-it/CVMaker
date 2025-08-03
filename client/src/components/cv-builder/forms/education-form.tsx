import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Education } from '@/types/cv';

interface EducationFormProps {
  cvData: any;
}

export default function EducationForm({ cvData }: EducationFormProps) {
  const { cvState, addEducation, updateEducation, removeEducation } = cvData;
  const { education } = cvState.data;

  const handleAddEducation = () => {
    const newEducation: Omit<Education, 'id'> = {
      degree: '',
      institution: '',
      graduationYear: new Date().getFullYear(),
      gpa: '',
    };
    addEducation(newEducation);
  };

  const handleUpdateEducation = (id: string, field: string, value: any) => {
    updateEducation(id, { [field]: value });
  };

  const handleRemoveEducation = (id: string) => {
    removeEducation(id);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🎓</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">التعليم والمؤهلات</h2>
          <p className="text-gray-600">أضف مؤهلاتك الأكاديمية والتدريبية</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">أضف مؤهلاتك الأكاديمية والتدريبية</p>
            <Button 
              onClick={handleAddEducation}
              className="bg-primary text-white hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة مؤهل
            </Button>
          </div>

          <div className="space-y-4">
            {education.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                لم تتم إضافة أي مؤهل تعليمي بعد. انقر على "إضافة مؤهل" للبدء.
              </div>
            ) : (
              education.map((edu: Education) => (
                <div
                  key={edu.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 relative fade-in"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="drag-handle text-gray-400 cursor-move">
                      <GripVertical className="h-5 w-5" />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveEducation(edu.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        الدرجة العلمية
                      </Label>
                      <Input
                        type="text"
                        placeholder="مثل: بكالوريوس علوم الحاسب"
                        value={edu.degree}
                        onChange={(e) => handleUpdateEducation(edu.id, 'degree', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        اسم المؤسسة
                      </Label>
                      <Input
                        type="text"
                        placeholder="اسم الجامعة أو المؤسسة التعليمية"
                        value={edu.institution}
                        onChange={(e) => handleUpdateEducation(edu.id, 'institution', e.target.value)}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        سنة التخرج
                      </Label>
                      <Input
                        type="number"
                        placeholder="2023"
                        min="1950"
                        max="2030"
                        value={edu.graduationYear}
                        onChange={(e) => handleUpdateEducation(edu.id, 'graduationYear', parseInt(e.target.value))}
                        className="p-3"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        المعدل التراكمي (اختياري)
                      </Label>
                      <Input
                        type="text"
                        placeholder="3.8/4.0"
                        value={edu.gpa || ''}
                        onChange={(e) => handleUpdateEducation(edu.id, 'gpa', e.target.value)}
                        className="p-3"
                      />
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
