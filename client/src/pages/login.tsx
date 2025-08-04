import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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

const loginSchema = z.object({
  username: z.string().min(1, 'اسم المستخدم أو البريد الإلكتروني مطلوب'),
  password: z.string().min(1, 'كلمة المرور مطلوبة')
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: ''
    }
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      return apiRequest('POST', '/api/auth/login', data);
    },
    onSuccess: () => {
      // Invalidate auth cache to refresh user state
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      
      toast({
        title: language === 'ar' ? 'تم تسجيل الدخول بنجاح!' : 'Login Successful!',
        description: language === 'ar' ? 'مرحباً بعودتك! يمكنك الآن إدارة سيرك الذاتية' : 'Welcome back! You can now manage your CVs',
      });
      
      // Small delay to ensure cache is updated
      setTimeout(() => {
        setLocation('/home');
      }, 100);
    },
    onError: (error: any) => {
      console.error('Login error:', error);
      toast({
        title: language === 'ar' ? 'خطأ في تسجيل الدخول' : 'Login Error',
        description: error.message || (language === 'ar' ? 'اسم المستخدم أو البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid username/email or password'),
        variant: 'destructive',
      });
    }
  });

  const onSubmit = (data: LoginForm) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={direction}>
      {/* Header محسن للجوال */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="flex items-center gap-1 sm:gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
                  </span>
                </Button>
              </Link>
              
              <div className="flex items-center gap-2">
                <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-4 sm:h-6 w-4 sm:w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                    {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Link href="/register">
                <Button variant="outline" size="sm">
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'تسجيل جديد' : 'Register'}
                  </span>
                  <span className="sm:hidden">
                    {language === 'ar' ? 'جديد' : 'New'}
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Login Form محسن للجوال */}
      <div className="flex items-center justify-center py-6 sm:py-12 px-2 sm:px-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="space-y-2 pb-4">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="h-7 w-7 text-white" />
              </div>
            </div>
            <CardTitle className="text-xl sm:text-2xl text-center font-bold">
              {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              {language === 'ar' 
                ? 'سجل دخولك لإدارة سيرك الذاتية الاحترافية'
                : 'Login to manage your professional CVs'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            {/* مميزات تسجيل الدخول */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <h4 className="font-semibold text-green-800 text-sm mb-2">
                {language === 'ar' ? '✨ بعد تسجيل الدخول:' : '✨ After Login:'}
              </h4>
              <ul className="text-xs text-green-700 space-y-1">
                <li>• {language === 'ar' ? 'إدارة سيرك الذاتية المحفوظة' : 'Manage your saved CVs'}</li>
                <li>• {language === 'ar' ? 'الوصول لجميع القوالب' : 'Access all templates'}</li>
                <li>• {language === 'ar' ? 'حفظ التعديلات تلقائياً' : 'Auto-save changes'}</li>
                <li>• {language === 'ar' ? 'تصدير PDF عالي الجودة' : 'Export high-quality PDF'}</li>
              </ul>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">
                  {language === 'ar' ? 'اسم المستخدم' : 'Username or Email'}
                </Label>
                <Input
                  id="username"
                  placeholder={language === 'ar' ? 'اسم المستخدم أو البريد الإلكتروني' : 'Username or email address'}
                  className="h-10"
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-xs text-red-600">{errors.username.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  {language === 'ar' ? 'كلمة المرور' : 'Password'}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={language === 'ar' ? 'كلمة المرور' : 'Password'}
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
              
              <Button type="submit" className="w-full h-11 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {language === 'ar' ? 'جاري تسجيل الدخول...' : 'Logging in...'}
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                  </>
                )}
              </Button>
            </form>
            
            <div className="mt-6 text-center space-y-3">
              <div>
                <Link href="/forgot-password">
                  <Button variant="link" className="h-auto p-0 text-orange-600 hover:text-orange-700 text-sm">
                    {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                  </Button>
                </Link>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  {language === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?"}{' '}
                  <Link href="/register">
                    <Button variant="link" className="h-auto p-0 text-blue-600 hover:text-blue-700">
                      {language === 'ar' ? 'تسجيل مجاني' : 'Free Registration'}
                    </Button>
                  </Link>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-4 bg-white/50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500">
            © 2025 {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'}. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {language === 'ar' ? 'المطور: خالد البحري - عُمان، مسقط | الدعم الفني: 93320777 - 77277708' : 'Developer: Khalid Al-Bahri - Oman, Muscat | Support: 93320777 - 77277708'}
          </p>
        </div>
      </footer>
    </div>
  );
}