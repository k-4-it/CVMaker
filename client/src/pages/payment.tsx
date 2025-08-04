import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Check, CreditCard, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useToast } from '@/hooks/use-toast';

export default function Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  const { toast } = useToast();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Show message about Stripe setup
    toast({
      title: language === 'ar' ? 'نظام الدفع قيد الإعداد' : 'Payment System Setup',
      description: language === 'ar' ? 'سيتم إضافة نظام الدفع قريباً. يرجى المحاولة لاحقاً.' : 'Payment system will be added soon. Please try again later.',
      variant: 'default',
    });
    
    setIsProcessing(false);
  };

  // Payment processing will be added later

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
              <Link href="/step-by-step">
                <Button variant="outline">
                  <ArrowLeft className={`h-4 w-4 ${direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'العودة للسيرة الذاتية' : 'Back to CV'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Payment Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'إكمال عملية الشراء' : 'Complete Your Purchase'}
            </h2>
            <p className="text-gray-600">
              {language === 'ar' 
                ? 'ادفع الآن لتحميل سيرتك الذاتية الاحترافية' 
                : 'Pay now to download your professional CV'
              }
            </p>
          </div>

          {/* Pricing Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">
                {language === 'ar' ? 'سيرة ذاتية احترافية' : 'Professional CV'}
              </CardTitle>
              <CardDescription className="text-center">
                {language === 'ar' 
                  ? 'احصل على سيرتك الذاتية بتصميم احترافي وجاهزة للطباعة' 
                  : 'Get your professionally designed CV ready for print'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {language === 'ar' ? 'سعر خاص' : 'Special Price'}
                </div>
                <Badge variant="secondary" className="text-sm">
                  {language === 'ar' ? 'دفعة واحدة فقط' : 'One-time payment'}
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'تحميل فوري بصيغة PDF' : 'Instant PDF download'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'جودة طباعة عالية' : 'High-quality print ready'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'تصميم احترافي قابل للتخصيص' : 'Professional customizable design'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'دعم فني مجاني' : 'Free technical support'}
                  </span>
                </div>
              </div>

              <Button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full"
                size="lg"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {language === 'ar' ? 'جاري المعالجة...' : 'Processing...'}
                  </>
                ) : (
                  <>
                    <CreditCard className={`h-5 w-5 ${direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' 
                      ? `ادفع ${priceInOMR} ريال عماني` 
                      : `Pay ${priceInOMR} OMR`
                    }
                  </>
                )}
              </Button>

              <div className="mt-4 text-center text-xs text-gray-500">
                {language === 'ar' 
                  ? 'دفع آمن ومشفر • معالجة فورية • استرداد مجاني خلال 24 ساعة' 
                  : 'Secure encrypted payment • Instant processing • Free 24h refund'
                }
              </div>
            </CardContent>
          </Card>

          {/* Security Info */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-green-800">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <Check className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">
                    {language === 'ar' ? 'دفع آمن ومضمون' : 'Secure & Protected Payment'}
                  </h4>
                  <p className="text-sm text-green-700">
                    {language === 'ar' 
                      ? 'جميع المدفوعات محمية بتشفير SSL وبروتوكولات الأمان العالمية' 
                      : 'All payments are protected with SSL encryption and global security protocols'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}