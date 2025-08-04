import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { Link } from 'wouter';
import { LanguageSwitcher } from '@/components/language-switcher';
import { UserMenu } from '@/components/user-menu';
import { SmartPanel } from '@/components/smart-panel';
import { useLanguage } from '@/contexts/language-context';
import { useAuth } from '@/hooks/useAuth';

export function TopNavigation() {
  const { language } = useLanguage();
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <Link href={isAuthenticated ? "/home" : "/"}>
            <div className="flex items-center space-x-3 rtl:space-x-reverse hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-800">
                  {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'}
                </h1>
                <p className="text-xs text-gray-600">
                  {language === 'ar' ? 'إنشاء سيرة ذاتية احترافية' : 'Professional CV Creation'}
                </p>
              </div>
            </div>
          </Link>

          {/* Center Navigation (for authenticated users) */}
          {isAuthenticated && !isLoading && (
            <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
              <Link href="/home">
                <Button variant="ghost" size="sm" className="font-medium">
                  {language === 'ar' ? 'الرئيسية' : 'Home'}
                </Button>
              </Link>
              <Link href="/cv-builder">
                <Button variant="ghost" size="sm" className="font-medium">
                  {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                </Button>
              </Link>
              <Link href="/step-by-step">
                <Button variant="ghost" size="sm" className="font-medium">
                  {language === 'ar' ? 'المنشئ المرشد' : 'Step Builder'}
                </Button>
              </Link>
            </nav>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <LanguageSwitcher />
            
            {isLoading ? (
              <div className="w-9 h-9 rounded-full bg-gray-200 animate-pulse"></div>
            ) : isAuthenticated ? (
              <>
                {/* Smart Panel for CV editing features */}
                <SmartPanel 
                  currentTemplate="classic"
                  onTemplateChange={(template) => console.log('Template changed:', template)}
                  onColorThemeChange={(theme) => console.log('Color theme changed:', theme)}
                  onSave={() => console.log('Saving CV')}
                  onExport={(format) => console.log('Exporting as:', format)}
                  onPreview={() => console.log('Preview CV')}
                />
                <UserMenu />
              </>
            ) : (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    {language === 'ar' ? 'دخول' : 'Login'}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    {language === 'ar' ? 'تسجيل مجاني' : 'Free Register'}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}