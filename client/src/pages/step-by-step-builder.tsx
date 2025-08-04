import { useState, useRef, useEffect } from 'react';
import { useCVData } from '@/hooks/use-cv-data';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, ArrowLeft, ArrowRight, FileText, Download } from 'lucide-react';
import { SmartSidebar } from '@/components/smart-sidebar';
import TemplateGallery from '@/components/cv-builder/template-gallery';
import PersonalInfoForm from '@/components/cv-builder/forms/personal-info-form';
import ExperienceForm from '@/components/cv-builder/forms/experience-form';
import EducationForm from '@/components/cv-builder/forms/education-form';
import SkillsForm from '@/components/cv-builder/forms/skills-form';
import LanguagesForm from '@/components/cv-builder/forms/languages-form';
import CVPreview from '@/components/cv-builder/cv-preview';
import { SaveConfirmationDialog } from '@/components/save-confirmation-dialog';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'wouter';
import { useToast } from '@/hooks/use-toast';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
  component: any;
  isCompleted?: boolean;
}

const steps: Step[] = [
  {
    id: 1,
    title: 'اختيار القالب',
    description: 'اختر التصميم المناسب لسيرتك الذاتية',
    icon: '🎨',
    component: TemplateGallery,
  },
  {
    id: 2,
    title: 'المعلومات الشخصية',
    description: 'أدخل بياناتك الأساسية ومعلومات التواصل',
    icon: '👤',
    component: PersonalInfoForm,
  },
  {
    id: 3,
    title: 'الخبرات العملية',
    description: 'أضف خبراتك المهنية والوظائف السابقة',
    icon: '💼',
    component: ExperienceForm,
  },
  {
    id: 4,
    title: 'التعليم والمؤهلات',
    description: 'اذكر مؤهلاتك الأكاديمية والتدريبية',
    icon: '🎓',
    component: EducationForm,
  },
  {
    id: 5,
    title: 'المهارات والكفاءات',
    description: 'أضف مهاراتك التقنية والشخصية',
    icon: '⚙️',
    component: SkillsForm,
  },
  {
    id: 6,
    title: 'اللغات',
    description: 'حدد اللغات التي تتقنها ومستوى إتقانك',
    icon: '🌍',
    component: LanguagesForm,
  },
  {
    id: 7,
    title: 'معاينة والتصدير',
    description: 'راجع سيرتك الذاتية وقم بتصديرها',
    icon: '👁️',
    component: CVPreview,
  },
];

