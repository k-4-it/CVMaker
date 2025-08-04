import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scale' | 'bounce';
  delay?: number;
  duration?: number;
}

export function AnimatedSection({ 
  children, 
  className, 
  animation = 'fadeIn',
  delay = 0,
  duration = 600
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const getAnimationClass = () => {
    const baseClasses = 'transition-all ease-out';
    const durationClass = `duration-[${duration}ms]`;
    
    if (!isVisible) {
      switch (animation) {
        case 'fadeIn':
          return `${baseClasses} ${durationClass} opacity-0`;
        case 'slideUp':
          return `${baseClasses} ${durationClass} opacity-0 translate-y-8`;
        case 'slideLeft':
          return `${baseClasses} ${durationClass} opacity-0 -translate-x-8`;
        case 'slideRight':
          return `${baseClasses} ${durationClass} opacity-0 translate-x-8`;
        case 'scale':
          return `${baseClasses} ${durationClass} opacity-0 scale-95`;
        case 'bounce':
          return `${baseClasses} ${durationClass} opacity-0 scale-95`;
        default:
          return `${baseClasses} ${durationClass} opacity-0`;
      }
    }

    switch (animation) {
      case 'fadeIn':
        return `${baseClasses} ${durationClass} opacity-100`;
      case 'slideUp':
        return `${baseClasses} ${durationClass} opacity-100 translate-y-0`;
      case 'slideLeft':
        return `${baseClasses} ${durationClass} opacity-100 translate-x-0`;
      case 'slideRight':
        return `${baseClasses} ${durationClass} opacity-100 translate-x-0`;
      case 'scale':
        return `${baseClasses} ${durationClass} opacity-100 scale-100`;
      case 'bounce':
        return `${baseClasses} ${durationClass} opacity-100 scale-100 animate-bounce`;
      default:
        return `${baseClasses} ${durationClass} opacity-100`;
    }
  };

  return (
    <div 
      ref={elementRef}
      className={cn(getAnimationClass(), className)}
    >
      {children}
    </div>
  );
}

export default AnimatedSection;