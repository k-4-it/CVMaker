import { ArrowLeft, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backHref?: string;
  actions?: React.ReactNode;
  className?: string;
  onMenuClick?: () => void;
  showMobileMenu?: boolean;
}

export function PageHeader({
  title,
  subtitle,
  showBackButton = false,
  backHref = '/',
  actions,
  className,
  onMenuClick,
  showMobileMenu = false
}: PageHeaderProps) {
  return (
    <header className={cn(
      'sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60',
      className
    )}>
      <div className="container flex h-16 items-center px-4">
        <div className="flex items-center gap-4 flex-1">
          {/* Mobile Menu Button */}
          {showMobileMenu && (
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={onMenuClick}
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}

          {/* Back Button */}
          {showBackButton && (
            <Link href={backHref}>
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">رجوع</span>
              </Button>
            </Link>
          )}

          {/* Title Section */}
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-gray-900 truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-gray-500 truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}

export default PageHeader;