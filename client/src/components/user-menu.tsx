import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User as UserIcon, Settings, LogOut, FileText, CreditCard, Menu } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import type { User } from '@shared/schema';
import { useLanguage } from '@/contexts/language-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export function UserMenu() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('GET', '/api/logout');
    },
    onSuccess: () => {
      // Clear all queries and cache
      queryClient.clear();
      
      toast({
        title: language === 'ar' ? 'تم تسجيل الخروج' : 'Logged out',
        description: language === 'ar' ? 'تم تسجيل خروجك بنجاح' : 'You have been logged out successfully',
      });

      // Force page reload to reset all state and show landing page
      setTimeout(() => {
        window.location.reload();
      }, 500);
    },
    onError: () => {
      // Even if logout fails, clear cache and redirect
      queryClient.clear();
      
      toast({
        title: language === 'ar' ? 'تم تسجيل الخروج' : 'Logged out',
        description: language === 'ar' ? 'تم تسجيل خروجك من النظام' : 'You have been logged out',
      });
      
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  });

  const handleLogout = () => {
    setIsLogoutOpen(false);
    logoutMutation.mutate();
  };

  if (!user) return null;

  const userInitials = (user as any)?.username ? (user as any).username.slice(0, 2).toUpperCase() : 'U';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="relative h-9 w-9 rounded-full border-2 border-gray-200 hover:border-blue-300 transition-colors"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src={(user as any)?.profileImageUrl || undefined} alt={(user as any)?.username} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs">
              {userInitials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 p-2" align="end" forceMount>
        {/* User Info Section */}
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Avatar className="h-8 w-8">
                <AvatarImage src={(user as any)?.profileImageUrl || undefined} alt={(user as any)?.username} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {(user as any)?.username}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {(user as any)?.email}
                </p>
              </div>
            </div>
            {/* Premium Badge */}
            {(user as any)?.isPremium ? (
              <div className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                ✨ {language === 'ar' ? 'عضوية مميزة' : 'Premium Member'}
              </div>
            ) : (
              <div className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600">
                {language === 'ar' ? 'عضوية مجانية' : 'Free Member'}
              </div>
            )}
          </div>
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />

        {/* Menu Items */}
        <Link href="/profile">
          <DropdownMenuItem className="cursor-pointer flex items-center space-x-2 rtl:space-x-reverse">
            <UserIcon className="h-4 w-4" />
            <span>{language === 'ar' ? 'الملف الشخصي' : 'Profile'}</span>
          </DropdownMenuItem>
        </Link>

        <Link href="/cv-builder">
          <DropdownMenuItem className="cursor-pointer flex items-center space-x-2 rtl:space-x-reverse">
            <FileText className="h-4 w-4" />
            <span>{language === 'ar' ? 'إنشاء سيرة ذاتية' : 'Create CV'}</span>
          </DropdownMenuItem>
        </Link>

        <Link href="/step-by-step">
          <DropdownMenuItem className="cursor-pointer flex items-center space-x-2 rtl:space-x-reverse">
            <Menu className="h-4 w-4" />
            <span>{language === 'ar' ? 'المنشئ المرشد' : 'Step-by-Step Builder'}</span>
          </DropdownMenuItem>
        </Link>

        {!(user as any)?.isPremium && (
          <Link href="/payment">
            <DropdownMenuItem className="cursor-pointer flex items-center space-x-2 rtl:space-x-reverse text-orange-600 hover:text-orange-700">
              <CreditCard className="h-4 w-4" />
              <span>{language === 'ar' ? 'ترقية للمميز (3 ر.ع)' : 'Upgrade to Premium (3 OMR)'}</span>
            </DropdownMenuItem>
          </Link>
        )}

        <DropdownMenuSeparator />

        {/* Logout with Confirmation */}
        <AlertDialog open={isLogoutOpen} onOpenChange={setIsLogoutOpen}>
          <AlertDialogTrigger asChild>
            <DropdownMenuItem 
              className="cursor-pointer flex items-center space-x-2 rtl:space-x-reverse text-red-600 hover:text-red-700 focus:text-red-700"
              onSelect={(e) => {
                e.preventDefault();
                setIsLogoutOpen(true);
              }}
            >
              <LogOut className="h-4 w-4" />
              <span>{language === 'ar' ? 'تسجيل الخروج' : 'Logout'}</span>
            </DropdownMenuItem>
          </AlertDialogTrigger>
          <AlertDialogContent className="max-w-md">
            <AlertDialogHeader>
              <AlertDialogTitle>
                {language === 'ar' ? 'تأكيد تسجيل الخروج' : 'Confirm Logout'}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {language === 'ar' 
                  ? 'هل أنت متأكد من أنك تريد تسجيل الخروج؟ ستحتاج لتسجيل الدخول مرة أخرى للوصول لحسابك.'
                  : 'Are you sure you want to logout? You will need to sign in again to access your account.'
                }
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="gap-2">
              <AlertDialogCancel>
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
                disabled={logoutMutation.isPending}
              >
                {logoutMutation.isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {language === 'ar' ? 'جاري الخروج...' : 'Logging out...'}
                  </>
                ) : (
                  <>
                    <LogOut className="h-4 w-4 mr-2" />
                    {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  </>
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}