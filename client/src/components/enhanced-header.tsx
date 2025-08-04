import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Menu, 
  User, 
  Settings, 
  LogOut,
  Bell,
  Crown,
  Sparkles
} from 'lucide-react';
import { Link } from 'wouter';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/contexts/language-context';
import { useAuth } from '@/hooks/useAuth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface EnhancedHeaderProps {
  showUserMenu?: boolean;
  transparent?: boolean;
}

export function EnhancedHeader({ showUserMenu = true, transparent = false }: EnhancedHeaderProps) {
  const { language, direction } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  const headerClasses = transparent 
    ? "bg-transparent" 
    : "bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm";

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${headerClasses}`} dir={direction}>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <Link href={isAuthenticated ? "/home" : "/"}>
              <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'}
                  </h1>
                  <p className="text-xs text-gray-600">
                    {language === 'ar' ? 'منصة احترافية لإنشاء السير الذاتية' : 'Professional CV Creation Platform'}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {isAuthenticated && (
              <nav className="flex items-center gap-4">
                <Link href="/home">
                  <Button variant="ghost" size="sm">
                    {language === 'ar' ? 'الرئيسية' : 'Home'}
                  </Button>
                </Link>
                <Link href="/cv-builder">
                  <Button variant="ghost" size="sm">
                    <Sparkles className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" size="sm">
                    {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
                  </Button>
                </Link>
              </nav>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            
            {/* Notifications (for authenticated users) */}
            {isAuthenticated && (
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500">
                  2
                </Badge>
              </Button>
            )}

            {/* User Menu or Auth Buttons */}
            {isAuthenticated && showUserMenu ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={(user as any)?.profileImageUrl} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-sm">
                        {((user as any)?.username || 'U').charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">{(user as any)?.username}</p>
                      <div className="flex items-center gap-1">
                        {(user as any)?.isPremium && (
                          <Crown className="h-3 w-3 text-yellow-500" />
                        )}
                        <span className="text-xs text-gray-600">
                          {(user as any)?.isPremium 
                            ? (language === 'ar' ? 'عضو مميز' : 'Premium') 
                            : (language === 'ar' ? 'عضو مجاني' : 'Free')
                          }
                        </span>
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{(user as any)?.username}</p>
                      <p className="text-xs text-gray-600">{(user as any)?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="w-full">
                      <User className="mr-2 h-4 w-4" />
                      {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="w-full">
                      <Settings className="mr-2 h-4 w-4" />
                      {language === 'ar' ? 'الإعدادات' : 'Settings'}
                    </Link>
                  </DropdownMenuItem>
                  {!(user as any)?.isPremium && (
                    <DropdownMenuItem asChild>
                      <Link href="/payment" className="w-full text-yellow-600">
                        <Crown className="mr-2 h-4 w-4" />
                        {language === 'ar' ? 'ترقية للمميز' : 'Upgrade to Premium'}
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : !isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    {language === 'ar' ? 'دخول' : 'Login'}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
                    {language === 'ar' ? 'تسجيل' : 'Register'}
                  </Button>
                </Link>
              </div>
            ) : null}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={direction === 'rtl' ? 'left' : 'right'} className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  {isAuthenticated && (
                    <>
                      <Link href="/home" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start">
                          {language === 'ar' ? 'الرئيسية' : 'Home'}
                        </Button>
                      </Link>
                      <Link href="/cv-builder" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start">
                          <Sparkles className="h-4 w-4 mr-2" />
                          {language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}
                        </Button>
                      </Link>
                      <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start">
                          <User className="h-4 w-4 mr-2" />
                          {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
                        </Button>
                      </Link>
                      <Button onClick={handleLogout} variant="ghost" className="w-full justify-start text-red-600">
                        <LogOut className="h-4 w-4 mr-2" />
                        {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                      </Button>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}