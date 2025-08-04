import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit, 
  Save, 
  X,
  FileText,
  Download,
  Trash2,
  Settings,
  Bell,
  Lock,
  Globe,
  Eye,
  TrendingUp
} from 'lucide-react';
import { Link } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { LanguageSwitcher } from '@/components/language-switcher';

const profileSchema = z.object({
  firstName: z.string().min(1, 'الاسم الأول مطلوب'),
  lastName: z.string().min(1, 'اسم العائلة مطلوب'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional()
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const { language, direction } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: (user as any)?.firstName || '',
      lastName: (user as any)?.lastName || '',
      email: (user as any)?.email || '',
      phone: (user as any)?.phone || '',
      location: (user as any)?.location || '',
      bio: (user as any)?.bio || ''
    }
  });

  // Fetch user's CVs
  const { data: cvs = [], isLoading: cvsLoading } = useQuery({
    queryKey: ['/api/cvs'],
    enabled: isAuthenticated,
  });

  // Fetch user stats
  const { data: stats = {} } = useQuery({
    queryKey: ['/api/user/stats'],
    enabled: isAuthenticated,
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: ProfileForm) => {
      return apiRequest('PUT', '/api/user/profile', data);
    },
    onSuccess: () => {
      toast({
        title: language === 'ar' ? 'تم التحديث بنجاح' : 'Updated Successfully',
        description: language === 'ar' ? 'تم حفظ معلوماتك الشخصية' : 'Your profile information has been saved',
      });
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
    },
    onError: (error: any) => {
      toast({
        title: language === 'ar' ? 'خطأ في التحديث' : 'Update Error',
        description: error.message || (language === 'ar' ? 'حدث خطأ أثناء حفظ المعلومات' : 'An error occurred while saving information'),
        variant: 'destructive',
      });
    }
  });

  const onSubmit = (data: ProfileForm) => {
    updateProfileMutation.mutate(data);
  };

  const cancelEdit = () => {
    form.reset();
    setIsEditing(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center" dir={direction}>
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {language === 'ar' ? 'يرجى تسجيل الدخول' : 'Please Sign In'}
            </h3>
            <p className="text-gray-600 mb-4">
              {language === 'ar' ? 'سجل دخولك للوصول إلى ملفك الشخصي' : 'Sign in to access your profile'}
            </p>
            <Link href="/login">
              <Button className="w-full">
                {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={direction}>
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <User className="h-4 sm:h-6 w-4 sm:w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                  {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">
                  {language === 'ar' ? 'إدارة معلوماتك الشخصية' : 'Manage your personal information'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Link href="/">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
                  </span>
                  <span className="sm:hidden">
                    {language === 'ar' ? 'الرئيسية' : 'Home'}
                  </span>
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/api/logout'}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
                    <AvatarImage src={(user as any)?.profileImageUrl} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-xl sm:text-2xl">
                      {((user as any)?.firstName?.[0] || 'U') + ((user as any)?.lastName?.[0] || '')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-lg sm:text-xl">
                  {(user as any)?.firstName} {(user as any)?.lastName}
                </CardTitle>
                <CardDescription className="text-sm">
                  {(user as any)?.email}
                </CardDescription>
                <div className="flex justify-center mt-4">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {language === 'ar' ? 'عضو نشط' : 'Active Member'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {language === 'ar' ? 'عضو منذ' : 'Member since'} {new Date((user as any)?.createdAt || Date.now()).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                    </span>
                  </div>
                  
                  {(user as any)?.location && (
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{(user as any)?.location}</span>
                    </div>
                  )}
                  
                  <Separator />
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg sm:text-xl font-bold text-blue-600">{(cvs as any[]).length || 0}</div>
                      <div className="text-xs text-gray-500">
                        {language === 'ar' ? 'سير ذاتية' : 'CVs'}
                      </div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-bold text-green-600">{(stats as any).downloads || 0}</div>
                      <div className="text-xs text-gray-500">
                        {language === 'ar' ? 'تحميلات' : 'Downloads'}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="personal" className="text-xs sm:text-sm">
                  <User className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">{language === 'ar' ? 'المعلومات الشخصية' : 'Personal Info'}</span>
                  <span className="sm:hidden">{language === 'ar' ? 'شخصي' : 'Info'}</span>
                </TabsTrigger>
                <TabsTrigger value="cvs" className="text-xs sm:text-sm">
                  <FileText className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">{language === 'ar' ? 'سيري الذاتية' : 'My CVs'}</span>
                  <span className="sm:hidden">{language === 'ar' ? 'السير' : 'CVs'}</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="text-xs sm:text-sm">
                  <Settings className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">{language === 'ar' ? 'الإعدادات' : 'Settings'}</span>
                  <span className="sm:hidden">{language === 'ar' ? 'إعدادات' : 'Settings'}</span>
                </TabsTrigger>
              </TabsList>

              {/* Personal Information Tab */}
              <TabsContent value="personal">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg sm:text-xl">
                          {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
                        </CardTitle>
                        <CardDescription>
                          {language === 'ar' ? 'قم بتحديث معلوماتك الشخصية' : 'Update your personal information'}
                        </CardDescription>
                      </div>
                      {!isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                          <Edit className="h-4 w-4 mr-2" />
                          {language === 'ar' ? 'تعديل' : 'Edit'}
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">
                            {language === 'ar' ? 'الاسم الأول' : 'First Name'}
                          </Label>
                          <Input
                            id="firstName"
                            {...form.register('firstName')}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                          {form.formState.errors.firstName && (
                            <p className="text-xs text-red-600">{form.formState.errors.firstName.message}</p>
                          )}
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="lastName">
                            {language === 'ar' ? 'اسم العائلة' : 'Last Name'}
                          </Label>
                          <Input
                            id="lastName"
                            {...form.register('lastName')}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                          {form.formState.errors.lastName && (
                            <p className="text-xs text-red-600">{form.formState.errors.lastName.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          {...form.register('email')}
                          disabled={!isEditing}
                          className={!isEditing ? 'bg-gray-50' : ''}
                        />
                        {form.formState.errors.email && (
                          <p className="text-xs text-red-600">{form.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">
                            {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                          </Label>
                          <Input
                            id="phone"
                            {...form.register('phone')}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="location">
                            {language === 'ar' ? 'الموقع' : 'Location'}
                          </Label>
                          <Input
                            id="location"
                            {...form.register('location')}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bio">
                          {language === 'ar' ? 'نبذة شخصية' : 'Bio'}
                        </Label>
                        <textarea
                          id="bio"
                          {...form.register('bio')}
                          disabled={!isEditing}
                          className={`w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md resize-none ${!isEditing ? 'bg-gray-50' : ''}`}
                          placeholder={language === 'ar' ? 'اكتب نبذة مختصرة عنك...' : 'Write a brief bio about yourself...'}
                        />
                      </div>

                      {isEditing && (
                        <div className="flex gap-2 pt-4">
                          <Button 
                            type="submit" 
                            disabled={updateProfileMutation.isPending}
                            className="flex-1 sm:flex-none"
                          >
                            {updateProfileMutation.isPending ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                {language === 'ar' ? 'جاري الحفظ...' : 'Saving...'}
                              </>
                            ) : (
                              <>
                                <Save className="h-4 w-4 mr-2" />
                                {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                              </>
                            )}
                          </Button>
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={cancelEdit}
                            className="flex-1 sm:flex-none"
                          >
                            <X className="h-4 w-4 mr-2" />
                            {language === 'ar' ? 'إلغاء' : 'Cancel'}
                          </Button>
                        </div>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* CVs Tab */}
              <TabsContent value="cvs">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg sm:text-xl">
                          {language === 'ar' ? 'سيري الذاتية' : 'My CVs'}
                        </CardTitle>
                        <CardDescription>
                          {language === 'ar' ? 'إدارة سيرك الذاتية المحفوظة' : 'Manage your saved CVs'}
                        </CardDescription>
                      </div>
                      <Link href="/step-by-step">
                        <Button size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">
                            {language === 'ar' ? 'إنشاء سيرة جديدة' : 'Create New CV'}
                          </span>
                          <span className="sm:hidden">
                            {language === 'ar' ? 'جديد' : 'New'}
                          </span>
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {cvsLoading ? (
                      <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="animate-pulse">
                            <div className="h-16 sm:h-20 bg-gray-200 rounded-lg"></div>
                          </div>
                        ))}
                      </div>
                    ) : (cvs as any[]).length === 0 ? (
                      <div className="text-center py-8 sm:py-12">
                        <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          {language === 'ar' ? 'لا توجد سير ذاتية حتى الآن' : 'No CVs yet'}
                        </h3>
                        <p className="text-gray-500 mb-6">
                          {language === 'ar' ? 'ابدأ بإنشاء سيرتك الذاتية الأولى الآن' : 'Start creating your first CV now'}
                        </p>
                        <Link href="/step-by-step">
                          <Button>
                            <FileText className="h-4 w-4 mr-2" />
                            {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-3 sm:space-y-4">
                        {(cvs as any[]).map((cv: any) => (
                          <Card key={cv.id} className="border border-gray-200 hover:border-blue-300 transition-colors">
                            <CardContent className="p-3 sm:p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{cv.title || 'CV'}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                      <Badge variant="secondary" className="text-xs">
                                        {cv.template}
                                      </Badge>
                                      <span className="text-xs text-gray-500 truncate">
                                        {language === 'ar' ? 'آخر تحديث:' : 'Updated:'} {new Date(cv.updatedAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Link href={`/step-by-step?id=${cv.id}`}>
                                    <Button variant="ghost" size="sm">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                  </Link>
                                  <Button variant="ghost" size="sm">
                                    <Download className="h-4 w-4" />
                                  </Button>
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
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <div className="space-y-6">
                  {/* Language & Preferences */}
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-lg sm:text-xl">
                        {language === 'ar' ? 'اللغة والتفضيلات' : 'Language & Preferences'}
                      </CardTitle>
                      <CardDescription>
                        {language === 'ar' ? 'تخصيص تجربتك في المنصة' : 'Customize your platform experience'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-gray-500" />
                          <div>
                            <div className="font-medium text-sm sm:text-base">
                              {language === 'ar' ? 'اللغة' : 'Language'}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-500">
                              {language === 'ar' ? 'اختر لغة الواجهة' : 'Choose interface language'}
                            </div>
                          </div>
                        </div>
                        <LanguageSwitcher />
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Bell className="h-5 w-5 text-gray-500" />
                          <div>
                            <div className="font-medium text-sm sm:text-base">
                              {language === 'ar' ? 'الإشعارات' : 'Notifications'}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-500">
                              {language === 'ar' ? 'تلقي تحديثات المنصة' : 'Receive platform updates'}
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          {language === 'ar' ? 'إدارة' : 'Manage'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Account Security */}
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-lg sm:text-xl">
                        {language === 'ar' ? 'أمان الحساب' : 'Account Security'}
                      </CardTitle>
                      <CardDescription>
                        {language === 'ar' ? 'إدارة كلمة المرور وأمان الحساب' : 'Manage password and account security'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Lock className="h-5 w-5 text-gray-500" />
                          <div>
                            <div className="font-medium text-sm sm:text-base">
                              {language === 'ar' ? 'كلمة المرور' : 'Password'}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-500">
                              {language === 'ar' ? 'آخر تغيير قبل 30 يوماً' : 'Last changed 30 days ago'}
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          {language === 'ar' ? 'تغيير' : 'Change'}
                        </Button>
                      </div>
                      
                      <Separator />
                      
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <Trash2 className="h-5 w-5 text-red-600" />
                          <div>
                            <div className="font-medium text-red-900 text-sm sm:text-base">
                              {language === 'ar' ? 'حذف الحساب' : 'Delete Account'}
                            </div>
                            <div className="text-xs sm:text-sm text-red-700">
                              {language === 'ar' ? 'حذف نهائي لحسابك وجميع بياناتك' : 'Permanently delete your account and all data'}
                            </div>
                          </div>
                        </div>
                        <Button variant="destructive" size="sm">
                          {language === 'ar' ? 'حذف الحساب' : 'Delete Account'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}