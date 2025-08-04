import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SmartSidebar } from "@/components/smart-sidebar";
import { 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Download,
  Eye,
  Calendar,
  Sparkles,
  TrendingUp,
  LogOut,
  User
} from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from '@/contexts/language-context';
import { LanguageSwitcher } from '@/components/language-switcher';

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { language, direction } = useLanguage();
  const [selectedCV, setSelectedCV] = useState<string | null>(null);

  // Fetch user's CVs
  const { data: cvs = [], isLoading } = useQuery({
    queryKey: ['/api/cvs'],
    enabled: isAuthenticated,
  });

  const handleTemplateChange = (template: string) => {
    console.log('Changing template to:', template);
  };

  const handleColorThemeChange = (theme: string) => {
    console.log('Changing color theme to:', theme);
  };

  const handleSave = () => {
    console.log('Saving CV');
  };

  const handleExport = (format: 'pdf' | 'html') => {
    console.log('Exporting CV as:', format);
  };

  const handleDelete = () => {
    console.log('Deleting CV');
  };

  if (!isAuthenticated) {
    return null; // Will be handled by App.tsx routing
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={direction}>
      {/* القائمة الجانبية الذكية */}
      <SmartSidebar
        currentTemplate="classic"
        onTemplateChange={handleTemplateChange}
        onColorThemeChange={handleColorThemeChange}
        onSave={handleSave}
        onExport={handleExport}
        onDelete={handleDelete}
      />

      {/* Header محسن للجوال */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="h-4 sm:h-6 w-4 sm:w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                  {language === 'ar' 
                    ? `مرحباً، ${(user as any)?.firstName || 'مستخدم'}` 
                    : `Welcome, ${(user as any)?.firstName || 'User'}`
                  }
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'إدارة سيرك الذاتية الاحترافية' : 'Manage your professional CV'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Link href="/step-by-step">
                <Button className="gap-2 text-xs sm:text-sm px-2 sm:px-4">
                  <Plus className="h-3 sm:h-4 w-3 sm:w-4" />
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'إنشاء سيرة ذاتية جديدة' : 'Create New CV'}
                  </span>
                  <span className="sm:hidden">
                    {language === 'ar' ? 'جديد' : 'New'}
                  </span>
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/api/logout'}
              >
                <LogOut className="h-3 sm:h-4 w-3 sm:w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards محسنة للجوال */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">
                {language === 'ar' ? 'إجمالي السير الذاتية' : 'Total CVs'}
              </CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{(cvs as any[]).length || 0}</div>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? '+2 هذا الشهر' : '+2 this month'}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">
                {language === 'ar' ? 'المشاهدات' : 'Views'}
              </CardTitle>
              <Eye className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">156</div>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? '+12% من الأسبوع الماضي' : '+12% from last week'}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg sm:col-span-2 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">
                {language === 'ar' ? 'التحميلات' : 'Downloads'}
              </CardTitle>
              <Download className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">23</div>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? '+5 هذا الأسبوع' : '+5 this week'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* CVs List */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  {language === 'ar' ? 'سيرك الذاتية' : 'Your CVs'}
                </CardTitle>
                <CardDescription>
                  {language === 'ar' ? 'إدارة وتحرير سيرك الذاتية المحفوظة' : 'Manage and edit your saved CVs'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-20 bg-gray-200 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : (cvs as any[]).length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {language === 'ar' ? 'لا توجد سير ذاتية حتى الآن' : 'No CVs yet'}
                    </h3>
                    <p className="text-gray-500 mb-6">
                      {language === 'ar' ? 'ابدأ بإنشاء سيرتك الذاتية الأولى الآن' : 'Start creating your first CV now'}
                    </p>
                    <Link href="/step-by-step">
                      <Button>
                        <Plus className="h-4 w-4 ml-2" />
                        {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {(cvs as any[]).map((cv: any) => (
                      <Card key={cv.id} className="border border-gray-200 hover:border-blue-300 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                                <FileText className="h-6 w-6 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900">{cv.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">
                                    {cv.template}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    آخر تحديث: {new Date(cv.updatedAt).toLocaleDateString('ar-SA')}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedCV(cv.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Link href={`/step-by-step?id=${cv.id}`}>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </Link>
                              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  إجراءات سريعة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/step-by-step">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="h-4 w-4 ml-2" />
                    إنشاء سيرة ذاتية جديدة
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 ml-2" />
                  تحميل القوالب
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 ml-2" />
                  نصائح للتحسين
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Sparkles className="h-5 w-5" />
                  نصيحة اليوم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-blue-800 leading-relaxed">
                  استخدم الكلمات المفتاحية المناسبة لمجال عملك في قسم المهارات لزيادة فرص ظهور سيرتك الذاتية في البحث.
                </p>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  النشاط الأخير
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-900">تم إنشاء سيرة ذاتية جديدة</p>
                      <p className="text-gray-500">منذ ساعتين</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-900">تم تحديث المعلومات الشخصية</p>
                      <p className="text-gray-500">أمس</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-900">تم تحميل السيرة الذاتية</p>
                      <p className="text-gray-500">منذ 3 أيام</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}