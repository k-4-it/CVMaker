import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  sidebarWidth?: string;
  className?: string;
  sidebarOpen?: boolean;
  onSidebarToggle?: (open: boolean) => void;
}

export function SidebarLayout({
  children,
  sidebar,
  sidebarWidth = 'w-80',
  className,
  sidebarOpen = false,
  onSidebarToggle
}: SidebarLayoutProps) {
  const [internalSidebarOpen, setInternalSidebarOpen] = useState(false);

  const isSidebarOpen = onSidebarToggle ? sidebarOpen : internalSidebarOpen;
  const setSidebarOpen = onSidebarToggle || setInternalSidebarOpen;

  return (
    <div className={cn('flex h-screen bg-gray-50', className)}>
      {/* Desktop Sidebar */}
      <div className={cn(
        'hidden lg:flex lg:flex-col lg:border-r lg:bg-white',
        sidebarWidth
      )}>
        {sidebar}
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className={cn(
            'absolute left-0 top-0 h-full bg-white border-r shadow-xl',
            sidebarWidth
          )}>
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold">القائمة</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-auto">
              {sidebar}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}

export default SidebarLayout;