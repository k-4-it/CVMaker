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
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      {/* القائمة الجانبية الذكية */}
      <SmartSidebar
        currentTemplate="classic"
        onTemplateChange={handleTemplateChange}
        onColorThemeChange={handleColorThemeChange}
        onSave={handleSave}
        onExport={handleExport}
        onDelete={handleDelete}
      />

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">
                  مرحباً، {user?.firstName || 'مستخدم'}
                </h1>
                <p className="text-sm text-gray-600">إدارة سيرك الذاتية الاحترافية</p>
              </div>
            </div>

            <Link href="/step-by-step">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                إنشاء سيرة ذاتية جديدة
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                إجمالي السير الذاتية
              </CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{cvs.length}</div>
              <p className="text-xs text-gray-500">
                +2 هذا الشهر
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                المشاهدات
              </CardTitle>
              <Eye className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">156</div>
              <p className="text-xs text-gray-500">
                +12% من الأسبوع الماضي
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                التحميلات
              </CardTitle>
              <Download className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">23</div>
              <p className="text-xs text-gray-500">
                +5 هذا الأسبوع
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
                  سيرك الذاتية
                </CardTitle>
                <CardDescription>
                  إدارة وتحرير سيرك الذاتية المحفوظة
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
                ) : cvs.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      لا توجد سير ذاتية حتى الآن
                    </h3>
                    <p className="text-gray-500 mb-6">
                      ابدأ بإنشاء سيرتك الذاتية الأولى الآن
                    </p>
                    <Link href="/step-by-step">
                      <Button>
                        <Plus className="h-4 w-4 ml-2" />
                        إنشاء سيرة ذاتية
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cvs.map((cv: any) => (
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