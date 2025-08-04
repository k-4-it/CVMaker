import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Menu, 
  X, 
  FileText, 
  Home, 
  User, 
  Settings, 
  LogOut,
  Sparkles,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/language-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import { cn } from '@/lib/utils';
import GradientBackground from '@/components/effects/gradient-background';

interface NavItem {
  href: string;
  label: string;
  icon: typeof Home;
  requireAuth?: boolean;
}

export function EnhancedNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { language } = useLanguage();

  const navItems: NavItem[] = [
    { href: '/', label: language === 'ar' ? 'الرئيسية' : 'Home', icon: Home },
    { href: '/cv-builder', label: language === 'ar' ? 'إنشاء السيرة' : 'CV Builder', icon: FileText, requireAuth: true },
    { href: '/pricing', label: language === 'ar' ? 'الأسعار' : 'Pricing', icon: CreditCard },
  ];

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'GET' });
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <GradientBackground variant="dynamic" className="absolute inset-0" />
      
      <div className="relative container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold gradient-text-dynamic">
                  {language === 'ar' ? 'منشئ السير الذاتية' : 'CV Builder'}
                </h1>
                <p className="text-xs text-gray-600">
                  {language === 'ar' ? 'احترافي وذكي' : 'Professional & Smart'}
                </p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.filter(item => !item.requireAuth || isAuthenticated).map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={cn(
                      "gap-2 transition-all duration-200",
                      isActive && "bg-blue-600 text-white shadow-lg"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.profileImageUrl} />
                      <AvatarFallback>
                        {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline">
                      {user?.firstName || user?.email?.split('@')[0] || 'المستخدم'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {language === 'ar' ? 'الملف الشخصي' : 'Profile'}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/cv-builder" className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      {language === 'ar' ? 'منشئ السيرة' : 'CV Builder'}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-red-600">
                    <LogOut className="h-4 w-4" />
                    {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    {language === 'ar' ? 'تسجيل مجاني' : 'Sign Up'}
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b shadow-lg md:hidden">
            <div className="p-4 space-y-3">
              {navItems.filter(item => !item.requireAuth || isAuthenticated).map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "w-full justify-start gap-3",
                        isActive && "bg-blue-600 text-white"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
              
              {!isAuthenticated && (
                <>
                  <div className="border-t pt-3 mt-3">
                    <Link href="/login">
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button size="sm" className="w-full mt-2 bg-blue-600 hover:bg-blue-700">
                        {language === 'ar' ? 'تسجيل مجاني' : 'Sign Up'}
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default EnhancedNavbar;