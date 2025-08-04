import { forwardRef } from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useRippleEffect } from '@/hooks/use-ripple-effect';
import { Loader2 } from 'lucide-react';

interface EnhancedButtonProps extends ButtonProps {
  loading?: boolean;
  ripple?: boolean;
  glowing?: boolean;
  animated?: boolean;
  loadingText?: string;
}

const EnhancedButton = forwardRef<HTMLButtonElement, EnhancedButtonProps>(
  ({ 
    className, 
    children, 
    loading = false, 
    ripple = true, 
    glowing = false,
    animated = true,
    loadingText,
    disabled,
    onClick,
    ...props 
  }, ref) => {
    const { createRipple } = useRippleEffect();

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple && !disabled && !loading) {
        createRipple(event);
      }
      onClick?.(event);
    };

    return (
      <Button
        ref={ref}
        className={cn(
          'relative overflow-hidden transition-all duration-300',
          {
            'animate-pulse': loading,
            'hover:scale-105 active:scale-95': animated && !disabled && !loading,
            'shadow-lg hover:shadow-xl': glowing,
            'cursor-not-allowed opacity-50': disabled || loading,
          },
          className
        )}
        disabled={disabled || loading}
        onClick={handleClick}
        {...props}
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-inherit">
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            {loadingText || 'جاري التحميل...'}
          </div>
        )}
        <div className={cn(
          'transition-opacity duration-200',
          loading ? 'opacity-0' : 'opacity-100'
        )}>
          {children}
        </div>
      </Button>
    );
  }
);

EnhancedButton.displayName = "EnhancedButton";

export { EnhancedButton };
export default EnhancedButton;