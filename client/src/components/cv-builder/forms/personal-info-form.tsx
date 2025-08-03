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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">👤</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">المعلومات الشخصية</h2>
          <p className="text-gray-600">أضف معلوماتك الأساسية لإنشاء سيرة ذاتية مميزة</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <Label htmlFor="fullName" className="text-sm font-semibold text-gray-800">
                الاسم الكامل *
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="أدخل اسمك الكامل"
                value={personalInfo.fullName}
                onChange={handleInputChange('fullName')}
                className="h-12 text-lg border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="jobTitle" className="text-sm font-semibold text-gray-800">
                المسمى الوظيفي *
              </Label>
              <Input
                id="jobTitle"
                type="text"
                placeholder="مثل: مطور برمجيات"
                value={personalInfo.jobTitle}
                onChange={handleInputChange('jobTitle')}
                className="h-12 text-lg border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl"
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

          <div className="mt-8 space-y-3">
            <Label htmlFor="summary" className="text-sm font-semibold text-gray-800">
              نبذة شخصية
            </Label>
            <Textarea
              id="summary"
              placeholder="اكتب نبذة مختصرة عن نفسك وخبراتك وأهدافك المهنية..."
              value={personalInfo.summary}
              onChange={handleInputChange('summary')}
              className="h-36 resize-none text-lg border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl p-4"
            />
            <p className="text-xs text-gray-500">اكتب 2-3 جمل تلخص خبراتك ومهاراتك الأساسية</p>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
            <Label className="text-sm font-semibold text-gray-800 mb-4 block">
              الصورة الشخصية (اختيارية)
            </Label>
            <div className="flex items-center gap-6">
              <div className="w-28 h-28 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden border-4 border-white shadow-sm">
                {profileImagePreview ? (
                  <img src={profileImagePreview} alt="الصورة الشخصية" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="h-10 w-10 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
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
                  variant="outline"
                  className="h-12 px-6 text-primary border-primary hover:bg-primary hover:text-white rounded-xl"
                >
                  <Upload className="h-5 w-5 ml-2" />
                  اختيار صورة
                </Button>
                <p className="text-sm text-gray-500 mt-2">صورة احترافية واضحة • JPG أو PNG • أقل من 2MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
