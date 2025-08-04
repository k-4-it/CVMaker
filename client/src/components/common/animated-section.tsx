import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scaleIn' | 'bounceIn';
  delay?: number;
  className?: string;
}

export function AnimatedSection({ 
  children, 
  animation = 'fadeIn', 
  delay = 0,
  className 
}: AnimatedSectionProps) {
  const { elementRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  const getAnimationClass = () => {
    const animations = {
      fadeIn: 'opacity-100',
      slideUp: 'animate-slide-in-up',
      slideDown: 'animate-slide-in-down',
      slideLeft: 'animate-slide-in-left',
      slideRight: 'animate-slide-in-right',
      scaleIn: 'animate-scale-in',
      bounceIn: 'animate-bounce-in'
    };

    return isIntersecting ? animations[animation] : 'opacity-0';
  };

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        'transition-all duration-700',
        getAnimationClass(),
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default AnimatedSection;