import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner, CVCardSkeleton } from "@/components/ui/skeleton";
import { 
  FileText, 
  Plus, 
  Edit, 
  Download,
  Eye,
  Calendar,
  TrendingUp,
  Activity,
  Crown,
  Sparkles
} from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from '@/contexts/language-context';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function ImprovedHomeDashboard() {
  const { user, isAuthenticated } = useAuth();
  const { language, direction } = useLanguage();

  // Fetch user's CVs and stats
  const { data: cvs = [], isLoading: cvsLoading } = useQuery({
    queryKey: ['/api/cvs'],
    enabled: isAuthenticated,
  });

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/user/stats'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" dir={direction}>
      
      {/* Enhanced Welcome Section */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                  {language === 'ar' 
                    ? `مرحباً، ${(user as any)?.username || 'مستخدم'}` 
                    : `Welcome back, ${(user as any)?.username || 'User'}`
                  }
                  {(user as any)?.isPremium && (
                    <Crown className="h-6 w-6 text-yellow-500" />
                  )}
                </h1>
                <p className="text-lg text-gray-600 mt-1">
                  {language === 'ar' ? 'إدارة وتطوير سيرك الذاتية الاحترافية' : 'Manage and enhance your professional CVs'}
                </p>
                {userStats?.lastActivity && (
                  <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                    <Activity className="h-4 w-4" />
                    {language === 'ar' ? 'آخر نشاط: ' : 'Last active: '}
                    {formatDistanceToNow(new Date(userStats.lastActivity), { 
                      addSuffix: true,
                      locale: language === 'ar' ? ar : undefined 
                    })}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {!(user as any)?.isPremium && (
                <Link href="/payment">
                  <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg">
                    <Crown className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'ترقية للمميز' : 'Upgrade to Premium'}
                  </Button>
                </Link>
              )}
              <Link href="/cv-builder">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg gap-2">
                  <Sparkles className="h-4 w-4" />
                  {language === 'ar' ? 'إنشاء سيرة ذاتية جديدة' : 'Create New CV'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsLoading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <LoadingSpinner size="sm" />
                  </CardContent>
                </Card>
              ))}
            </>
          ) : (
            <>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">
                    {language === 'ar' ? 'إجمالي السير الذاتية' : 'Total CVs'}
                  </CardTitle>
                  <FileText className="h-5 w-5 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-900">{userStats?.totalCVs || 0}</div>
                  <p className="text-xs text-blue-600 mt-1">
                    {language === 'ar' ? 'سيرك الذاتية المحفوظة' : 'Your saved CVs'}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">
                    {language === 'ar' ? 'المشاهدات' : 'Views'}
                  </CardTitle>
                  <Eye className="h-5 w-5 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-900">{userStats?.totalViews || 0}</div>
                  <p className="text-xs text-green-600 mt-1">
                    {language === 'ar' ? 'إجمالي المشاهدات' : 'Total profile views'}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">
                    {language === 'ar' ? 'التحميلات' : 'Downloads'}
                  </CardTitle>
                  <Download className="h-5 w-5 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-900">{userStats?.totalDownloads || 0}</div>
                  <p className="text-xs text-purple-600 mt-1">
                    {language === 'ar' ? 'إجمالي التحميلات' : 'Total downloads'}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-orange-700">
                    {language === 'ar' ? 'الحالة' : 'Status'}
                  </CardTitle>
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-bold text-orange-900">
                    {(user as any)?.isPremium 
                      ? (language === 'ar' ? 'عضو مميز' : 'Premium Member')
                      : (language === 'ar' ? 'عضو مجاني' : 'Free Member')
                    }
                  </div>
                  <p className="text-xs text-orange-600 mt-1">
                    {language === 'ar' ? 'نوع العضوية' : 'Membership type'}
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* CVs Management Section */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-xl">
              <FileText className="h-6 w-6 text-blue-600" />
              {language === 'ar' ? 'سيرك الذاتية' : 'Your CVs'}
            </CardTitle>
            <CardDescription className="text-base">
              {language === 'ar' ? 'إدارة وتحرير سيرك الذاتية المحفوظة' : 'Manage and edit your saved CVs'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {cvsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <CVCardSkeleton key={i} />
                ))}
              </div>
            ) : (cvs as any[]).length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-12 w-12 text-blue-500" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {language === 'ar' ? 'لا توجد سير ذاتية حتى الآن' : 'No CVs created yet'}
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                  {language === 'ar' 
                    ? 'ابدأ رحلتك المهنية بإنشاء سيرتك الذاتية الأولى الآن' 
                    : 'Start your professional journey by creating your first CV now'
                  }
                </p>
                <Link href="/cv-builder">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 h-14 px-8 text-lg">
                    <Plus className="h-5 w-5 mr-2" />
                    {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create Your First CV'}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(cvs as any[]).map((cv: any) => (
                  <Card key={cv.id} className="border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <FileText className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 text-lg">{cv.title || (language === 'ar' ? 'سيرة ذاتية' : 'CV')}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {cv.template || 'Classic'}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {cv.colorTheme || 'Blue'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{language === 'ar' ? 'التحديث الأخير:' : 'Last updated:'}</span>
                          <span>{new Date(cv.updatedAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{language === 'ar' ? 'التحميلات:' : 'Downloads:'}</span>
                          <span>{cv.downloadCount || 0}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Link href={`/cv-builder?id=${cv.id}`} className="flex-1">
                          <Button variant="default" size="sm" className="w-full">
                            <Edit className="h-4 w-4 mr-2" />
                            {language === 'ar' ? 'تحرير' : 'Edit'}
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}