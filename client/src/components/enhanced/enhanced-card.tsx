import { forwardRef } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

interface EnhancedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  glowing?: boolean;
  animated?: boolean;
  animationType?: 'fadeIn' | 'slideUp' | 'scaleIn' | 'bounceIn';
  animationDelay?: number;
}

const EnhancedCard = forwardRef<HTMLDivElement, EnhancedCardProps>(
  ({ 
    className, 
    children, 
    hoverable = true,
    glowing = false,
    animated = true,
    animationType = 'fadeIn',
    animationDelay = 0,
    ...props 
  }, ref) => {
    const { elementRef, isIntersecting } = useIntersectionObserver({
      threshold: 0.1,
      triggerOnce: true
    });

    const getAnimationClass = () => {
      if (!animated) return '';
      
      const animations = {
        fadeIn: 'animate-fade-in',
        slideUp: 'animate-slide-in-up',
        scaleIn: 'animate-scale-in',
        bounceIn: 'animate-bounce-in'
      };

      return isIntersecting ? animations[animationType] : 'opacity-0';
    };

    return (
      <Card
        ref={(node) => {
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
          
          // Set both refs
          if (node) {
            (elementRef as React.MutableRefObject<HTMLElement | null>).current = node;
          }
        }}
        className={cn(
          'transition-all duration-300',
          {
            'card-hover': hoverable,
            'shadow-lg hover:shadow-2xl': glowing,
            [getAnimationClass()]: animated,
          },
          className
        )}
        style={{
          animationDelay: animated ? `${animationDelay}ms` : undefined
        }}
        {...props}
      >
        {children}
      </Card>
    );
  }
);

EnhancedCard.displayName = "EnhancedCard";

export { EnhancedCard };
export default EnhancedCard;