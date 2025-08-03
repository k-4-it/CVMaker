import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Camera, Upload } from 'lucide-react';

interface PersonalInfoFormProps {
  cvData: any;
}

export default function PersonalInfoForm({ cvData }: PersonalInfoFormProps) {
  const { cvState, updatePersonalInfo } = cvData;
  const { personalInfo } = cvState.data;
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updatePersonalInfo({ [field]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        setProfileImagePreview(imageUrl);
        updatePersonalInfo({ profileImage: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center ml-3">
            <span className="text-white text-sm">👤</span>
          </div>
          المعلومات الشخصية
        </h3>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700">
                الاسم الكامل
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="أدخل اسمك الكامل"
                value={personalInfo.fullName}
                onChange={handleInputChange('fullName')}
                className="p-3"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="jobTitle" className="text-sm font-semibold text-gray-700">
                المسمى الوظيفي
              </Label>
              <Input
                id="jobTitle"
                type="text"
                placeholder="مثل: مطور برمجيات"
                value={personalInfo.jobTitle}
                onChange={handleInputChange('jobTitle')}
                className="p-3"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                البريد الإلكتروني
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={personalInfo.email}
                onChange={handleInputChange('email')}
                className="p-3"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                رقم الهاتف
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+966 50 000 0000"
                value={personalInfo.phone}
                onChange={handleInputChange('phone')}
                className="p-3"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm font-semibold text-gray-700">
                العنوان
              </Label>
              <Input
                id="address"
                type="text"
                placeholder="المدينة، البلد"
                value={personalInfo.address}
                onChange={handleInputChange('address')}
                className="p-3"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="website" className="text-sm font-semibold text-gray-700">
                الموقع الإلكتروني/LinkedIn
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://linkedin.com/in/yourname"
                value={personalInfo.website}
                onChange={handleInputChange('website')}
                className="p-3"
              />
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <Label htmlFor="summary" className="text-sm font-semibold text-gray-700">
              نبذة شخصية
            </Label>
            <Textarea
              id="summary"
              placeholder="اكتب نبذة مختصرة عن نفسك وأهدافك المهنية..."
              value={personalInfo.summary}
              onChange={handleInputChange('summary')}
              className="h-32 resize-none p-3"
            />
          </div>

          <div className="mt-6 space-y-2">
            <Label className="text-sm font-semibold text-gray-700">
              الصورة الشخصية
            </Label>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                {profileImagePreview ? (
                  <img src={profileImagePreview} alt="الصورة الشخصية" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="h-8 w-8 text-gray-400" />
                )}
              </div>
              <div>
                <input
                  type="file"
                  id="profileImage"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <Button
                  type="button"
                  onClick={() => document.getElementById('profileImage')?.click()}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <Upload className="h-4 w-4 ml-2" />
                  رفع صورة
                </Button>
                <p className="text-sm text-gray-600 mt-1">JPG, PNG أو GIF (الحد الأقصى 2MB)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
