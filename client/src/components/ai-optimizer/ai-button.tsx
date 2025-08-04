import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface AIButtonProps {
  onClick: () => void;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export function AIButton({ onClick, variant = 'outline', size = 'sm', className = '' }: AIButtonProps) {
  const { language } = useLanguage();

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`gap-2 ${className}`}
    >
      <Sparkles className="h-4 w-4 text-blue-600" />
      {language === 'ar' ? 'تحسين بالذكاء الاصطناعي' : 'AI Optimize'}
    </Button>
  );
}

export default AIButton;