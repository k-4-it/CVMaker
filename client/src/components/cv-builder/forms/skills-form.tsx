import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { Skill } from '@/types/cv';

interface SkillsFormProps {
  cvData: any;
}

export default function SkillsForm({ cvData }: SkillsFormProps) {
  const { cvState, addSkill, updateSkill, removeSkill } = cvData;
  const { skills } = cvState.data;

  const handleAddSkill = (type: 'technical' | 'soft') => {
    const newSkill: Omit<Skill, 'id'> = {
      name: '',
      level: 'متوسط',
    };
    addSkill(type, newSkill);
  };

  const handleUpdateSkill = (type: 'technical' | 'soft', id: string, field: string, value: any) => {
    updateSkill(type, id, { [field]: value });
  };

  const handleRemoveSkill = (type: 'technical' | 'soft', id: string) => {
    removeSkill(type, id);
  };

  const renderSkillSection = (type: 'technical' | 'soft', title: string, icon: string) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <span className="text-primary ml-2">{icon}</span>
        {title}
      </h4>
      
      <div className="space-y-3">
        {skills[type].length === 0 ? (
          <div className="text-center py-4 text-gray-500 text-sm">
            لم تتم إضافة أي مهارة بعد
          </div>
        ) : (
          skills[type].map((skill: Skill) => (
            <div key={skill.id} className="flex items-center gap-2 fade-in">
              <Input
                type="text"
                placeholder="اسم المهارة"
                value={skill.name}
                onChange={(e) => handleUpdateSkill(type, skill.id, 'name', e.target.value)}
                className="flex-1 p-2"
              />
              <Select 
                value={skill.level} 
                onValueChange={(value) => handleUpdateSkill(type, skill.id, 'level', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="مبتدئ">مبتدئ</SelectItem>
                  <SelectItem value="متوسط">متوسط</SelectItem>
                  <SelectItem value="متقدم">متقدم</SelectItem>
                  <SelectItem value="خبير">خبير</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveSkill(type, skill.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </div>
      
      <Button
        variant="ghost"
        onClick={() => handleAddSkill(type)}
        className="mt-4 text-primary hover:text-primary/80 font-medium"
      >
        <Plus className="h-4 w-4 ml-2" />
        إضافة {type === 'technical' ? 'مهارة تقنية' : 'مهارة شخصية'}
      </Button>
    </div>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">⚙️</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">المهارات والكفاءات</h2>
          <p className="text-gray-600">أضف مهاراتك التقنية والشخصية</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderSkillSection('technical', 'المهارات التقنية', '💻')}
          {renderSkillSection('soft', 'المهارات الشخصية', '👥')}
        </div>
      </div>
    </div>
  );
}
