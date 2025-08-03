import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';
import { FileText, Globe, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Footer() {
  const { language, direction } = useLanguage();
  const { t } = useTranslation(language);
  
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white mt-auto" dir={direction}>
      {/* القسم المدمج */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* معلومات المنصة */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{t('appTitle')}</h3>
                <p className="text-blue-400 text-sm">{t('appSubtitle')}</p>
              </div>
            </div>
            
            {/* معلومات المطور */}
            <div className="text-center lg:text-right">
              <div className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-lg p-4 border border-blue-500/20">
                <h5 className="font-semibold text-blue-400 mb-1">
                  {language === 'ar' ? 'خالد البحري - 2025' : 'Khalid Al-Bahri - 2025'}
                </h5>
                <div className="text-xs text-gray-400 space-y-1">
                  <p className="flex items-center justify-center lg:justify-end">
                    <Globe className="h-3 w-3 mr-2" />
                    {t('location')}
                  </p>
                  <p className="text-blue-400 font-mono">
                    {language === 'ar' ? 'الدعم: ' : 'Support: '}93320777 - 77277708
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* شريط الحقوق */}
          <div className="border-t border-gray-700/50 mt-6 pt-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm text-center">
                {t('copyright')}
              </p>
              <div className="flex items-center gap-3 text-xs">
                <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-0">
                  ✓ {language === 'ar' ? 'نسخة 2025' : 'Version 2025'}
                </Badge>
                <span className="text-gray-500">
                  {language === 'ar' ? 'صُنع بـ ❤️ في عُمان' : 'Made with ❤️ in Oman'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}