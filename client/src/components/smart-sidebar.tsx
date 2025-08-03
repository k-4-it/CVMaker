import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  User, 
  LogOut, 
  Palette, 
  Download, 
  Save, 
  Trash2,
  FileText,
  X,
  Menu,
  Crown,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartSidebarProps {
  currentTemplate?: string;
  onTemplateChange?: (template: string) => void;
  onColorThemeChange?: (theme: string) => void;
  onSave?: () => void;
  onExport?: (format: 'pdf' | 'html') => void;
  onDelete?: () => void;
}

const templates = [
  { id: 'classic', name: 'كلاسيكي', preview: '📄', popular: true },
  { id: 'modern', name: 'عصري', preview: '🎨', popular: true },
  { id: 'creative', name: 'إبداعي', preview: '✨', popular: false },
  { id: 'professional', name: 'مهني', preview: '💼', popular: true },
  { id: 'minimal', name: 'بسيط', preview: '📝', popular: false },
  { id: 'elegant', name: 'أنيق', preview: '👑', popular: false }
];

const colorThemes = [
  { id: 'blue', name: 'أزرق', color: 'bg-blue-500' },
  { id: 'green', name: 'أخضر', color: 'bg-green-500' },
  { id: 'purple', name: 'بنفسجي', color: 'bg-purple-500' },
  { id: 'red', name: 'أحمر', color: 'bg-red-500' },
  { id: 'orange', name: 'برتقالي', color: 'bg-orange-500' },
  { id: 'pink', name: 'وردي', color: 'bg-pink-500' },
  { id: 'indigo', name: 'نيلي', color: 'bg-indigo-500' },
  { id: 'gray', name: 'رمادي', color: 'bg-gray-500' }
];

export function SmartSidebar({
  currentTemplate = 'classic',
  onTemplateChange,
  onColorThemeChange,
  onSave,
  onExport,
  onDelete
}: SmartSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'templates' | 'colors' | 'actions'>('templates');
  const { user, isAuthenticated } = useAuth();

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  const handleTemplateSelect = (templateId: string) => {
    onTemplateChange?.(templateId);
  };

  const handleColorSelect = (colorId: string) => {
    onColorThemeChange?.(colorId);
  };

  return (
    <>
      {/* Toggle Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed left-6 top-6 z-50 rounded-full w-12 h-12 p-0 shadow-lg"
        variant="default"
      >
        <Settings className="h-5 w-5" />
      </Button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed left-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Settings className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">اللوحة الذكية</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* User Profile Section */}
        {isAuthenticated && (
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={user?.profileImageUrl} />
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {user?.firstName?.[0] || user?.email?.[0] || 'م'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {user?.firstName || 'مستخدم'}
                </h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="w-full"
            >
              <LogOut className="h-4 w-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="p-4 border-b border-gray-200">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={activeTab === 'templates' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('templates')}
              className="text-xs"
            >
              <Palette className="h-4 w-4 ml-1" />
              القوالب
            </Button>
            <Button
              variant={activeTab === 'colors' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('colors')}
              className="text-xs"
            >
              <Star className="h-4 w-4 ml-1" />
              الألوان
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Button
              variant={activeTab === 'actions' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('actions')}
              className="text-xs"
            >
              <Download className="h-4 w-4 ml-1" />
              الإجراءات
            </Button>
            <Button
              variant={activeTab === 'profile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('profile')}
              className="text-xs"
            >
              <User className="h-4 w-4 ml-1" />
              الملف الشخصي
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'templates' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">اختر القالب</h3>
                <div className="grid grid-cols-2 gap-3">
                  {templates.map((template) => (
                    <Card
                      key={template.id}
                      className={cn(
                        "cursor-pointer transition-all hover:shadow-lg",
                        currentTemplate === template.id 
                          ? "ring-2 ring-blue-500 shadow-md" 
                          : "hover:shadow-md"
                      )}
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <CardContent className="p-3 text-center">
                        <div className="text-2xl mb-2">{template.preview}</div>
                        <div className="text-sm font-medium text-gray-800">
                          {template.name}
                        </div>
                        {template.popular && (
                          <Badge variant="secondary" className="text-xs mt-1">
                            <Crown className="h-3 w-3 ml-1" />
                            شائع
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">نظام الألوان</h3>
                <div className="grid grid-cols-4 gap-3">
                  {colorThemes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => handleColorSelect(theme.id)}
                      className="group p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      title={theme.name}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full mx-auto mb-1 group-hover:scale-110 transition-transform",
                        theme.color
                      )} />
                      <div className="text-xs text-gray-600 text-center">
                        {theme.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'actions' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">إجراءات سريعة</h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={onSave}
                  >
                    <Save className="h-4 w-4 ml-2" />
                    حفظ التغييرات
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => onExport?.('pdf')}
                  >
                    <Download className="h-4 w-4 ml-2" />
                    تحميل PDF
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => onExport?.('html')}
                  >
                    <FileText className="h-4 w-4 ml-2" />
                    تحميل HTML
                  </Button>
                  
                  <Separator className="my-3" />
                  
                  <Button
                    variant="outline"
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={onDelete}
                  >
                    <Trash2 className="h-4 w-4 ml-2" />
                    حذف السيرة الذاتية
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-4">
              {isAuthenticated ? (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">الملف الشخصي</h3>
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user?.profileImageUrl} />
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {user?.firstName?.[0] || user?.email?.[0] || 'م'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {user?.firstName} {user?.lastName}
                          </h4>
                          <p className="text-sm text-gray-500">{user?.email}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">تاريخ الانضمام:</span>
                          <span className="text-gray-900">
                            {new Date(user?.createdAt || '').toLocaleDateString('ar-SA')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">السير الذاتية:</span>
                          <span className="text-gray-900">3</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">آخر نشاط:</span>
                          <span className="text-gray-900">اليوم</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-8">
                  <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">
                    غير مسجل الدخول
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    سجل دخولك للوصول إلى ملفك الشخصي وحفظ سيرك الذاتية
                  </p>
                  <Button
                    onClick={() => window.location.href = '/api/login'}
                    className="w-full"
                  >
                    تسجيل الدخول
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}