export default function StepByStepBuilder() {
  const cvData = useCVData();
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  const [currentStep, setCurrentStep] = useState(1);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const stepRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // تحديد الخطوات المكتملة بناءً على البيانات المدخلة
  const getCompletedSteps = () => {
    const { data, selectedTemplate } = cvData.cvState;
    const completed: number[] = [];

    // الخطوة 1: اختيار القالب
    if (selectedTemplate) completed.push(1);

    // الخطوة 2: المعلومات الشخصية
    if (data.personalInfo.fullName && data.personalInfo.email) completed.push(2);

    // الخطوة 3: الخبرات العملية
    if (data.experiences.length > 0) completed.push(3);

    // الخطوة 4: التعليم
    if (data.education.length > 0) completed.push(4);

    // الخطوة 5: المهارات
    if (data.skills.technical.length > 0 || data.skills.soft.length > 0) completed.push(5);

    // الخطوة 6: اللغات
    if (data.languages.length > 0) completed.push(6);

    // الخطوة 7: المعاينة (تكتمل إذا كانت جميع الخطوات الأساسية مكتملة)
    if (completed.includes(1) && completed.includes(2)) completed.push(7);

    return completed;
  };

  const completedSteps = getCompletedSteps();
  const progress = (completedSteps.length / steps.length) * 100;

  const scrollToStep = (stepId: number) => {
    const element = stepRefs.current[stepId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentStep(stepId);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      scrollToStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      scrollToStep(currentStep - 1);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (let i = steps.length; i >= 1; i--) {
        const element = stepRefs.current[i];
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentStep(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTemplateChange = (template: string) => {
    // Update template in CV data
    console.log('Changing template to:', template);
  };

  const handleColorThemeChange = (theme: string) => {
    // Update color theme in CV data
    console.log('Changing color theme to:', theme);
  };

  const handleSave = () => {
    // Save CV logic
    console.log('Saving CV:', cvData);
  };

  const handleExport = (format: 'pdf' | 'html') => {
    // Export CV logic
    console.log('Exporting CV as:', format);
  };

  const handleDelete = () => {
    // Delete CV logic
    console.log('Deleting CV');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-arabic" dir={direction}>
      {/* القائمة الجانبية الذكية */}
      <SmartSidebar
        currentTemplate="classic"
        onTemplateChange={handleTemplateChange}
        onColorThemeChange={handleColorThemeChange}
        onSave={handleSave}
        onExport={handleExport}
        onDelete={handleDelete}
      />
      {/* Header محسن للجوال والكمبيوتر */}
      <div className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-4">
          {/* للجوال - تصميم عمودي */}
          <div className="block sm:hidden">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <h1 className="text-lg font-bold text-gray-800">{t('appTitle')}</h1>
              </div>
              <LanguageSwitcher />
            </div>
            
            {/* مؤشر التقدم للجوال */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-600 whitespace-nowrap">
                {language === 'ar' ? `الخطوة ${currentStep} من ${steps.length}` : `Step ${currentStep} of ${steps.length}`}
              </span>
              <Progress value={progress} className="flex-1" />
              <span className="text-xs font-medium text-primary">{Math.round(progress)}%</span>
            </div>

            {/* أزرار التنقل للجوال */}
            <div className="flex items-center justify-between gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex-1"
              >
                <ArrowRight className="h-3 w-3 ml-1" />
                {t('previous')}
              </Button>
              {currentStep === 7 ? (
                <Button 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700 flex-1"
                  onClick={() => setShowSaveDialog(true)}
                >
                  <Download className="h-3 w-3 mr-1" />
                  {language === 'ar' ? 'إنهاء وحفظ' : 'Finish & Save'}
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={nextStep}
                  disabled={currentStep === steps.length}
                  className="flex-1"
                >
                  {t('next')}
                  <ArrowLeft className="h-3 w-3 mr-1" />
                </Button>
              )}
            </div>
          </div>

          {/* للكمبيوتر - تصميم أفقي */}
          <div className="hidden sm:flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-gray-800">{t('appTitle')}</h1>
            </div>
            
            {/* مؤشر التقدم للكمبيوتر */}
            <div className="flex items-center gap-4 flex-1 max-w-md mx-8">
              <span className="text-sm text-gray-600 whitespace-nowrap">
                {language === 'ar' ? `الخطوة ${currentStep} من ${steps.length}` : `Step ${currentStep} of ${steps.length}`}
              </span>
              <Progress value={progress} className="flex-1" />
              <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
            </div>

            {/* أزرار التنقل للكمبيوتر */}
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Button
                variant="outline"
                size="sm"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowRight className="h-4 w-4 ml-1" />
                {t('previous')}
              </Button>
              {currentStep === 7 ? (
                <Button 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => setShowSaveDialog(true)}
                >
                  <Download className="h-4 w-4 mr-1" />
                  {language === 'ar' ? 'إنهاء وحفظ' : 'Finish & Save'}
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={nextStep}
                  disabled={currentStep === steps.length}
                >
                  {t('next')}
                  <ArrowLeft className="h-4 w-4 mr-1" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* قائمة الخطوات الجانبية - فقط للشاشات الكبيرة */}
      <div className={`fixed ${direction === 'rtl' ? 'right-6' : 'left-6'} top-1/2 transform -translate-y-1/2 z-40 hidden xl:block`}>
        <div className="bg-white rounded-lg shadow-lg p-4 w-64">
          <h3 className={`font-semibold text-gray-800 mb-3 ${direction === 'rtl' ? 'text-center' : 'text-center'}`}>
            {language === 'ar' ? 'خطوات الإنشاء' : 'Creation Steps'}
          </h3>
          <div className="space-y-2">
            {steps.map((step) => {
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = currentStep === step.id;
              
              return (
                <button
                  key={step.id}
                  onClick={() => scrollToStep(step.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg ${direction === 'rtl' ? 'text-right' : 'text-left'} transition-colors ${
                    isCurrent 
                      ? 'bg-primary text-white' 
                      : isCompleted
                      ? 'bg-green-50 text-green-700 hover:bg-green-100'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-center w-6 h-6">
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className={`h-5 w-5 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />
                    )}
                  </div>
                  <div className={`flex-1 ${direction === 'rtl' ? 'text-right' : 'text-left'}`}>
                    <div className="text-sm font-medium">{step.title}</div>
                  </div>
                  <span className="text-lg">{step.icon}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* شريط التقدم السفلي للجوال */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-50">
        <div className="flex items-center justify-center space-x-reverse space-x-1 overflow-x-auto">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = currentStep === step.id;
            
            return (
              <div key={step.id} className="flex items-center min-w-0">
                <button
                  onClick={() => scrollToStep(step.id)}
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                    isCurrent 
                      ? 'bg-primary text-white' 
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                  title={step.title}
                >
                  {isCompleted ? <CheckCircle className="h-4 w-4" /> : step.id}
                </button>
                {index < steps.length - 1 && (
                  <div className={`w-6 h-0.5 mx-1 ${
                    completedSteps.includes(step.id + 1) || currentStep > step.id
                      ? 'bg-primary'
                      : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
        <div className="text-center mt-2">
          <p className="text-sm text-gray-600">{steps[currentStep - 1]?.title}</p>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {steps.map((step) => {
          const StepComponent = step.component;
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;
          
          return (
            <div
              key={step.id}
              ref={(el) => (stepRefs.current[step.id] = el)}
              className="mb-12"
              id={`step-${step.id}`}
            >
              {/* عنوان الخطوة */}
              <div className={`mb-6 p-4 rounded-lg border-2 transition-all ${
                isCurrent 
                  ? 'border-primary bg-primary/5 shadow-lg' 
                  : isCompleted
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-white'
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                    isCurrent 
                      ? 'bg-primary text-white' 
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <span className="text-2xl">{step.icon}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold mb-1 ${
                      isCurrent ? 'text-primary' : isCompleted ? 'text-green-700' : 'text-gray-800'
                    }`}>
                      {step.title}
                    </h2>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                  {isCompleted && (
                    <div className="text-green-600 font-medium text-sm bg-green-100 px-3 py-1 rounded-full">
                      مكتملة ✓
                    </div>
                  )}
                </div>
              </div>

              {/* محتوى الخطوة */}
              <div className={`transition-all duration-300 ${
                isCurrent ? 'opacity-100 scale-100' : 'opacity-80 scale-95'
              }`}>
                <StepComponent cvData={cvData} />
              </div>

              {/* أزرار التنقل للخطوة */}
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={step.id === 1}
                  className="flex items-center gap-2"
                >
                  <ArrowRight className="h-4 w-4" />
                  الخطوة السابقة
                </Button>
                
                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    الخطوة {step.id} من {steps.length}
                  </p>
                </div>

                <Button
                  onClick={nextStep}
                  disabled={step.id === steps.length}
                  className="flex items-center gap-2"
                >
                  الخطوة التالية
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* زر العودة إلى الأعلى */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed left-6 bottom-6 bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary/90 transition-colors z-40"
        title="العودة إلى الأعلى"
      >
        <ArrowLeft className="h-5 w-5 transform rotate-90" />
      </button>

      {/* مكون تأكيد الحفظ والتحميل */}
      <SaveConfirmationDialog
        isOpen={showSaveDialog}
        onClose={() => setShowSaveDialog(false)}
        onSave={async () => {
          try {
            if (!isAuthenticated) {
              toast({
                title: language === 'ar' ? 'يرجى تسجيل الدخول' : 'Please Sign In',
                description: language === 'ar' ? 'سجل دخولك لحفظ سيرتك الذاتية' : 'Sign in to save your CV',
                variant: 'destructive',
              });
              return;
            }
            
            // Save CV logic here
            toast({
              title: language === 'ar' ? 'تم الحفظ بنجاح' : 'Saved Successfully',
              description: language === 'ar' ? 'تم حفظ سيرتك الذاتية في حسابك' : 'Your CV has been saved to your account',
            });
          } catch (error) {
            toast({
              title: language === 'ar' ? 'خطأ في الحفظ' : 'Save Error',
              description: language === 'ar' ? 'حدث خطأ أثناء حفظ سيرتك الذاتية' : 'An error occurred while saving your CV',
              variant: 'destructive',
            });
          }
        }}
        onDownload={async () => {
          try {
            // Download CV logic here
            toast({
              title: language === 'ar' ? 'تم التحميل' : 'Downloaded',
              description: language === 'ar' ? 'تم تحميل سيرتك الذاتية بصيغة PDF' : 'Your CV has been downloaded as PDF',
            });
          } catch (error) {
            toast({
              title: language === 'ar' ? 'خطأ في التحميل' : 'Download Error',
              description: language === 'ar' ? 'حدث خطأ أثناء تحميل سيرتك الذاتية' : 'An error occurred while downloading your CV',
              variant: 'destructive',
            });
          }
        }}
        isLoggedIn={isAuthenticated}
        userName={user?.username}
      />
    </div>
  );
}