import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'wouter';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';
import { apiRequest } from '@/lib/queryClient';
import { forgotPasswordSchema } from '@shared/schema';
import type { z } from 'zod';

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const { language, direction } = useLanguage();
  const t = useTranslation();
  const { toast } = useToast();
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: async (data: ForgotPasswordForm) => {
      return await apiRequest('POST', '/api/auth/forgot-password', data);
    },
    onSuccess: (data: any, variables) => {
      setUserEmail(variables.email);
      setIsEmailSent(true);
      toast({
        title: language === 'ar' ? 'تم الإرسال بنجاح' : 'Email Sent Successfully',
        description: language === 'ar' 
          ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني'
          : 'Password reset link has been sent to your email',
      });
    },
    onError: (error: any) => {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: error.message || (language === 'ar' ? 'حدث خطأ أثناء الإرسال' : 'An error occurred while sending'),
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ForgotPasswordForm) => {
    forgotPasswordMutation.mutate(data);
  };

  if (isEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir={direction}>
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-xl">
              {language === 'ar' ? 'تم إرسال البريد الإلكتروني' : 'Email Sent'}
            </CardTitle>
            <CardDescription>
              {language === 'ar' 
                ? 'تحقق من صندوق البريد الإلكتروني الخاص بك'
                : 'Check your email inbox'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Mail className="h-4 w-4" />
              <AlertDescription>
                {language === 'ar' 
                  ? `تم إرسال رابط استعادة كلمة المرور إلى ${userEmail}. تحقق من صندوق البريد الإلكتروني واتبع التعليمات.`
                  : `A password reset link has been sent to ${userEmail}. Check your email inbox and follow the instructions.`}
              </AlertDescription>
            </Alert>
            
            <div className="text-center text-sm text-gray-600">
              {language === 'ar' 
                ? 'لم تتلق البريد الإلكتروني؟ تحقق من مجلد الرسائل المرفوضة أو'
                : "Didn't receive the email? Check your spam folder or"}
              <Button 
                variant="link" 
                className="p-0 h-auto font-medium"
                onClick={() => setIsEmailSent(false)}
              >
                {language === 'ar' ? 'أعد المحاولة' : 'try again'}
              </Button>
            </div>

            <div className="pt-4">
              <Link href="/login">
                <Button variant="outline" className="w-full">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir={direction}>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            {language === 'ar' ? 'استعادة كلمة المرور' : 'Reset Password'}
          </CardTitle>
          <CardDescription>
            {language === 'ar' 
              ? 'أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور'
              : 'Enter your email to receive a password reset link'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                {...register('email')}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={forgotPasswordMutation.isPending}
            >
              {forgotPasswordMutation.isPending
                ? (language === 'ar' ? 'جاري الإرسال...' : 'Sending...')
                : (language === 'ar' ? 'إرسال رابط الاستعادة' : 'Send Reset Link')
              }
            </Button>

            <div className="text-center">
              <Link href="/login">
                <Button variant="link" className="text-sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  {language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}