import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, FileText, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';

const registerSchema = z.object({
  username: z.string()
    .min(3, 'اسم المستخدم يجب أن يكون 3 أحرف على الأقل')
    .max(20, 'اسم المستخدم لا يجب أن يتجاوز 20 حرف')
    .regex(/^[a-zA-Z0-9_]+$/, 'اسم المستخدم يجب أن يحتوي على أحرف وأرقام فقط'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .regex(/[A-Z]/, 'كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل')
    .regex(/[a-z]/, 'كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل')
    .regex(/[0-9]/, 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل')
    .regex(/[@,.!-]/, 'كلمة المرور يجب أن تحتوي على رمز خاص واحد على الأقل (@,.!-)'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'كلمة المرور غير متطابقة',
  path: ['confirmPassword']
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterForm) => {
      const { confirmPassword, ...registerData } = data;
      return apiRequest('POST', '/api/auth/register', registerData);
    },
    onSuccess: () => {
      // Invalidate auth cache to refresh user state
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      
      toast({
        title: language === 'ar' ? 'تم التسجيل بنجاح!' : 'Registration Successful!',
        description: language === 'ar' ? 'مرحباً بك! يمكنك الآن إنشاء أول سيرة ذاتية مجاناً' : 'Welcome! You can now create your first CV for free',
      });
      
      // Small delay to ensure cache is updated
      setTimeout(() => {
        setLocation('/home');
      }, 100);
    },
    onError: (error: any) => {
      console.error('Registration error:', error);
      
      // Handle specific field errors
      if (error.message && error.message.includes('اسم المستخدم موجود بالفعل')) {
        toast({
          title: language === 'ar' ? 'خطأ في التسجيل' : 'Registration Error',
          description: language === 'ar' ? 'اسم المستخدم موجود بالفعل، يرجى اختيار اسم آخر' : 'Username already exists, please choose another',
          variant: 'destructive',
        });
      } else if (error.message && error.message.includes('البريد الإلكتروني مسجل بالفعل')) {
        toast({
          title: language === 'ar' ? 'خطأ في التسجيل' : 'Registration Error',
          description: language === 'ar' ? 'البريد الإلكتروني مسجل بالفعل، يرجى استخدام بريد آخر' : 'Email already registered, please use another',
          variant: 'destructive',
        });
      } else {
        toast({
          title: language === 'ar' ? 'خطأ في التسجيل' : 'Registration Error',
          description: error.message || (language === 'ar' ? 'حدث خطأ أثناء التسجيل' : 'An error occurred during registration'),
          variant: 'destructive',
        });
      }
    }
  });

  const onSubmit = (data: RegisterForm) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={direction}>
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t('appTitle')}</h1>
                <p className="text-sm text-gray-600">{t('appSubtitle')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Link href="/">
                <Button variant="outline">
                  <ArrowLeft className={`h-4 w-4 ${direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Registration Form محسن للجوال */}
      <div className="flex items-center justify-center py-6 sm:py-12 px-2 sm:px-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="space-y-2 pb-4">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="h-7 w-7 text-white" />
              </div>
            </div>
            <CardTitle className="text-xl sm:text-2xl text-center font-bold">{t('register')}</CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              {language === 'ar' 
                ? 'أنشئ حساباً مجانياً واحصل على قالب مجاني لسيرتك الذاتية'
                : 'Create a free account and get a free CV template'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            {/* مميزات التسجيل المجاني */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <h4 className="font-semibold text-green-800 text-sm mb-2">
                {language === 'ar' ? '✨ مميزات التسجيل المجاني:' : '✨ Free Registration Benefits:'}
              </h4>
              <ul className="text-xs text-green-700 space-y-1">
                <li>• {language === 'ar' ? 'قالب سيرة ذاتية مجاني واحد' : 'One free CV template'}</li>
                <li>• {language === 'ar' ? 'حفظ البيانات والتعديل لاحقاً' : 'Save data and edit later'}</li>
                <li>• {language === 'ar' ? 'دعم كامل للعربية والإنجليزية' : 'Full Arabic & English support'}</li>
                <li>• {language === 'ar' ? 'قوالب إضافية بـ 3 ريال فقط' : 'Additional templates for only 3 OMR'}</li>
              </ul>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">
                  {language === 'ar' ? 'اسم المستخدم' : 'Username'}
                </Label>
                <Input
                  id="username"
                  placeholder={language === 'ar' ? 'اسم المستخدم (بالإنجليزية)' : 'Username (English only)'}
                  className="h-10"
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-xs text-red-600">{errors.username.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={language === 'ar' ? 'البريد الإلكتروني' : 'Email address'}
                  className="h-10"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  {language === 'ar' ? 'كلمة المرور الآمنة' : 'Secure Password'}
                </Label>
                {/* شرح متطلبات كلمة المرور */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-2">
                  <p className="text-xs text-blue-700 font-medium mb-1">
                    {language === 'ar' ? 'يجب أن تحتوي كلمة المرور على:' : 'Password must contain:'}
                  </p>
                  <ul className="text-xs text-blue-600 space-y-0.5">
                    <li>• {language === 'ar' ? '8 أحرف على الأقل' : 'At least 8 characters'}</li>
                    <li>• {language === 'ar' ? 'حرف كبير (A)' : 'Uppercase letter (A)'}</li>
                    <li>• {language === 'ar' ? 'حرف صغير (a)' : 'Lowercase letter (a)'}</li>
                    <li>• {language === 'ar' ? 'رقم (1,2,3)' : 'Number (1,2,3)'}</li>
                    <li>• {language === 'ar' ? 'رمز خاص (@,.!-)' : 'Special character (@,.!-)'}</li>
                  </ul>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={language === 'ar' ? 'مثال: Aa@123-abc' : 'Example: Aa@123-abc'}
                    className="h-10 pr-10"
                    {...register('password')}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium">
                  {language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder={language === 'ar' ? 'أعد إدخال كلمة المرور' : 'Re-enter password'}
                    className="h-10 pr-10"
                    {...register('confirmPassword')}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
                )}
              </div>
              
              {/* شروط الاستخدام */}
              <div className="bg-gray-50 border rounded-lg p-3">
                <p className="text-xs text-gray-600 leading-relaxed">
                  {language === 'ar' 
                    ? 'بالتسجيل، أوافق على شروط الاستخدام وسياسة الخصوصية. التسجيل مجاني ويمكنك إنشاء سيرة ذاتية واحدة مجاناً.'
                    : 'By registering, I agree to the Terms of Service and Privacy Policy. Registration is free and includes one complimentary CV.'
                  }
                </p>
              </div>
              
              <Button type="submit" className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {language === 'ar' ? 'جاري التسجيل...' : 'Creating Account...'}
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'تسجيل مجاني' : 'Free Registration'}
                  </>
                )}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mb-3">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  ✓ {language === 'ar' ? 'مجاني 100%' : '100% Free'}
                </span>
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  ✓ {language === 'ar' ? 'بدون اشتراك' : 'No Subscription'}
                </span>
              </div>
              
              <div className="border-t pt-4">
                <span className="text-sm text-gray-600">
                  {language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?'}
                </span>{' '}
                <Link href="/login">
                  <Button variant="link" className="p-0 h-auto text-blue-600 font-semibold">
                    {t('login')}
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="mt-4 flex justify-center">
              <LanguageSwitcher />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}