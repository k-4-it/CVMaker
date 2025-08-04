import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface GradientBackgroundProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'dynamic';
  className?: string;
  animated?: boolean;
}

export function GradientBackground({ 
  variant = 'primary', 
  className,
  animated = true 
}: GradientBackgroundProps) {
  const [currentGradient, setCurrentGradient] = useState(0);

  const gradients = {
    primary: [
      'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
      'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50',
      'bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50'
    ],
    secondary: [
      'bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50',
      'bg-gradient-to-br from-slate-50 via-gray-50 to-neutral-50'
    ],
    accent: [
      'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50',
      'bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50'
    ],
    dynamic: [
      'bg-gradient-to-br from-blue-400/10 via-indigo-400/10 to-purple-400/10',
      'bg-gradient-to-br from-purple-400/10 via-pink-400/10 to-rose-400/10',
      'bg-gradient-to-br from-indigo-400/10 via-blue-400/10 to-cyan-400/10',
      'bg-gradient-to-br from-pink-400/10 via-rose-400/10 to-orange-400/10'
    ]
  };

  useEffect(() => {
    if (!animated) return;

    const interval = setInterval(() => {
      setCurrentGradient(prev => (prev + 1) % gradients[variant].length);
    }, 8000);

    return () => clearInterval(interval);
  }, [variant, animated]);

  return (
    <div className={cn(
      'absolute inset-0 transition-all duration-8000 ease-in-out',
      gradients[variant][currentGradient],
      className
    )}>
      {/* Overlay patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] [background-size:20px_20px] opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
    </div>
  );
}

export default GradientBackground;