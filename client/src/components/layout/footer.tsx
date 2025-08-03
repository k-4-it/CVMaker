import { useLanguage } from '@/contexts/language-context';
import { useTranslation } from '@/lib/i18n';

export default function Footer() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <p className="text-sm text-gray-600">
            {t('copyright')}
          </p>
          <div className="mt-2 flex justify-center items-center gap-4 text-xs text-gray-500">
            <span>{t('developer')}</span>
            <span>•</span>
            <span>{t('location')}</span>
            <span>•</span>
            <span>{t('support')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}